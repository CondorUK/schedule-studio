"""Away Mode: per-schedule daily random jitter and schedule-aware activity simulation."""

from __future__ import annotations

import hashlib
import logging
import random
from collections.abc import Callable, Mapping, Sequence
from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.const import STATE_ON, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .const import (
    ACTION_OFF,
    ACTION_ON,
    AWAY_START_SUNSET,
    AWAY_STAY_LONG,
    AWAY_STAY_NORMAL,
    AWAY_STAY_SHORT,
    DEFAULT_COLOR_TEMP,
)
from .discovery import clamp_kelvin, get_entity_capabilities
from .models import format_hhmm, parse_hhmm
from .rescue import extract_color_snapshot
from .store import ScheduleStore
from .sun_utils import ResolvedTime, SunCache, resolve_schedule_off, resolve_schedule_start

_LOGGER = logging.getLogger(__name__)

# Stay duration (min_min, max_min) and inter-start quiet gap (min_gap, max_gap) per preset
STAY_PRESET_BOUNDS: dict[str, tuple[tuple[int, int], tuple[int, int]]] = {
    AWAY_STAY_SHORT: ((15, 30), (10, 20)),
    AWAY_STAY_NORMAL: ((20, 45), (10, 25)),
    AWAY_STAY_LONG: ((30, 60), (15, 30)),
}

_MIN_PAIRED_GAP_MIN = 5
_SIM_DEFAULT_BRIGHTNESS = 75


def compute_away_jitter_minutes(
    settings: Mapping[str, Any] | None,
    schedule_id: str,
    leg: str,
    target_date: date,
) -> int:
    """Return a deterministic daily random offset in [-window, +window] minutes, or 0 if inactive."""
    away = (settings or {}).get("away_mode")
    if not isinstance(away, Mapping):
        return 0
    if not away.get("enabled") or not away.get("randomize_enabled"):
        return 0
    excluded = set(away.get("excluded_schedule_ids") or [])
    if schedule_id in excluded:
        return 0
    window = int(away.get("randomize_window_min") or 0)
    if window <= 0:
        return 0

    seed = str(away.get("seed") or "default")
    digest = hashlib.sha256(
        f"{seed}:{target_date.isoformat()}:{schedule_id}:{leg}".encode()
    ).digest()
    span = 2 * window + 1
    return (int.from_bytes(digest[:4], "big") % span) - window


def resolve_effective_schedule_times(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    target_date: date,
    settings: Mapping[str, Any] | None = None,
    sun_cache: SunCache | None = None,
) -> tuple[ResolvedTime, ResolvedTime | None, int, int]:
    """Resolve schedule Start and optional Auto-Off applying Away Mode jitter when active.

    Returns (start_res, off_res, start_jitter_min, off_jitter_min).
    """
    cache = sun_cache or SunCache()
    base_start = resolve_schedule_start(hass, schedule, target_date, cache)
    base_off = resolve_schedule_off(hass, schedule, target_date, cache)

    if schedule.get("is_one_off"):
        return (base_start, base_off, 0, 0)

    sched_id = str(schedule.get("id") or "")
    s_jit = compute_away_jitter_minutes(settings, sched_id, "start", target_date)
    eff_start_min = max(0, min(1439, base_start.minutes + s_jit))
    actual_s_jit = eff_start_min - base_start.minutes
    start_res = ResolvedTime(
        minutes=eff_start_min,
        hhmm=format_hhmm(eff_start_min),
        clamp_warning=base_start.clamp_warning,
    )

    if base_off is None:
        return (start_res, None, actual_s_jit, 0)

    o_jit = compute_away_jitter_minutes(settings, sched_id, "off", target_date)
    eff_off_min = max(0, min(1439, base_off.minutes + o_jit))

    # Prevent same-day paired schedules from inverting into a 23h+ overnight run under jitter
    if base_off.minutes > base_start.minutes and eff_off_min < eff_start_min + _MIN_PAIRED_GAP_MIN:
        eff_off_min = min(1439, eff_start_min + _MIN_PAIRED_GAP_MIN)

    actual_o_jit = eff_off_min - base_off.minutes
    off_res = ResolvedTime(
        minutes=eff_off_min,
        hhmm=format_hhmm(eff_off_min),
        clamp_warning=base_off.clamp_warning,
    )
    return (start_res, off_res, actual_s_jit, actual_o_jit)


def _combine_local(target_date: date, minutes: int) -> datetime:
    clamped = max(0, min(1439, int(minutes)))
    return datetime(
        target_date.year,
        target_date.month,
        target_date.day,
        clamped // 60,
        clamped % 60,
        tzinfo=dt_util.get_default_time_zone(),
    )


