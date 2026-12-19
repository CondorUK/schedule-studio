"""Dynamic per-schedule switch entities for Schedule Studio."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import ScheduleStudioConfigEntry, ScheduleStudioRuntime
from .const import DOMAIN


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ScheduleStudioConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Away Mode switch and dynamic per-schedule switch entities."""
    runtime = entry.runtime_data
    ent_reg = er.async_get(hass)

    away_switch = AwayModeSwitch(runtime)
    async_add_entities([away_switch])

    if not runtime.expose_schedule_switches:
        for reg_entry in list(er.async_entries_for_config_entry(ent_reg, entry.entry_id)):
            if reg_entry.domain == "switch" and reg_entry.unique_id.startswith(
                f"{DOMAIN}_schedule_"
            ):
                ent_reg.async_remove(reg_entry.entity_id)
        entry.async_on_unload(
            runtime.add_update_listener(
                lambda: away_switch.async_write_ha_state() if away_switch.hass else None
            )
        )
        return

    entities: dict[str, ScheduleSwitchEntity] = {}

    async def _async_remove_switch(entity: ScheduleSwitchEntity) -> None:
        entity_id = entity.entity_id
        if entity.hass is not None:
            await entity.async_remove(force_remove=True)
        # Skip registry deletion if a rapid restore already recreated this schedule's switch
        if (
            entity.schedule_id not in entities
            and entity_id
            and ent_reg.async_get(entity_id) is not None
        ):
            ent_reg.async_remove(entity_id)

    def _sync_switches() -> None:
        active_ids = {s["id"] for s in runtime.store.schedules}

        to_add: list[ScheduleSwitchEntity] = []
        for sched in runtime.store.schedules:
            sid = sched["id"]
            if sid not in entities:
                ent = ScheduleSwitchEntity(runtime, sid)
                entities[sid] = ent
                to_add.append(ent)
            elif entities[sid].hass is not None:
                entities[sid].async_write_ha_state()

        if to_add:
            async_add_entities(to_add)

        for removed_id in set(entities) - active_ids:
            removed_ent = entities.pop(removed_id)
            hass.async_create_task(_async_remove_switch(removed_ent))
        if away_switch.hass is not None:
            away_switch.async_write_ha_state()

    _sync_switches()
    entry.async_on_unload(runtime.add_update_listener(_sync_switches))


class AwayModeSwitch(SwitchEntity):
    """Switch entity controlling Schedule Studio Away Mode."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_name = "Away Mode"
    _attr_unique_id = f"{DOMAIN}_away_mode"

    def __init__(self, runtime: ScheduleStudioRuntime) -> None:
        self._runtime = runtime
        self._attr_device_info = runtime.device_info

    @property
    def icon(self) -> str:
        return "mdi:shield-home" if self.is_on else "mdi:shield-home-outline"

    @property
    def is_on(self) -> bool:
        away = self._runtime.store.settings.get("away_mode") or {}
        return bool(away.get("enabled", False))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        away = self._runtime.store.settings.get("away_mode") or {}
        return {
            "randomize_enabled": bool(away.get("randomize_enabled", True)),
            "randomize_window_min": int(away.get("randomize_window_min", 30)),
            "activity_enabled": bool(away.get("activity_enabled", False)),
            "activity_entities": list(away.get("activity_entities") or []),
            "simulating_now": self._runtime.scheduler.away_sim.active_entities,
        }

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self._runtime.scheduler.async_set_away_mode(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self._runtime.scheduler.async_set_away_mode(False)


class ScheduleSwitchEntity(SwitchEntity):
    """Switch entity controlling a single Schedule Studio schedule's enabled state."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, runtime: ScheduleStudioRuntime, schedule_id: str) -> None:
        self._runtime = runtime
        self.schedule_id = schedule_id
        self._attr_unique_id = f"{DOMAIN}_schedule_{schedule_id}"
        self._attr_device_info = runtime.device_info

    def _schedule(self) -> dict[str, Any] | None:
        return self._runtime.store.get_schedule(self.schedule_id)

    @property
    def name(self) -> str:
        """Return the schedule's display name."""
        sched = self._schedule()
        return str(sched["name"]) if sched is not None else self.schedule_id

    @property
    def icon(self) -> str:
        """Return an icon reflecting active skip state."""
        sched = self._schedule()
        if sched is not None and sched.get("skip_date") and sched.get("skip_mode"):
            return "mdi:calendar-remove"
        return "mdi:calendar-clock"

    @property
    def is_on(self) -> bool:
        """Return True if the schedule is enabled."""
        sched = self._schedule()
        return bool(sched["enabled"]) if sched is not None else False

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Expose resolved times, next_run, skip state, and target entities."""
        sched = self._schedule()
        if sched is None:
            return {}
        meta = self._runtime.build_schedule_meta(sched)
        return {
            "schedule_id": self.schedule_id,
            "next_run": meta["next_run"],
            "resolved_start_time": meta["resolved_start_time"],
            "resolved_off_time": meta["resolved_off_time"],
            "skip_active": meta["skip_active"],
            "skip_date": sched.get("skip_date", ""),
            "skip_mode": sched.get("skip_mode", ""),
            "entities": list(sched.get("entities") or []),
            "is_one_off": bool(sched.get("is_one_off", False)),
        }

    async def async_turn_on(self, **kwargs: Any) -> None:
        """Enable this schedule."""
        if self._schedule() is None:
            return
        await self._runtime.store.async_set_enabled(self.schedule_id, True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        """Disable this schedule (clears any active skip)."""
        if self._schedule() is None:
            return
        await self._runtime.store.async_set_enabled(self.schedule_id, False)
