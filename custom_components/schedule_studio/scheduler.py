"""Minute-boundary scheduler, Shadow Mode, and One-Off lifecycle engine."""

from __future__ import annotations

import logging
from collections.abc import Callable, Mapping
from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant
from homeassistant.helpers.event import async_track_time_change
from homeassistant.util import dt as dt_util

from .away_mode import AwayActivitySimulator, resolve_effective_schedule_times
from .const import ACTION_OFF, ACTION_ON, EVENT_TRIGGERED, SKIP_MODE_CYCLE, WEEKDAYS
from .discovery import resolve_schedule_entities
from .fade_engine import FadeEngine
from .models import parse_hhmm, parse_iso_date
from .skip_utils import (
    build_override_target,
    compute_skip_target,
    is_off_skipped,
    is_off_suppressed_by_override,
    is_start_skipped,
    is_start_suppressed_by_override,
    should_clear_override,
    should_clear_skip,
)
from .store import ScheduleStore
from .sun_utils import (
    SunCache,
    combine_local_minutes,
    resolve_schedule_off,
    resolve_schedule_start,
)

_LOGGER = logging.getLogger(__name__)


def _format_label_dt(dt_local: datetime) -> str:
    """Format local datetime as '<d Mon HH:MM>' (e.g. '4 Dec 22:30')."""
    return f"{dt_local.day} {dt_local.strftime('%b %H:%M')}"