def resolve_activity_window(
    hass: HomeAssistant,
    away: Mapping[str, Any],
    now_local: datetime,
    sun_cache: SunCache,
) -> tuple[bool, str, datetime | None, datetime | None]:
    """Determine if now_local falls within the Away Mode activity simulation window.

    Handles both same-day (e.g. Sunset -> 23:00) and overnight (e.g. 20:00 -> 00:30) windows.
    """
    end_min = parse_hhmm(away.get("activity_end_time"))
    if end_min is None:
        return (False, "", None, None)

    start_type = str(away.get("activity_start_type") or AWAY_START_SUNSET)

    def _start_min_for(d: date) -> int | None:
        if start_type == AWAY_START_SUNSET:
            return sun_cache.get_sun_times(hass, d).sunset_min
        return parse_hhmm(away.get("activity_start_time"))

    today = now_local.date()
    yesterday = today - timedelta(days=1)

    for base_date in (yesterday, today):
        s_min = _start_min_for(base_date)
        if s_min is None or s_min == end_min:
            continue
        start_dt = _combine_local(base_date, s_min)
        end_date = base_date + timedelta(days=1) if end_min < s_min else base_date
        end_dt = _combine_local(end_date, end_min)
        if start_dt <= now_local < end_dt:
            return (True, base_date.isoformat(), start_dt, end_dt)

    return (False, "", None, None)


