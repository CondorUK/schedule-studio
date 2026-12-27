"""Perceptual smooth fade engine with capability routing and per-lamp hand-off."""

from __future__ import annotations

import asyncio
import contextlib
import logging
import math
import time
from collections.abc import Awaitable, Callable, Coroutine, Mapping, Sequence
from dataclasses import dataclass, field
from typing import Any

from homeassistant.const import (
    EVENT_STATE_CHANGED,
    STATE_OFF,
    STATE_ON,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
)
from homeassistant.core import Event, HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .const import (
    ACTION_OFF,
    ACTION_ON,
    EVENT_FADE_COMPLETED,
    FADE_HS_OVERRIDE_TOLERANCE,
    FADE_IGNITION_GRACE_SECONDS,
    FADE_IGNITION_TIMEOUT_SECONDS,
    FADE_KELVIN_OVERRIDE_TOLERANCE,
    FADE_OFF_GAMMA,
    FADE_ON_GAMMA,
    FADE_SLOW,
    MAX_FADE_DURATION,
    MIN_FADE_DURATION,
)
from .discovery import (
    EntityCapabilities,
    clamp_kelvin,
    get_entity_capabilities,
    resolve_schedule_entities,
)
from .rescue import FadeRescueManager, extract_color_snapshot

_LOGGER = logging.getLogger(__name__)


def _brightness_to_pct(brightness: Any) -> int | None:
    if isinstance(brightness, int | float):
        return max(1, min(100, round(float(brightness) * 100.0 / 255.0)))
    return None


def _compute_fade_steps(duration_minutes: float, step_seconds: int) -> tuple[int, float, int]:
    """Return (total_steps, actual_step_seconds, transition_seconds) for a fade."""
    total_seconds = max(1.0, float(duration_minutes) * 60.0)
    step_s = min(float(max(1, step_seconds)), total_seconds)
    total_steps = max(1, math.ceil(total_seconds / step_s))
    actual_step_s = total_seconds / total_steps
    return total_steps, actual_step_s, max(1, round(actual_step_s))


def _extract_hs(raw: Any) -> tuple[float, float] | None:
    if (
        isinstance(raw, list | tuple)
        and len(raw) == 2
        and all(isinstance(v, int | float) for v in raw)
    ):
        return (float(raw[0]), float(raw[1]))
    return None


def _hs_shifted(cur_raw: Any, ref_hs: tuple[float, float]) -> bool:
    cur_hs = _extract_hs(cur_raw)
    if cur_hs is None:
        return False
    hue_diff = abs(cur_hs[0] - ref_hs[0]) % 360.0
    hue_delta = min(hue_diff, 360.0 - hue_diff)
    return (
        hue_delta > FADE_HS_OVERRIDE_TOLERANCE
        or abs(cur_hs[1] - ref_hs[1]) > FADE_HS_OVERRIDE_TOLERANCE
    )


def _fade_on_color_overridden(state: State, caps: EntityCapabilities, k_lo: int, k_hi: int) -> bool:
    if not caps.supports_color_temp:
        return False
    cur_mode = state.attributes.get("color_mode")
    if isinstance(cur_mode, str) and cur_mode not in ("", "color_temp", "unknown"):
        return True
    cur_k = state.attributes.get("color_temp_kelvin")
    return isinstance(cur_k, int | float) and (
        cur_k < k_lo - FADE_KELVIN_OVERRIDE_TOLERANCE
        or cur_k > k_hi + FADE_KELVIN_OVERRIDE_TOLERANCE
    )


def _fade_off_color_overridden(
    state: State,
    start_mode: str | None,
    start_k: int | None,
    start_hs: tuple[float, float] | None,
) -> bool:
    cur_mode = state.attributes.get("color_mode")
    if (
        start_mode
        and isinstance(cur_mode, str)
        and cur_mode not in ("", "unknown")
        and cur_mode != start_mode
    ):
        return True
    if (
        start_k is not None
        and isinstance(cur_k := state.attributes.get("color_temp_kelvin"), int | float)
        and abs(cur_k - start_k) > FADE_KELVIN_OVERRIDE_TOLERANCE
    ):
        return True
    return start_hs is not None and _hs_shifted(state.attributes.get("hs_color"), start_hs)


