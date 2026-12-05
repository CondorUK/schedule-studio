"""Fade-Out Brightness Rescue manager with off-dwell bounce guard."""

from __future__ import annotations

import asyncio
import logging
from collections.abc import Mapping
from typing import Any

from homeassistant.const import (
    ATTR_DOMAIN,
    ATTR_SERVICE,
    ATTR_SERVICE_DATA,
    EVENT_CALL_SERVICE,
    EVENT_STATE_CHANGED,
    STATE_OFF,
    STATE_ON,
)
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from .discovery import (
    EntityCapabilities,
    clamp_kelvin,
    expand_target_entities,
    get_entity_capabilities,
)
from .store import ScheduleStore

_LOGGER = logging.getLogger(__name__)

_COLOR_TUPLE_SPECS: tuple[tuple[str, int, type], ...] = (
    ("rgbww_color", 5, int),
    ("rgbw_color", 4, int),
    ("rgb_color", 3, int),
    ("xy_color", 2, float),
    ("hs_color", 2, float),
)


def extract_color_snapshot(state: State, caps: EntityCapabilities) -> dict[str, Any]:
    """Capture the exact active color channel of a light based on its current color_mode."""
    attrs = state.attributes
    mode = str(attrs.get("color_mode") or "").lower()

    if mode == "white":
        return {"white": True} if caps.supports_white else {}

    if mode == "color_temp" or (not mode and caps.supports_color_temp):
        ct_k = attrs.get("color_temp_kelvin")
        if isinstance(ct_k, int | float):
            return {"color_temp_kelvin": int(ct_k)}

    mode_key = {
        "rgbww": "rgbww_color",
        "rgbw": "rgbw_color",
        "rgb": "rgb_color",
        "xy": "xy_color",
        "hs": "hs_color",
    }.get(mode)

    if mode_key and caps.supports_color:
        for key, expected_len, cast_fn in _COLOR_TUPLE_SPECS:
            if key == mode_key:
                val = attrs.get(key)
                if isinstance(val, list | tuple) and len(val) == expected_len:
                    return {key: [cast_fn(v) for v in val]}
                break

    # Fallback when color_mode isn't reported
    if not mode and caps.supports_color:
        hs_c = attrs.get("hs_color")
        if isinstance(hs_c, list | tuple) and len(hs_c) == 2:
            return {"hs_color": [float(hs_c[0]), float(hs_c[1])]}

    return {}


EXPLICIT_LIGHT_SERVICE_KEYS: frozenset[str] = frozenset(
    {
        "brightness",
        "brightness_pct",
        "brightness_step",
        "brightness_step_pct",
        "color_temp_kelvin",
        "kelvin",
        "hs_color",
        "rgb_color",
        "rgbw_color",
        "rgbww_color",
        "xy_color",
        "color_name",
        "effect",
        "profile",
        "white",
    }
)