class ScheduleStudioScheduler:
    """Drives scheduled execution on minute boundaries and manages One-Off/skip lifecycles."""

    def __init__(
        self,
        hass: HomeAssistant,
        store: ScheduleStore,
        fade_engine: FadeEngine,
        *,
        sun_cache: SunCache | None = None,
        away_sim: AwayActivitySimulator | None = None,
        is_shadow_mode: Callable[[], bool] | None = None,
        on_recalculate: Callable[[], None] | None = None,
    ) -> None:
        self._hass = hass
        self._store = store
        self._fade_engine = fade_engine
        self._sun_cache = sun_cache or SunCache()
        self._is_shadow_mode = is_shadow_mode or (lambda: False)
        self._away_sim = away_sim or AwayActivitySimulator(
            hass,
            store,
            sun_cache=self._sun_cache,
            is_shadow_mode=self._is_shadow_mode,
            get_active_fade_entities=lambda: {
                eid for f in fade_engine.active_fades for eid in f.get("entities", [])
            },
        )
        self._on_recalculate = on_recalculate
        self._unsub_minute: CALLBACK_TYPE | None = None
        self._unsub_daily: CALLBACK_TYPE | None = None

    @property
    def sun_cache(self) -> SunCache:
        """Return the daily sun cache."""
        return self._sun_cache

    @property
    def away_sim(self) -> AwayActivitySimulator:
        """Return the Away Mode activity simulator."""
        return self._away_sim

    async def async_start(self) -> None:
        """Recalculate immediately and subscribe to minute-boundary & 00:01 daily ticks."""
        await self.async_recalculate(notify=False)
        if self._unsub_minute is None:
            self._unsub_minute = async_track_time_change(
                self._hass, self._handle_minute_tick, second=0
            )
        if self._unsub_daily is None:
            self._unsub_daily = async_track_time_change(
                self._hass, self._handle_daily_refresh, hour=0, minute=1, second=0
            )

    def async_stop(self) -> None:
        """Unsubscribe time listeners."""
        if self._unsub_minute is not None:
            self._unsub_minute()
            self._unsub_minute = None
        if self._unsub_daily is not None:
            self._unsub_daily()
            self._unsub_daily = None

    async def _handle_minute_tick(self, now: datetime) -> None:
        await self.async_handle_tick(now)

    async def _handle_daily_refresh(self, now: datetime) -> None:
        self._sun_cache.invalidate()
        await self.async_recalculate(now)

    async def async_recalculate(self, now: datetime | None = None, *, notify: bool = True) -> None:
        """Refresh daily sun times, expire missed One-Offs, and clear finished skips."""
        now_local = dt_util.as_local(now or dt_util.now())
        self._sun_cache.get_sun_times(self._hass, now_local.date())
        await self.async_sweep_expired_one_offs(now_local)
        await self.async_clear_expired_skips(now_local)
        await self._away_sim.async_tick(now_local)
        if notify and self._on_recalculate is not None:
            self._on_recalculate()

    async def async_set_away_mode(
        self, enabled: bool, *, now: datetime | None = None
    ) -> dict[str, Any]:
        """Toggle Away Mode on or off (immediately restoring simulated lights when turned off)."""
        now_local = dt_util.as_local(now or dt_util.now())
        updated_settings = await self._store.async_update_settings(
            {"away_mode": {"enabled": bool(enabled)}}
        )
        if not enabled:
            await self._away_sim.async_restore_all(now_local, reason="away off")
        else:
            await self._away_sim.async_tick(now_local)
        return updated_settings

    async def async_sweep_expired_one_offs(self, now: datetime | None = None) -> list[str]:
        """Retire past-due One-Off schedules into deleted_schedules as 'Expired <d Mon HH:MM>'."""
        now_local = dt_util.as_local(now or dt_util.now())
        today = now_local.date()
        yesterday = today - timedelta(days=1)
        retired_ids: list[str] = []

        for sched in list(self._store.schedules):
            if not sched.get("is_one_off"):
                continue
            one_off_date = parse_iso_date(sched.get("one_off_date"))
            if one_off_date is None:
                continue

            start_res = resolve_schedule_start(self._hass, sched, one_off_date, self._sun_cache)
            off_res = resolve_schedule_off(self._hass, sched, one_off_date, self._sun_cache)
            is_overnight = off_res is not None and off_res.minutes < start_res.minutes
            cutoff = yesterday if is_overnight else today

            if one_off_date < cutoff:
                reason = f"Expired {_format_label_dt(now_local)}"
                await self._store.async_soft_delete_schedule(sched["id"], reason=reason)
                retired_ids.append(sched["id"])

        return retired_ids

    async def async_clear_expired_skips(self, now: datetime | None = None) -> list[str]:
        """Auto-clear any active skips or one-time overrides whose cycles have finished."""
        now_local = dt_util.as_local(now or dt_util.now())
        cleared_ids: list[str] = []
        for sched in list(self._store.schedules):
            if should_clear_skip(
                self._hass, sched, now_local, self._sun_cache, settings=self._store.settings
            ):
                await self._store.async_clear_skip(sched["id"])
                cleared_ids.append(sched["id"])
            if should_clear_override(
                self._hass, sched, now_local, self._sun_cache, settings=self._store.settings
            ):
                await self._store.async_clear_override(sched["id"])
                if sched["id"] not in cleared_ids:
                    cleared_ids.append(sched["id"])
        return cleared_ids

    async def async_handle_tick(self, now: datetime) -> None:
        """Evaluate all enabled schedules at a minute boundary."""
        now_local = dt_util.as_local(now)
        # Skip repeated 01:00-01:59 hour on DST fall-back night (fold == 1) so schedules don't double-fire
        if now_local.fold == 1:
            await self._away_sim.async_tick(now_local)
            return
        today = now_local.date()
        yesterday = today - timedelta(days=1)
        now_min = now_local.hour * 60 + now_local.minute
        today_day = WEEKDAYS[today.weekday()]
        yesterday_day = WEEKDAYS[yesterday.weekday()]

        for sched in list(self._store.schedules):
            if not sched.get("enabled"):
                continue

            sched_id = sched["id"]
            is_one_off = bool(sched.get("is_one_off", False))
            days = set(sched.get("days") or [])

            start_res, off_res, start_jit, off_jit = resolve_effective_schedule_times(
                self._hass, sched, today, self._store.settings, self._sun_cache
            )

            # 1. Start leg check
            start_day_match = (
                sched.get("one_off_date") == today.isoformat() if is_one_off else today_day in days
            )
            if start_day_match and start_res.minutes == now_min:
                if not is_one_off and is_start_skipped(sched, today):
                    await self._async_log_run(sched, leg="start", now=now_local, skipped=True)
                    if off_res is None:
                        await self._store.async_clear_skip(sched_id)
                elif not is_one_off and is_start_suppressed_by_override(sched, today):
                    pass
                else:
                    # CRITICAL INVARIANT: await execution dispatch BEFORE retiring a One-Off
                    await self._async_dispatch_leg(
                        sched, leg="start", now=now_local, away_jitter_min=start_jit
                    )
                    if is_one_off and off_res is None:
                        await self._store.async_soft_delete_schedule(
                            sched_id,
                            reason=f"Completed {_format_label_dt(now_local)}",
                        )
                        continue

            # 2. Paired Auto-Off leg check (handles both same-day and sun-shifting overnight pairs)
            if (
                off_res is not None
                and sched.get("action") == ACTION_ON
                and sched.get("has_off_time")
                and off_res.minutes == now_min
            ):
                same_day_due = off_res.minutes > start_res.minutes and (
                    sched.get("one_off_date") == today.isoformat()
                    if is_one_off
                    else today_day in days
                )
                overnight_due = False
                if not same_day_due and (
                    (sched.get("one_off_date") == yesterday.isoformat())
                    if is_one_off
                    else (yesterday_day in days)
                ):
                    start_y, off_y, _, _ = resolve_effective_schedule_times(
                        self._hass, sched, yesterday, self._store.settings, self._sun_cache
                    )
                    overnight_due = off_res.minutes < start_y.minutes or (
                        off_y is not None and off_y.minutes < start_y.minutes
                    )

                if same_day_due or overnight_due:
                    is_overnight = overnight_due and not same_day_due
                    if not is_one_off and is_off_skipped(sched, today, is_overnight=is_overnight):
                        await self._async_log_run(sched, leg="off", now=now_local, skipped=True)
                        await self._store.async_clear_skip(sched_id)
                    elif not is_one_off and is_off_suppressed_by_override(
                        sched, today, is_overnight=is_overnight
                    ):
                        pass
                    else:
                        # CRITICAL INVARIANT: await execution dispatch BEFORE retiring a One-Off
                        await self._async_dispatch_leg(
                            sched, leg="off", now=now_local, away_jitter_min=off_jit
                        )
                        if is_one_off:
                            await self._store.async_soft_delete_schedule(
                                sched_id,
                                reason=f"Completed {_format_label_dt(now_local)}",
                            )

            # 3. Active one-time time override legs (recurring schedules only)
            ov = sched.get("next_override")
            if not is_one_off and isinstance(ov, Mapping):
                today_iso = today.isoformat()
                if (
                    ov.get("mode") == SKIP_MODE_CYCLE
                    and ov.get("start_date") == today_iso
                    and parse_hhmm(ov.get("start_time")) == now_min
                ):
                    await self._async_dispatch_leg(
                        sched, leg="start", now=now_local, overridden=True
                    )
                if (
                    ov.get("off_date") == today_iso
                    and parse_hhmm(ov.get("off_time")) == now_min
                    and sched.get("action") == ACTION_ON
                    and sched.get("has_off_time")
                ):
                    await self._async_dispatch_leg(sched, leg="off", now=now_local, overridden=True)

        await self.async_clear_expired_skips(now_local)
        await self._away_sim.async_tick(now_local)

    async def _async_log_run(
        self,
        schedule: Mapping[str, Any],
        *,
        leg: str,
        now: datetime,
        shadow: bool = False,
        skipped: bool = False,
        force_preview: bool = False,
        overridden: bool = False,
        away_jitter_min: int = 0,
        entities: list[str] | None = None,
    ) -> str:
        action = str(schedule.get("action") or ACTION_ON) if leg == "start" else ACTION_OFF
        resolved_entities = (
            list(entities)
            if entities is not None
            else resolve_schedule_entities(self._hass, schedule, self._store.settings)
        )
        await self._store.async_append_run_log(
            {
                "timestamp": now.isoformat(),
                "schedule_id": schedule["id"],
                "schedule_name": schedule.get("name", schedule["id"]),
                "leg": leg,
                "action": action,
                "entities": resolved_entities,
                "shadow": shadow,
                "skipped": skipped,
                "force_preview": force_preview,
                "overridden": overridden,
                "away_jitter_min": away_jitter_min,
            }
        )
        return action

    async def _async_dispatch_leg(
        self,
        schedule: Mapping[str, Any],
        *,
        leg: str,
        now: datetime,
        force_preview: bool = False,
        overridden: bool = False,
        away_jitter_min: int = 0,
    ) -> Any:
        """Dispatch a schedule leg (honoring Shadow Mode unless force_preview=True)."""
        shadow = self._is_shadow_mode() and not force_preview
        resolved_entities = resolve_schedule_entities(self._hass, schedule, self._store.settings)
        action = await self._async_log_run(
            schedule,
            leg=leg,
            now=now,
            shadow=shadow,
            force_preview=force_preview,
            overridden=overridden,
            away_jitter_min=away_jitter_min,
            entities=resolved_entities,
        )

        # Keep Away Mode activity simulation baseline in sync with scheduled actions
        if resolved_entities:
            await self._away_sim.async_on_schedule_action(
                resolved_entities,
                action=action,
                now=now,
                brightness=int(schedule.get("brightness", 100)) if action == ACTION_ON else None,
                color_temp=schedule.get("color_temp") if action == ACTION_ON else None,
            )

        self._hass.bus.async_fire(
            EVENT_TRIGGERED,
            {
                "schedule_id": schedule["id"],
                "schedule_name": schedule.get("name", schedule["id"]),
                "leg": leg,
                "action": action,
                "entities": resolved_entities,
                "shadow_mode": shadow,
                "force_preview": force_preview,
                "overridden": overridden,
            },
        )

        if shadow:
            _LOGGER.info(
                "Shadow Mode active — logged %s (%s/%s) without controlling %d devices",
                schedule.get("name", schedule["id"]),
                leg,
                action,
                len(resolved_entities),
            )
            return None

        return await self._fade_engine.async_execute_schedule_leg(
            schedule,
            action=action,
            settings=self._store.settings,
            entities_override=resolved_entities,
        )

    async def async_run_schedule(
        self,
        schedule_id: str,
        *,
        leg: str = "start",
        force_preview: bool = False,
    ) -> Any:
        """Manually run a schedule leg immediately (e.g. via run_schedule service)."""
        sched = self._store.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        return await self._async_dispatch_leg(
            sched, leg=leg, now=dt_util.now(), force_preview=force_preview
        )

    async def async_skip_next(
        self, schedule_id: str, *, now: datetime | None = None
    ) -> dict[str, Any]:
        """Compute and persist Skip Next Run for an enabled recurring schedule."""
        sched = self._store.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        target = compute_skip_target(
            self._hass, sched, now or dt_util.now(), self._sun_cache, settings=self._store.settings
        )
        if target is None:
            raise ValueError(f"Schedule '{schedule_id}' is not eligible for Skip Next Run")
        return await self._store.async_set_skip(schedule_id, target[0], target[1])

    async def async_override_next(
        self,
        schedule_id: str,
        *,
        start_time: str | None = None,
        off_time: str | None = None,
        for_date: str | None = None,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        """Compute and persist a one-time time override for an enabled recurring schedule."""
        sched = self._store.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        override = build_override_target(
            self._hass,
            sched,
            now or dt_util.now(),
            start_time=start_time,
            off_time=off_time,
            for_date=for_date,
            sun_cache=self._sun_cache,
            settings=self._store.settings,
        )
        return await self._store.async_set_override(schedule_id, override)

    async def async_restore_schedule(
        self, schedule_id: str, *, now: datetime | None = None
    ) -> dict[str, Any]:
        """Restore a soft-deleted schedule, bumping past One-Off dates to Today or Tomorrow."""
        deleted = self._store.get_deleted_schedule(schedule_id)
        if deleted is None:
            raise KeyError(f"Deleted schedule not found: {schedule_id}")

        if not deleted.get("is_one_off"):
            return await self._store.async_restore_schedule(schedule_id)

        now_local = dt_util.as_local(now or dt_util.now())
        today = now_local.date()
        now_min = now_local.hour * 60 + now_local.minute
        old_date = parse_iso_date(deleted.get("one_off_date"))
        today_start = resolve_schedule_start(self._hass, deleted, today, self._sun_cache).minutes

        if old_date is None or old_date < today or (old_date == today and today_start <= now_min):
            new_date = today if today_start > now_min else today + timedelta(days=1)
            return await self._store.async_restore_schedule(
                schedule_id, one_off_date=new_date.isoformat(), enable=True
            )

        return await self._store.async_restore_schedule(schedule_id, enable=True)

    def _collect_day_candidates(
        self,
        schedule: Mapping[str, Any],
        cand_date: date,
        now_local: datetime,
        *,
        include_start: bool,
        check_skips: bool,
    ) -> list[tuple[datetime, str]]:
        """Collect upcoming Start and paired Auto-Off datetimes for a single scheduled date."""
        candidates: list[tuple[datetime, str]] = []
        start_res, off_res, _, _ = resolve_effective_schedule_times(
            self._hass, schedule, cand_date, self._store.settings, self._sun_cache
        )

        if include_start and (
            not check_skips
            or (
                not is_start_skipped(schedule, cand_date)
                and not is_start_suppressed_by_override(schedule, cand_date)
            )
        ):
            start_dt = combine_local_minutes(cand_date, start_res.minutes)
            if start_dt > now_local:
                candidates.append((start_dt, "start"))

        if off_res is not None:
            is_overnight = off_res.minutes < start_res.minutes
            off_date = cand_date + timedelta(days=1) if is_overnight else cand_date
            if is_overnight:
                _, off_actual, _, _ = resolve_effective_schedule_times(
                    self._hass, schedule, off_date, self._store.settings, self._sun_cache
                )
            else:
                off_actual = off_res
            if off_actual is not None and (
                not check_skips
                or (
                    not is_off_skipped(schedule, off_date, is_overnight=is_overnight)
                    and not is_off_suppressed_by_override(
                        schedule, off_date, is_overnight=is_overnight
                    )
                )
            ):
                off_dt = combine_local_minutes(off_date, off_actual.minutes)
                if off_dt > now_local:
                    candidates.append((off_dt, "off"))

        return candidates

    def get_schedule_next_run(
        self, schedule: Mapping[str, Any], *, now: datetime | None = None
    ) -> tuple[datetime, str] | None:
        """Return (next_local_datetime, leg) for an enabled schedule, honoring active skips."""
        if not schedule.get("enabled"):
            return None

        now_local = dt_util.as_local(now or dt_util.now())
        today = now_local.date()

        if schedule.get("is_one_off"):
            one_off_date = parse_iso_date(schedule.get("one_off_date"))
            if one_off_date is None:
                return None
            candidates = self._collect_day_candidates(
                schedule, one_off_date, now_local, include_start=True, check_skips=False
            )
            return min(candidates, key=lambda item: item[0]) if candidates else None

        days = set(schedule.get("days") or [])
        if not days:
            return None

        candidates: list[tuple[datetime, str]] = []
        ov = schedule.get("next_override")
        if isinstance(ov, Mapping):
            if ov.get("mode") == SKIP_MODE_CYCLE:
                s_date = parse_iso_date(ov.get("start_date"))
                s_min = parse_hhmm(ov.get("start_time"))
                if s_date is not None and s_min is not None:
                    s_dt = combine_local_minutes(s_date, s_min)
                    if s_dt > now_local:
                        candidates.append((s_dt, "start"))
            o_date = parse_iso_date(ov.get("off_date"))
            o_min = parse_hhmm(ov.get("off_time"))
            if o_date is not None and o_min is not None:
                o_dt = combine_local_minutes(o_date, o_min)
                if o_dt > now_local:
                    candidates.append((o_dt, "off"))

        # Search up to 14 days so even a skipped weekly schedule finds its following run
        for offset in range(-1, 15):
            cand_date = today + timedelta(days=offset)
            if WEEKDAYS[cand_date.weekday()] not in days:
                continue
            candidates.extend(
                self._collect_day_candidates(
                    schedule,
                    cand_date,
                    now_local,
                    include_start=offset >= 0,
                    check_skips=True,
                )
            )
            if candidates and offset >= 7:
                break

        return min(candidates, key=lambda item: item[0]) if candidates else None

    def get_global_next_run(self, *, now: datetime | None = None) -> dict[str, Any] | None:
        """Return metadata for the soonest upcoming run across all enabled schedules."""
        best: tuple[datetime, dict[str, Any]] | None = None
        for sched in self._store.schedules:
            nxt = self.get_schedule_next_run(sched, now=now)
            if nxt is None:
                continue
            dt_val, leg = nxt
            if best is None or dt_val < best[0]:
                best = (
                    dt_val,
                    {
                        "schedule_id": sched["id"],
                        "schedule_name": sched.get("name", sched["id"]),
                        "leg": leg,
                        "time": dt_val.isoformat(),
                    },
                )
        return best[1] if best is not None else None
