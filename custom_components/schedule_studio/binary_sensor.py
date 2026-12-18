"""Conflict detection binary sensor for Schedule Studio."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import ScheduleStudioConfigEntry, ScheduleStudioRuntime
from .conflicts import detect_conflicts
from .const import DOMAIN


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ScheduleStudioConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Schedule Studio conflicts binary sensor."""
    async_add_entities([ConflictsBinarySensor(entry.runtime_data)])


class ConflictsBinarySensor(BinarySensorEntity):
    """On whenever any enabled schedules overlap on a shared entity."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_name = "Conflicts"
    _attr_unique_id = f"{DOMAIN}_conflicts"
    _attr_device_class = BinarySensorDeviceClass.PROBLEM
    _unrecorded_attributes = frozenset({"conflicts"})

    def __init__(self, runtime: ScheduleStudioRuntime) -> None:
        self._runtime = runtime
        self._attr_device_info = runtime.device_info
        self._conflicts: list[dict[str, Any]] = []

    def _refresh(self) -> None:
        self._conflicts = detect_conflicts(
            self._runtime.hass,
            self._runtime.store.schedules,
            sun_cache=self._runtime.scheduler.sun_cache,
            settings=self._runtime.store.settings,
        )

    def _on_update(self) -> None:
        self._refresh()
        self.async_write_ha_state()

    async def async_added_to_hass(self) -> None:
        self._refresh()
        self.async_on_remove(self._runtime.add_update_listener(self._on_update))

    @property
    def is_on(self) -> bool:
        return bool(self._conflicts)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {
            "count": len(self._conflicts),
            "conflicts": self._conflicts,
        }