@dataclass
class ActiveFade:
    """State of a running smooth fade task."""

    fade_id: str
    direction: str
    schedule_id: str | None
    active_lamps: set[str]
    started_at: str
    dropped_lamps: set[str] = field(default_factory=set)
    task: asyncio.Task[None] | None = None


class FadeEngine:
    """Executes instant and perceptual smooth fades across heterogeneous lights & switches."""

    def __init__(
        self,
        hass: HomeAssistant,
        rescue_manager: FadeRescueManager,
        *,
        ignition_timeout: float = FADE_IGNITION_TIMEOUT_SECONDS,
        sleep_fn: Callable[[float], Awaitable[None]] = asyncio.sleep,
        on_change: Callable[[], None] | None = None,
    ) -> None:
        self._hass = hass
        self._rescue = rescue_manager
        self._ignition_timeout = ignition_timeout
        self._sleep = sleep_fn
        self._on_change = on_change
        self._active_fades: dict[str, ActiveFade] = {}
        self._fade_seq = 0

    def _notify_change(self) -> None:
        if self._on_change is not None:
            self._on_change()

    @property
    def active_fades(self) -> list[dict[str, Any]]:
        """Return JSON-serializable summaries of currently running fades."""
        return [
            {
                "fade_id": fade.fade_id,
                "schedule_id": fade.schedule_id,
                "direction": fade.direction,
                "entities": sorted(fade.active_lamps),
                "started_at": fade.started_at,
            }
            for fade in self._active_fades.values()
            if fade.active_lamps
        ]

    async def _async_safe_call(
        self, domain: str, service: str, service_data: dict[str, Any]
    ) -> bool:
        """Call a HA service per-entity so one failing bulb never aborts the rest."""
        try:
            await self._hass.services.async_call(domain, service, service_data, blocking=True)
        except HomeAssistantError as err:
            _LOGGER.warning(
                "Service call %s.%s failed for %s: %s",
                domain,
                service,
                service_data.get("entity_id"),
                err,
            )
            return False
        return True

    def _drop_from_fade(self, fade: ActiveFade, entities: set[str]) -> bool:
        overlap = fade.active_lamps & entities
        if not overlap:
            return False
        fade.active_lamps -= overlap
        fade.dropped_lamps |= overlap
        if not fade.active_lamps and fade.task is not None and not fade.task.done():
            fade.task.cancel()
        return True

    def _handoff_entities(self, entities: set[str]) -> None:
        """Remove entities from any older running fade tasks so two fades never fight."""
        for fade in list(self._active_fades.values()):
            self._drop_from_fade(fade, entities)

    def cancel_fade(
        self,
        *,
        fade_id: str | None = None,
        entity_id: str | None = None,
    ) -> int:
        """Cancel matching running fade(s) by fade_id, entity_id, or all if both omitted."""
        cancelled = 0
        for fid, fade in list(self._active_fades.items()):
            if fade_id is not None and fid != fade_id:
                continue
            if entity_id is not None:
                if self._drop_from_fade(fade, {entity_id}):
                    cancelled += 1
            elif fade.task is not None and not fade.task.done():
                fade.task.cancel()
                cancelled += 1
        return cancelled

    async def async_stop(self) -> None:
        """Cancel and await all active fade tasks."""
        tasks = [
            fade.task
            for fade in list(self._active_fades.values())
            if fade.task is not None and not fade.task.done()
        ]
        for task in tasks:
            task.cancel()
        for task in tasks:
            with contextlib.suppress(asyncio.CancelledError):
                await task
        self._active_fades.clear()

    async def _async_dispatch_instant_entity(
        self,
        eid: str,
        state: State,
        caps: EntityCapabilities,
        *,
        action: str,
        brightness: int,
        color_temp: int | None,
        include_already_on: bool,
        default_transition: int,
    ) -> None:
        """Execute an instant switch or light command respecting hardware capabilities."""
        if caps.domain == "switch":
            svc = "turn_on" if action == ACTION_ON else "turn_off"
            await self._async_safe_call("switch", svc, {"entity_id": eid})
            return

        if caps.domain != "light":
            return

        if action == ACTION_OFF:
            svc_data: dict[str, Any] = {"entity_id": eid}
            if caps.is_dimmable and caps.supports_transition and default_transition > 0:
                svc_data["transition"] = default_transition
            await self._async_safe_call("light", "turn_off", svc_data)
            return

        if not include_already_on and state.state == STATE_ON:
            return
        svc_data = {"entity_id": eid}
        if caps.is_dimmable:
            svc_data["brightness_pct"] = max(1, min(100, int(brightness)))
            if caps.can_apply_kelvin and color_temp is not None:
                svc_data["color_temp_kelvin"] = clamp_kelvin(color_temp, caps)
            if caps.supports_transition and default_transition > 0:
                svc_data["transition"] = default_transition
        await self._async_safe_call("light", "turn_on", svc_data)

    async def async_execute_schedule_leg(
        self,
        schedule: Mapping[str, Any],
        *,
        action: str,
        settings: Mapping[str, Any],
        entities_override: Sequence[str] | None = None,
    ) -> asyncio.Task[None] | None:
        """Execute a schedule's start or auto-off leg using instant or smooth fade."""
        entities = (
            list(entities_override)
            if entities_override is not None
            else resolve_schedule_entities(self._hass, schedule, settings)
        )
        if not entities:
            return None

        fade_type = str(schedule.get("fade_type") or "fast")
        fade_duration = float(schedule.get("fade_duration", 0))
        brightness = int(schedule.get("brightness", 100))
        color_temp = schedule.get("color_temp")
        kelvin = int(color_temp) if color_temp is not None else None
        include_already_on = bool(schedule.get("include_already_on", True))
        schedule_id = str(schedule.get("id") or "") or None

        if fade_type == FADE_SLOW and fade_duration > 0:
            return await self.async_start_fade(
                entities=entities,
                direction=action,
                duration_minutes=fade_duration,
                target_brightness=brightness,
                target_kelvin=kelvin,
                include_already_on=include_already_on,
                schedule_id=schedule_id,
                settings=settings,
            )

        await self.async_execute_instant(
            entities=entities,
            action=action,
            brightness=brightness,
            color_temp=kelvin,
            include_already_on=include_already_on,
            default_transition=int(settings.get("default_transition", 1)),
        )
        return None

    async def async_execute_instant(
        self,
        *,
        entities: Sequence[str],
        action: str,
        brightness: int = 100,
        color_temp: int | None = None,
        include_already_on: bool = True,
        default_transition: int = 1,
    ) -> None:
        """Execute an immediate on/off across entities with full capability routing."""
        self._handoff_entities(set(entities))
        for eid in entities:
            state = self._hass.states.get(eid)
            if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                _LOGGER.debug("Skipping unavailable entity %s", eid)
                continue
            caps = get_entity_capabilities(self._hass, eid, state=state)
            await self._async_dispatch_instant_entity(
                eid,
                state,
                caps,
                action=action,
                brightness=brightness,
                color_temp=color_temp,
                include_already_on=include_already_on,
                default_transition=default_transition,
            )

    def _launch_fade(
        self,
        fade: ActiveFade,
        coro_factory: Callable[[ActiveFade], Coroutine[Any, Any, None]],
    ) -> asyncio.Task[None]:
        """Register an ActiveFade and run it with unified cancellation & completion event."""

        async def _runner() -> None:
            cancelled = False
            try:
                await coro_factory(fade)
            except asyncio.CancelledError:
                cancelled = True
                raise
            finally:
                self._active_fades.pop(fade.fade_id, None)
                self._notify_change()
                self._hass.bus.async_fire(
                    EVENT_FADE_COMPLETED,
                    {
                        "fade_id": fade.fade_id,
                        "schedule_id": fade.schedule_id,
                        "direction": fade.direction,
                        "completed_entities": sorted(fade.active_lamps),
                        "dropped_entities": sorted(fade.dropped_lamps),
                        "cancelled": cancelled,
                    },
                )

        self._active_fades[fade.fade_id] = fade
        task = self._hass.async_create_task(_runner())
        fade.task = task
        self._notify_change()
        return task

    async def async_start_fade(
        self,
        *,
        entities: Sequence[str],
        direction: str,
        duration_minutes: float,
        target_brightness: int = 100,
        target_kelvin: int | None = None,
        include_already_on: bool = True,
        schedule_id: str | None = None,
        settings: Mapping[str, Any] | None = None,
        fade_id: str | None = None,
    ) -> asyncio.Task[None] | None:
        """Handle instant targets immediately and launch a background smooth fade for dimmable lights."""
        cfg = settings or {}
        dur_min = max(
            float(MIN_FADE_DURATION), min(float(MAX_FADE_DURATION), float(duration_minutes))
        )
        step_seconds = max(1, int(cfg.get("fade_step_seconds", 6)))
        tolerance = max(1, int(cfg.get("fade_override_tolerance_pct", 15)))
        target_pct = max(1, min(100, int(target_brightness)))

        self._handoff_entities(set(entities))

        dimmable_caps: dict[str, EntityCapabilities] = {}
        for eid in entities:
            state = self._hass.states.get(eid)
            if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                _LOGGER.debug("Skipping unavailable entity %s during fade", eid)
                continue

            caps = get_entity_capabilities(self._hass, eid, state=state)
            if caps.domain == "light" and caps.is_dimmable:
                dimmable_caps[eid] = caps
            else:
                await self._async_dispatch_instant_entity(
                    eid,
                    state,
                    caps,
                    action=direction,
                    brightness=target_pct,
                    color_temp=target_kelvin,
                    include_already_on=include_already_on,
                    default_transition=0,
                )

        if not dimmable_caps:
            return None

        self._fade_seq += 1
        fid = (
            fade_id
            or f"{schedule_id or 'fade'}_{direction}_{int(time.monotonic() * 1000)}_{self._fade_seq}"
        )

        if direction == ACTION_ON:
            off_lamps: set[str] = set()
            glide_start: dict[str, tuple[int, int | None]] = {}
            for eid, caps in dimmable_caps.items():
                state = self._hass.states.get(eid)
                if state is None:
                    continue
                if state.state == STATE_OFF:
                    off_lamps.add(eid)
                elif state.state == STATE_ON and include_already_on:
                    start_pct = _brightness_to_pct(state.attributes.get("brightness")) or 100
                    start_k = (
                        int(state.attributes["color_temp_kelvin"])
                        if caps.supports_color_temp
                        and isinstance(state.attributes.get("color_temp_kelvin"), int | float)
                        else None
                    )
                    glide_start[eid] = (start_pct, start_k)

            active_set = off_lamps | set(glide_start.keys())
            if not active_set:
                return None

            fade = ActiveFade(
                fade_id=fid,
                direction=ACTION_ON,
                schedule_id=schedule_id,
                active_lamps=set(active_set),
                started_at=dt_util.now().isoformat(),
            )
            return self._launch_fade(
                fade,
                lambda f: self._async_run_fade_on(
                    fade=f,
                    dimmable_caps=dimmable_caps,
                    off_lamps=off_lamps,
                    glide_start=glide_start,
                    duration_minutes=dur_min,
                    step_seconds=step_seconds,
                    tolerance=tolerance,
                    target_pct=target_pct,
                    target_kelvin=target_kelvin,
                ),
            )

        # direction == ACTION_OFF: record t=0 rescue snapshots BEFORE stepping down
        start_pcts: dict[str, int] = {}
        start_colors: dict[str, tuple[str | None, int | None, tuple[float, float] | None]] = {}
        for eid, caps in dimmable_caps.items():
            state = self._hass.states.get(eid)
            if state is None or state.state != STATE_ON:
                continue
            start_pct = _brightness_to_pct(state.attributes.get("brightness")) or 100
            start_pcts[eid] = start_pct
            raw_mode = state.attributes.get("color_mode")
            s_mode = (
                raw_mode if isinstance(raw_mode, str) and raw_mode not in ("", "unknown") else None
            )
            raw_k = state.attributes.get("color_temp_kelvin")
            s_k = int(raw_k) if isinstance(raw_k, int | float) and raw_k > 0 else None
            s_hs = _extract_hs(state.attributes.get("hs_color"))
            start_colors[eid] = (s_mode, s_k, s_hs)
            snapshot: dict[str, Any] = {
                "brightness_pct": start_pct,
                **extract_color_snapshot(state, caps),
            }
            await self._rescue.async_record_snapshot(eid, snapshot)

        if not start_pcts:
            return None

        fade = ActiveFade(
            fade_id=fid,
            direction=ACTION_OFF,
            schedule_id=schedule_id,
            active_lamps=set(start_pcts.keys()),
            started_at=dt_util.now().isoformat(),
        )
        return self._launch_fade(
            fade,
            lambda f: self._async_run_fade_off(
                fade=f,
                dimmable_caps=dimmable_caps,
                start_pcts=start_pcts,
                start_colors=start_colors,
                duration_minutes=dur_min,
                step_seconds=step_seconds,
                tolerance=tolerance,
            ),
        )

    async def _async_wait_for_ignition(self, off_lamps: set[str]) -> bool:
        """Wait up to ignition_timeout seconds for at least one ignited lamp to report ON."""
        if any(
            (st := self._hass.states.get(eid)) is not None and st.state == STATE_ON
            for eid in off_lamps
        ):
            return True

        ready = asyncio.Event()

        @callback
        def _on_state(event: Event) -> None:
            eid = event.data.get("entity_id")
            new_st = event.data.get("new_state")
            if eid in off_lamps and new_st is not None and new_st.state == STATE_ON:
                ready.set()

        unsub = self._hass.bus.async_listen(EVENT_STATE_CHANGED, _on_state)
        try:
            await asyncio.wait_for(ready.wait(), timeout=self._ignition_timeout)
            return True
        except TimeoutError:
            return False
        finally:
            unsub()

    async def _async_run_fade_on(
        self,
        *,
        fade: ActiveFade,
        dimmable_caps: dict[str, EntityCapabilities],
        off_lamps: set[str],
        glide_start: dict[str, tuple[int, int | None]],
        duration_minutes: float,
        step_seconds: int,
        tolerance: int,
        target_pct: int,
        target_kelvin: int | None,
    ) -> None:
        # Step 0: gently ignite off lamps at 1% (transition: 2 when supported)
        if off_lamps:
            ignite_coros = []
            for eid in sorted(off_lamps):
                if eid not in fade.active_lamps:
                    continue
                caps = dimmable_caps[eid]
                ignite_data: dict[str, Any] = {"entity_id": eid, "brightness_pct": 1}
                if caps.supports_transition:
                    ignite_data["transition"] = 2
                if caps.can_apply_kelvin and target_kelvin is not None:
                    ignite_data["color_temp_kelvin"] = clamp_kelvin(target_kelvin, caps)
                ignite_coros.append(self._async_safe_call("light", "turn_on", ignite_data))
            if ignite_coros:
                await asyncio.gather(*ignite_coros)
            ignited = await self._async_wait_for_ignition(off_lamps & fade.active_lamps)
            if not ignited:
                # Zero off lamps woke up within ignition timeout; drop them cleanly
                for eid in list(off_lamps & fade.active_lamps):
                    fade.active_lamps.discard(eid)
                    fade.dropped_lamps.add(eid)

        total_steps, actual_step_s, transition_s = _compute_fade_steps(
            duration_minutes, step_seconds
        )
        # Track per-lamp ON confirmation so slow MQTT/cloud bulbs (e.g. 7-12s state lag) aren't
        # prematurely dropped at Step 2 while still honoring instant manual-off overrides once ON.
        seen_on: set[str] = set(glide_start.keys())
        ignition_grace_s = max(FADE_IGNITION_GRACE_SECONDS, self._ignition_timeout)
        expected_prev: dict[str, int] = {eid: 1 for eid in off_lamps}
        expected_prev_prev: dict[str, int] = {eid: 1 for eid in off_lamps}
        expected_k_prev: dict[str, int] = {}
        expected_k_prev_prev: dict[str, int] = {}
        if target_kelvin is not None:
            for eid in off_lamps:
                if dimmable_caps[eid].supports_color_temp:
                    clamped_k = clamp_kelvin(target_kelvin, dimmable_caps[eid])
                    expected_k_prev[eid] = clamped_k
                    expected_k_prev_prev[eid] = clamped_k
        for eid, (start_pct, start_k) in glide_start.items():
            expected_prev[eid] = start_pct
            expected_prev_prev[eid] = start_pct
            if target_kelvin is not None and dimmable_caps[eid].supports_color_temp:
                clamped_k = clamp_kelvin(target_kelvin, dimmable_caps[eid])
                init_k = start_k if start_k is not None else clamped_k
                expected_k_prev[eid] = init_k
                expected_k_prev_prev[eid] = init_k

        for i in range(1, total_steps + 1):
            elapsed_fade_s = (i - 1) * actual_step_s
            for eid in list(fade.active_lamps):
                state = self._hass.states.get(eid)
                if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                    fade.active_lamps.discard(eid)
                    fade.dropped_lamps.add(eid)
                    continue
                if state.state != STATE_ON:
                    if eid in seen_on or elapsed_fade_s >= ignition_grace_s:
                        fade.active_lamps.discard(eid)
                        fade.dropped_lamps.add(eid)
                    continue

                just_confirmed_on = eid not in seen_on
                seen_on.add(eid)
                if i > 1 and not just_confirmed_on:
                    cur_pct = _brightness_to_pct(state.attributes.get("brightness"))
                    brightness_overridden = cur_pct is not None and (
                        (
                            eid in off_lamps
                            and (
                                cur_pct > expected_prev[eid] + tolerance
                                or cur_pct < expected_prev_prev[eid] - tolerance
                            )
                        )
                        or (eid in glide_start and abs(cur_pct - expected_prev[eid]) > tolerance)
                    )
                    color_overridden = eid in expected_k_prev and _fade_on_color_overridden(
                        state,
                        dimmable_caps[eid],
                        min(expected_k_prev_prev[eid], expected_k_prev[eid]),
                        max(expected_k_prev_prev[eid], expected_k_prev[eid]),
                    )
                    if brightness_overridden or color_overridden:
                        fade.active_lamps.discard(eid)
                        fade.dropped_lamps.add(eid)

            if not fade.active_lamps:
                break

            step_started = time.monotonic()
            frac = i / total_steps
            step_coros = []
            for eid in sorted(fade.active_lamps):
                caps = dimmable_caps[eid]
                next_k_cmd: int | None = None
                if eid in off_lamps:
                    next_pct = max(1, min(100, round(1 + (target_pct - 1) * (frac**FADE_ON_GAMMA))))
                    svc_data: dict[str, Any] = {
                        "entity_id": eid,
                        "brightness_pct": next_pct,
                    }
                    if caps.supports_transition:
                        svc_data["transition"] = transition_s
                    if caps.can_apply_kelvin and target_kelvin is not None:
                        next_k_cmd = clamp_kelvin(target_kelvin, caps)
                        svc_data["color_temp_kelvin"] = next_k_cmd
                else:
                    start_pct, start_k = glide_start[eid]
                    next_pct = max(1, min(100, round(start_pct + (target_pct - start_pct) * frac)))
                    svc_data = {
                        "entity_id": eid,
                        "brightness_pct": next_pct,
                    }
                    if caps.supports_transition:
                        svc_data["transition"] = transition_s
                    if caps.can_apply_kelvin and target_kelvin is not None:
                        clamped_target = clamp_kelvin(target_kelvin, caps)
                        next_k = (
                            round(start_k + (clamped_target - start_k) * frac)
                            if start_k is not None
                            else clamped_target
                        )
                        next_k_cmd = clamp_kelvin(next_k, caps)
                        svc_data["color_temp_kelvin"] = next_k_cmd

                step_coros.append(self._async_safe_call("light", "turn_on", svc_data))
                expected_prev_prev[eid] = expected_prev[eid]
                expected_prev[eid] = next_pct
                if next_k_cmd is not None and eid in expected_k_prev:
                    expected_k_prev_prev[eid] = expected_k_prev[eid]
                    expected_k_prev[eid] = next_k_cmd

            if step_coros:
                await asyncio.gather(*step_coros)

            if i < total_steps:
                elapsed = time.monotonic() - step_started
                await self._sleep(max(0.0, actual_step_s - elapsed))

    async def _async_run_fade_off(
        self,
        *,
        fade: ActiveFade,
        dimmable_caps: dict[str, EntityCapabilities],
        start_pcts: dict[str, int],
        start_colors: dict[str, tuple[str | None, int | None, tuple[float, float] | None]],
        duration_minutes: float,
        step_seconds: int,
        tolerance: int,
    ) -> None:
        total_steps, actual_step_s, transition_s = _compute_fade_steps(
            duration_minutes, step_seconds
        )
        expected_prev = dict(start_pcts)

        for i in range(1, total_steps + 1):
            for eid in list(fade.active_lamps):
                state = self._hass.states.get(eid)
                if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN, STATE_OFF):
                    # Mid-fade manual OFF intentionally preserves original t=0 rescue snapshot
                    fade.active_lamps.discard(eid)
                    fade.dropped_lamps.add(eid)
                    continue
                if i > 1:
                    cur_pct = _brightness_to_pct(state.attributes.get("brightness"))
                    brightened = cur_pct is not None and cur_pct > expected_prev[eid] + tolerance
                    s_mode, s_k, s_hs = start_colors.get(eid, (None, None, None))
                    color_changed = _fade_off_color_overridden(state, s_mode, s_k, s_hs)
                    if brightened or color_changed:
                        fade.active_lamps.discard(eid)
                        fade.dropped_lamps.add(eid)
                        await self._rescue.async_clear_lamp(eid)

            if not fade.active_lamps:
                break

            if i < total_steps:
                step_started = time.monotonic()
                frac = i / total_steps
                step_coros = []
                for eid in sorted(fade.active_lamps):
                    caps = dimmable_caps[eid]
                    next_pct = max(1, round(start_pcts[eid] * ((1.0 - frac) ** FADE_OFF_GAMMA)))
                    svc_data: dict[str, Any] = {"entity_id": eid, "brightness_pct": next_pct}
                    if caps.supports_transition:
                        svc_data["transition"] = transition_s
                    step_coros.append(self._async_safe_call("light", "turn_on", svc_data))
                    expected_prev[eid] = next_pct
                if step_coros:
                    await asyncio.gather(*step_coros)
                elapsed = time.monotonic() - step_started
                await self._sleep(max(0.0, actual_step_s - elapsed))
            else:
                # CRITICAL HARDWARE INVARIANT (LIFX UDP bounce guard):
                # Omit 'transition' on the final 1% -> off light.turn_off call.
                await asyncio.gather(
                    *(
                        self._async_safe_call("light", "turn_off", {"entity_id": eid})
                        for eid in sorted(fade.active_lamps)
                    )
                )
