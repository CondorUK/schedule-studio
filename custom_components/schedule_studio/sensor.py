"""Integration-level sensors for Schedule Studio."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import ScheduleStudioConfigEntry, ScheduleStudioRuntime
from .const import DOMAIN


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ScheduleStudioConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Schedule Studio integration sensors."""
    runtime = entry.runtime_data
    async_add_entities(
        [
            ActiveSchedulesSensor(runtime),
            FadeRescueSensor(runtime),
        ]
    )


class _ScheduleStudioSensorBase(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, runtime: ScheduleStudioRuntime) -> None:
        self._runtime = runtime
        self._attr_device_info = runtime.device_info

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._runtime.add_update_listener(self.async_write_ha_state))


class ActiveSchedulesSensor(_ScheduleStudioSensorBase):
    """Tracks enabled schedule count, next run, active fades, and recent run log."""

    _attr_name = "Active Schedules"
    _attr_unique_id = f"{DOMAIN}_active_schedules"
    _attr_icon = "mdi:calendar-check"
    # Keep large/transient lists live in state without tripping HA Recorder's 16 KB attribute limit
    _unrecorded_attributes = frozenset({"run_log", "active_fades"})

    @property
    def native_value(self) -> int:
        return sum(1 for s in self._runtime.store.schedules if s.get("enabled"))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "next_run": self._runtime.scheduler.get_global_next_run(),
            "active_fades": self._runtime.fade_engine.active_fades,
            "run_log": list(self._runtime.store.run_log),
            "shadow_mode": self._runtime.shadow_mode,
        }


class FadeRescueSensor(_ScheduleStudioSensorBase):
    """Tracks lamps holding a persisted pre-fade-off brightness/colour rescue snapshot."""

    _attr_name = "Fade Rescue"
    _attr_unique_id = f"{DOMAIN}_fade_rescue"
    _attr_icon = "mdi:lightbulb-on-outline"
    _unrecorded_attributes = frozenset({"lamps"})

    @property
    def native_value(self) -> int:
        return len(self._runtime.store.rescue_lamps)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"lamps": dict(self._runtime.store.rescue_lamps)}