class FadeRescueManager:
    """Restores pre-fade brightness/colour when a faded-out light is turned back on."""

    def __init__(self, hass: HomeAssistant, store: ScheduleStore) -> None:
        self._hass = hass
        self._store = store
        self._unsub_state: CALLBACK_TYPE | None = None
        self._unsub_service: CALLBACK_TYPE | None = None
        self._tasks: set[asyncio.Task[None]] = set()

    @property
    def rescue_lamps(self) -> dict[str, dict[str, Any]]:
        """Return currently persisted rescue lamp snapshots."""
        return self._store.rescue_lamps

    def async_start(self) -> None:
        """Start listening for state transitions and explicit light service calls."""
        if self._unsub_state is None:
            self._unsub_state = self._hass.bus.async_listen(
                EVENT_STATE_CHANGED, self._handle_state_changed
            )
        if self._unsub_service is None:
            self._unsub_service = self._hass.bus.async_listen(
                EVENT_CALL_SERVICE, self._handle_call_service
            )

    def async_stop(self) -> None:
        """Stop listeners and cancel any in-flight rescue tasks."""
        if self._unsub_state is not None:
            self._unsub_state()
            self._unsub_state = None
        if self._unsub_service is not None:
            self._unsub_service()
            self._unsub_service = None
        for task in list(self._tasks):
            task.cancel()
        self._tasks.clear()

    def _spawn(self, coro: Any) -> asyncio.Task[None]:
        task = self._hass.async_create_task(coro)
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)
        return task

    async def async_record_snapshot(self, entity_id: str, snapshot: Mapping[str, Any]) -> None:
        """Record a t=0 pre-fade brightness/colour snapshot if fade rescue is enabled."""
        if not self._store.settings.get("fade_rescue_enabled", True):
            return
        entry: dict[str, Any] = {
            "brightness_pct": int(snapshot["brightness_pct"]),
            "saved_at": str(snapshot.get("saved_at") or dt_util.now().isoformat()),
        }
        if snapshot.get("white") is True:
            entry["white"] = True
        elif snapshot.get("color_temp_kelvin") is not None:
            entry["color_temp_kelvin"] = int(snapshot["color_temp_kelvin"])
        else:
            for key, expected_len, cast_fn in _COLOR_TUPLE_SPECS:
                val = snapshot.get(key)
                if isinstance(val, list | tuple) and len(val) == expected_len:
                    entry[key] = [cast_fn(v) for v in val]
                    break
        await self._store.async_set_rescue_lamp(entity_id, entry)

    async def async_clear_lamp(self, entity_id: str) -> bool:
        """Remove a single lamp's rescue snapshot."""
        removed = await self._store.async_pop_rescue_lamp(entity_id)
        return removed is not None

    async def async_clear_all(self) -> int:
        """Clear all rescue snapshots."""
        return await self._store.async_clear_rescue_lamps()

    @callback
    def _handle_state_changed(self, event: Event) -> None:
        """Restore saved state on off -> on after off-dwell bounce guard passes."""
        if not self._store.settings.get("fade_rescue_enabled", True):
            return

        entity_id = event.data.get("entity_id")
        if not isinstance(entity_id, str) or entity_id not in self._store.rescue_lamps:
            return

        old_state = event.data.get("old_state")
        new_state = event.data.get("new_state")
        if old_state is None or new_state is None:
            return
        if old_state.state != STATE_OFF or new_state.state != STATE_ON:
            return

        # Critical LIFX bounce guard: ignore off -> on transitions shorter than off-dwell
        dwell = float(self._store.settings.get("rescue_off_dwell_seconds", 5))
        ref_time = new_state.last_changed or dt_util.utcnow()
        elapsed = (ref_time - old_state.last_changed).total_seconds()
        if elapsed < dwell:
            _LOGGER.debug(
                "Ignoring bounce on %s (off dwell %.3fs < %.1fs); keeping rescue snapshot",
                entity_id,
                elapsed,
                dwell,
            )
            return

        # One-shot pop synchronously before dispatching to prevent duplicate triggers
        snapshot = self._store.rescue_lamps.pop(entity_id, None)
        if snapshot is None:
            return
        self._spawn(self._async_restore_lamp(entity_id, snapshot))

    async def _async_restore_lamp(self, entity_id: str, snapshot: dict[str, Any]) -> None:
        """Persist snapshot removal and apply saved brightness/colour."""
        await self._store.async_save()

        caps = get_entity_capabilities(self._hass, entity_id)
        service_data: dict[str, Any] = {"entity_id": entity_id}
        if caps.supports_transition:
            service_data["transition"] = 1

        if caps.is_dimmable and snapshot.get("brightness_pct") is not None:
            service_data["brightness_pct"] = max(1, min(100, int(snapshot["brightness_pct"])))

        if snapshot.get("white") is True and caps.supports_white:
            service_data["white"] = True
        elif caps.can_apply_kelvin and snapshot.get("color_temp_kelvin") is not None:
            service_data["color_temp_kelvin"] = clamp_kelvin(
                int(snapshot["color_temp_kelvin"]), caps
            )
        elif caps.supports_color:
            for key, expected_len, cast_fn in _COLOR_TUPLE_SPECS:
                val = snapshot.get(key)
                if isinstance(val, list | tuple) and len(val) == expected_len:
                    service_data[key] = [cast_fn(v) for v in val]
                    break

        try:
            await self._hass.services.async_call("light", "turn_on", service_data, blocking=True)
        except HomeAssistantError as err:
            _LOGGER.warning("Fade rescue restore failed for %s: %s", entity_id, err)

    @callback
    def _handle_call_service(self, event: Event) -> None:
        """Clear rescue entries when an explicit brightness/colour/effect call targets an off lamp."""
        if not self._store.rescue_lamps:
            return
        if event.data.get(ATTR_DOMAIN) != "light":
            return
        if event.data.get(ATTR_SERVICE) not in ("turn_on", "toggle"):
            return

        service_data = event.data.get(ATTR_SERVICE_DATA)
        if not isinstance(service_data, Mapping):
            return
        if not EXPLICIT_LIGHT_SERVICE_KEYS.intersection(service_data.keys()):
            return

        targeted = expand_target_entities(self._hass, service_data, domain_filter="light")
        cleared = False
        for eid in targeted:
            if eid not in self._store.rescue_lamps:
                continue
            state = self._hass.states.get(eid)
            if state is not None and state.state == STATE_OFF:
                self._store.rescue_lamps.pop(eid, None)
                cleared = True

        if cleared:
            self._spawn(self._store.async_save())