class AwayActivitySimulator:
    """Schedule-aware, restart-safe room activity simulator for Away Mode."""

    def __init__(
        self,
        hass: HomeAssistant,
        store: ScheduleStore,
        *,
        sun_cache: SunCache | None = None,
        is_shadow_mode: Callable[[], bool] | None = None,
        get_active_fade_entities: Callable[[], set[str]] | None = None,
        rng: random.Random | None = None,
    ) -> None:
        self._hass = hass
        self._store = store
        self._sun_cache = sun_cache or SunCache()
        self._is_shadow_mode = is_shadow_mode or (lambda: False)
        self._get_active_fade_entities = get_active_fade_entities or set
        self._rng = rng or random.Random()

    @property
    def active_entities(self) -> list[str]:
        """Return sorted entity_ids currently flipped by activity simulation."""
        lamps = self._store.away_sim.get("lamps") or {}
        return sorted(eid for eid, info in lamps.items() if info.get("sim_active"))

    def _capture_baseline(self, eid: str) -> tuple[bool, dict[str, Any] | None]:
        state = self._hass.states.get(eid)
        if state is None or state.state != STATE_ON:
            return (False, None)
        caps = get_entity_capabilities(self._hass, eid, state=state)
        if caps.domain != "light" or not caps.is_dimmable:
            return (True, None)
        raw_bri = state.attributes.get("brightness")
        bri_pct = (
            max(1, min(100, round((float(raw_bri) / 255.0) * 100)))
            if isinstance(raw_bri, int | float)
            else 100
        )
        snap: dict[str, Any] = {"brightness_pct": bri_pct}
        snap.update(extract_color_snapshot(state, caps))
        return (True, snap)

    async def _async_safe_call(self, domain: str, service: str, data: dict[str, Any]) -> None:
        try:
            await self._hass.services.async_call(domain, service, data, blocking=True)
        except HomeAssistantError as err:
            _LOGGER.warning(
                "Away simulation call %s.%s failed for %s: %s",
                domain,
                service,
                data.get("entity_id"),
                err,
            )

    async def _async_apply_entity_state(
        self,
        eid: str,
        *,
        turn_on: bool,
        snapshot: Mapping[str, Any] | None,
        now_local: datetime,
        reason: str,
    ) -> None:
        """Apply simulated ON/OFF or baseline restoration respecting hardware caps & Shadow Mode."""
        shadow = self._is_shadow_mode()
        action = ACTION_ON if turn_on else ACTION_OFF
        await self._store.async_append_run_log(
            {
                "timestamp": now_local.isoformat(),
                "schedule_id": "away_sim",
                "schedule_name": f"Away Activity ({reason})",
                "leg": "away_sim",
                "action": action,
                "entities": [eid],
                "shadow": shadow,
                "skipped": False,
                "force_preview": False,
                "away_sim": True,
            }
        )
        if shadow:
            return

        caps = get_entity_capabilities(self._hass, eid)
        default_tr = int(self._store.settings.get("default_transition", 1))
        if caps.domain == "switch":
            await self._async_safe_call(
                "switch", "turn_on" if turn_on else "turn_off", {"entity_id": eid}
            )
            return
        if caps.domain != "light":
            return

        if not turn_on:
            svc_data: dict[str, Any] = {"entity_id": eid}
            if caps.is_dimmable and caps.supports_transition and default_tr > 0:
                svc_data["transition"] = default_tr
            await self._async_safe_call("light", "turn_off", svc_data)
            return

        svc_data = {"entity_id": eid}
        if caps.is_dimmable:
            if isinstance(snapshot, Mapping):
                if isinstance(snapshot.get("brightness_pct"), int | float):
                    svc_data["brightness_pct"] = max(1, min(100, int(snapshot["brightness_pct"])))
                if (
                    isinstance(snapshot.get("color_temp_kelvin"), int | float)
                    and caps.can_apply_kelvin
                ):
                    svc_data["color_temp_kelvin"] = clamp_kelvin(
                        int(snapshot["color_temp_kelvin"]), caps
                    )
                elif snapshot.get("white") and caps.supports_white:
                    svc_data["white"] = True
                elif caps.supports_color:
                    for key in ("rgbww_color", "rgbw_color", "rgb_color", "xy_color", "hs_color"):
                        if key in snapshot:
                            svc_data[key] = snapshot[key]
                            break
            else:
                svc_data["brightness_pct"] = _SIM_DEFAULT_BRIGHTNESS
                warm_k = int(
                    self._store.settings.get("presets", {}).get("warm", DEFAULT_COLOR_TEMP)
                )
                if caps.can_apply_kelvin:
                    svc_data["color_temp_kelvin"] = clamp_kelvin(warm_k, caps)
            if caps.supports_transition and default_tr > 0:
                svc_data["transition"] = default_tr
        await self._async_safe_call("light", "turn_on", svc_data)

    async def async_restore_all(
        self, now: datetime | None = None, *, reason: str = "restore"
    ) -> list[str]:
        """Restore every currently simulated lamp to its saved baseline and clear simulation state."""
        now_local = dt_util.as_local(now or dt_util.now())
        lamps = dict(self._store.away_sim.get("lamps") or {})
        restored: list[str] = []
        for eid, info in lamps.items():
            if not info.get("sim_active"):
                continue
            baseline_on = bool(info.get("baseline_on", False))
            await self._async_apply_entity_state(
                eid,
                turn_on=baseline_on,
                snapshot=info.get("baseline_snapshot") if baseline_on else None,
                now_local=now_local,
                reason=reason,
            )
            restored.append(eid)
        await self._store.async_clear_away_sim()
        return restored

    async def async_on_schedule_action(
        self,
        entities: Sequence[str],
        *,
        action: str,
        now: datetime | None = None,
        brightness: int | None = None,
        color_temp: int | None = None,
    ) -> None:
        """Update simulated lamp baselines when a real Schedule Studio schedule fires on them."""
        away = self._store.settings.get("away_mode")
        if (
            not isinstance(away, Mapping)
            or not away.get("enabled")
            or not away.get("activity_enabled")
        ):
            return

        now_local = dt_util.as_local(now or dt_util.now())
        in_window, window_key, _, _ = resolve_activity_window(
            self._hass, away, now_local, self._sun_cache
        )
        if not in_window:
            return

        sim = dict(self._store.away_sim)
        if sim.get("window_key") and sim["window_key"] != window_key:
            await self.async_restore_all(now_local, reason="window rollover")
            sim = {"window_key": window_key, "lamps": {}, "next_start_at": ""}

        lamps: dict[str, dict[str, Any]] = {k: dict(v) for k, v in (sim.get("lamps") or {}).items()}
        pool = set(away.get("activity_entities") or [])
        changed = False

        for eid in entities:
            if eid not in lamps and eid not in pool:
                continue
            if action == ACTION_ON:
                snap: dict[str, Any] | None = None
                if brightness is not None:
                    snap = {"brightness_pct": max(1, min(100, int(brightness)))}
                    if color_temp is not None:
                        snap["color_temp_kelvin"] = int(color_temp)
                lamps[eid] = {
                    "baseline_on": True,
                    "baseline_snapshot": snap,
                    "sim_active": False,
                    "until": "",
                    "settled": False,
                }
                changed = True
            elif action == ACTION_OFF:
                # Schedule turned lamp OFF (e.g. Bedtime Off) -> settle for remainder of this window!
                lamps[eid] = {
                    "baseline_on": False,
                    "baseline_snapshot": None,
                    "sim_active": False,
                    "until": "",
                    "settled": True,
                }
                changed = True

        if changed:
            await self._store.async_set_away_sim(
                {
                    "window_key": window_key,
                    "lamps": lamps,
                    "next_start_at": sim.get("next_start_at") or "",
                }
            )

    async def async_tick(self, now: datetime | None = None) -> None:
        """Advance activity simulation on a minute boundary (or startup recovery)."""
        now_local = dt_util.as_local(now or dt_util.now())
        away = self._store.settings.get("away_mode")
        if (
            not isinstance(away, Mapping)
            or not away.get("enabled")
            or not away.get("activity_enabled")
        ):
            await self.async_restore_all(now_local, reason="away off")
            return

        pool = [str(e) for e in (away.get("activity_entities") or []) if isinstance(e, str) and e]
        if not pool:
            await self.async_restore_all(now_local, reason="no lights")
            return

        in_window, window_key, _win_start, win_end = resolve_activity_window(
            self._hass, away, now_local, self._sun_cache
        )
        if not in_window or win_end is None:
            await self.async_restore_all(now_local, reason="window end")
            return

        sim = dict(self._store.away_sim)
        lamps: dict[str, dict[str, Any]] = {k: dict(v) for k, v in (sim.get("lamps") or {}).items()}
        changed = False

        # If entering a new day's window while stale lamps remain from an earlier window, restore first
        if sim.get("window_key") and sim["window_key"] != window_key:
            await self.async_restore_all(now_local, reason="window rollover")
            lamps = {}
            sim = {"window_key": window_key, "lamps": lamps, "next_start_at": ""}
            changed = True
        elif not sim.get("window_key"):
            sim["window_key"] = window_key
            changed = True

        preset = str(away.get("activity_stay_preset") or AWAY_STAY_NORMAL)
        (min_stay, max_stay), (min_gap, max_gap) = STAY_PRESET_BOUNDS.get(
            preset, STAY_PRESET_BOUNDS[AWAY_STAY_NORMAL]
        )

        # 1. Restore any lamps whose simulated stay has finished or that were removed from the pool
        pool_set = set(pool)
        for eid, info in list(lamps.items()):
            if not info.get("sim_active"):
                continue
            until_dt = dt_util.parse_datetime(str(info.get("until") or ""))
            expired = until_dt is None or now_local >= dt_util.as_local(until_dt)
            if eid not in pool_set or expired:
                baseline_on = bool(info.get("baseline_on", False))
                await self._async_apply_entity_state(
                    eid,
                    turn_on=baseline_on,
                    snapshot=info.get("baseline_snapshot") if baseline_on else None,
                    now_local=now_local,
                    reason="stay end",
                )
                info["sim_active"] = False
                info["until"] = ""
                rest_min = self._rng.randint(min_gap, max_gap)
                info["cooldown_until"] = (now_local + timedelta(minutes=rest_min)).isoformat()
                changed = True

        # 2. Consider starting a new realistic stay if enough time remains in the window
        remaining_min = (win_end - now_local).total_seconds() / 60.0
        max_concurrent = 1 if (preset == AWAY_STAY_SHORT or len(pool) <= 2) else 2
        active_count = sum(1 for info in lamps.values() if info.get("sim_active"))

        next_start_dt = dt_util.parse_datetime(str(sim.get("next_start_at") or ""))
        ready_to_start = next_start_dt is None or now_local >= dt_util.as_local(next_start_dt)

        if remaining_min >= min_stay and active_count < max_concurrent and ready_to_start:
            fading = self._get_active_fade_entities()
            eligible: list[str] = []
            for eid in pool:
                info = lamps.get(eid)
                if info:
                    if info.get("sim_active") or info.get("settled"):
                        continue
                    cd_dt = dt_util.parse_datetime(str(info.get("cooldown_until") or ""))
                    if cd_dt is not None and now_local < dt_util.as_local(cd_dt):
                        continue
                if eid in fading:
                    continue
                st = self._hass.states.get(eid)
                if st is None or st.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                    continue
                eligible.append(eid)

            if eligible:
                chosen = self._rng.choice(eligible)
                baseline_on, baseline_snap = self._capture_baseline(chosen)
                capped_max = max(min_stay, min(max_stay, int(remaining_min)))
                stay_min = self._rng.randint(min_stay, capped_max)
                until_dt = min(win_end, now_local + timedelta(minutes=stay_min))
                gap_min = self._rng.randint(min_gap, max_gap)

                await self._async_apply_entity_state(
                    chosen,
                    turn_on=not baseline_on,
                    snapshot=None,
                    now_local=now_local,
                    reason=f"stay {stay_min}m",
                )
                lamps[chosen] = {
                    "baseline_on": baseline_on,
                    "baseline_snapshot": baseline_snap,
                    "sim_active": True,
                    "until": until_dt.isoformat(),
                    "settled": False,
                }
                sim["next_start_at"] = (now_local + timedelta(minutes=gap_min)).isoformat()
                changed = True

        if changed:
            await self._store.async_set_away_sim(
                {
                    "window_key": window_key,
                    "lamps": lamps,
                    "next_start_at": sim.get("next_start_at") or "",
                }
            )
