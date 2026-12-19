"""Persistent storage manager backed by Home Assistant's Store helper."""

from __future__ import annotations

import copy
from collections.abc import Callable, Mapping
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import MAX_RUN_LOG_ENTRIES, SKIP_MODE_NONE, STORAGE_KEY, STORAGE_VERSION
from .models import (
    default_store_data,
    normalize_schedule,
    normalize_settings,
    normalize_store_data,
)
from .skip_utils import preserve_override_on_save, preserve_skip_on_save


class ScheduleStore:
    """Manages Schedule Studio state in .storage/schedule_studio.store."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._data: dict[str, Any] = default_store_data()
        self._listeners: list[Callable[[], None]] = []

    @property
    def schedules(self) -> list[dict[str, Any]]:
        """Return active schedules list."""
        return self._data["schedules"]

    @property
    def deleted_schedules(self) -> list[dict[str, Any]]:
        """Return soft-deleted schedules list."""
        return self._data["deleted_schedules"]

    @property
    def settings(self) -> dict[str, Any]:
        """Return global settings dict."""
        return self._data["settings"]

    @property
    def rescue_lamps(self) -> dict[str, dict[str, Any]]:
        """Return persisted fade-out rescue snapshots keyed by entity_id."""
        return self._data["rescue_lamps"]

    @property
    def away_sim(self) -> dict[str, Any]:
        """Return persisted Away Mode activity simulation state."""
        return self._data.setdefault(
            "away_sim", {"window_key": "", "lamps": {}, "next_start_at": ""}
        )

    @property
    def run_log(self) -> list[dict[str, Any]]:
        """Return recent run log entries (newest first)."""
        return self._data["run_log"]

    def add_listener(self, listener: Callable[[], None]) -> CALLBACK_TYPE:
        """Register a callback invoked whenever stored data changes."""
        self._listeners.append(listener)

        def _remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return _remove

    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    async def async_load(self) -> dict[str, Any]:
        """Load persisted data from disk, initializing defaults on first run."""
        raw = await self._store.async_load()
        self._data = normalize_store_data(raw)
        return self._data

    async def async_save(self) -> None:
        """Persist current data to disk and notify listeners."""
        await self._store.async_save(self._data)
        self._notify()

    def get_schedule(self, schedule_id: str) -> dict[str, Any] | None:
        """Find an active schedule by ID."""
        for sched in self._data["schedules"]:
            if sched["id"] == schedule_id:
                return sched
        return None

    def get_deleted_schedule(self, schedule_id: str) -> dict[str, Any] | None:
        """Find a soft-deleted schedule by ID."""
        for sched in self._data["deleted_schedules"]:
            if sched["id"] == schedule_id:
                return sched
        return None

    async def async_upsert_schedule(self, raw: Mapping[str, Any]) -> dict[str, Any]:
        """Create a new schedule or update an existing one."""
        normalized = normalize_schedule(raw)
        existing_idx = next(
            (i for i, s in enumerate(self._data["schedules"]) if s["id"] == normalized["id"]),
            None,
        )

        if existing_idx is not None:
            old = self._data["schedules"][existing_idx]
            # Preserve active skip/override on edit unless caller explicitly mutated them
            if "skip_date" not in raw and "skip_mode" not in raw:
                skip_date, skip_mode = preserve_skip_on_save(old, normalized)
                normalized["skip_date"] = skip_date
                normalized["skip_mode"] = skip_mode
            if "next_override" not in raw and not normalized["skip_date"]:
                normalized["next_override"] = preserve_override_on_save(old, normalized)
            self._data["schedules"][existing_idx] = normalized
        else:
            existing_ids = {s["id"] for s in self._data["schedules"]}
            while normalized["id"] in existing_ids:
                normalized["id"] = f"{normalized['id']}_1"
            self._data["schedules"].append(normalized)

        await self.async_save()
        return copy.deepcopy(normalized)

    async def async_set_enabled(self, schedule_id: str, enabled: bool) -> dict[str, Any]:
        """Enable or disable a schedule (disabling clears any active skip)."""
        sched = self.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        sched["enabled"] = bool(enabled)
        if not sched["enabled"]:
            sched["skip_date"] = ""
            sched["skip_mode"] = SKIP_MODE_NONE
            sched["next_override"] = None
        await self.async_save()
        return copy.deepcopy(sched)

    async def async_set_skip(
        self, schedule_id: str, skip_date: str, skip_mode: str
    ) -> dict[str, Any]:
        """Persist an active skip on a schedule (clearing any one-time override)."""
        sched = self.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        sched["skip_date"] = skip_date
        sched["skip_mode"] = skip_mode
        sched["next_override"] = None
        await self.async_save()
        return copy.deepcopy(sched)

    async def async_clear_skip(self, schedule_id: str) -> dict[str, Any]:
        """Clear any active skip on a schedule."""
        sched = self.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        if sched["skip_date"] or sched["skip_mode"]:
            sched["skip_date"] = ""
            sched["skip_mode"] = SKIP_MODE_NONE
            await self.async_save()
        return copy.deepcopy(sched)

    async def async_set_override(
        self, schedule_id: str, override: Mapping[str, str]
    ) -> dict[str, Any]:
        """Persist an active one-time time override on a schedule (clearing any active skip)."""
        sched = self.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        sched["skip_date"] = ""
        sched["skip_mode"] = SKIP_MODE_NONE
        sched["next_override"] = {str(k): str(v) for k, v in override.items()}
        await self.async_save()
        return copy.deepcopy(sched)

    async def async_clear_override(self, schedule_id: str) -> dict[str, Any]:
        """Clear any active one-time time override on a schedule."""
        sched = self.get_schedule(schedule_id)
        if sched is None:
            raise KeyError(f"Schedule not found: {schedule_id}")
        if sched.get("next_override") is not None:
            sched["next_override"] = None
            await self.async_save()
        return copy.deepcopy(sched)

    async def async_soft_delete_schedule(
        self, schedule_id: str, *, reason: str = "Deleted"
    ) -> dict[str, Any]:
        """Move an active schedule into deleted_schedules."""
        idx = next(
            (i for i, s in enumerate(self._data["schedules"]) if s["id"] == schedule_id),
            None,
        )
        if idx is None:
            raise KeyError(f"Schedule not found: {schedule_id}")

        sched = self._data["schedules"].pop(idx)
        sched["skip_date"] = ""
        sched["skip_mode"] = SKIP_MODE_NONE
        sched["next_override"] = None
        sched["deleted_at"] = dt_util.now().isoformat()
        sched["deleted_reason"] = reason
        # Replace any older deleted record with the same id to avoid duplicates
        self._data["deleted_schedules"] = [
            d for d in self._data["deleted_schedules"] if d["id"] != schedule_id
        ]
        self._data["deleted_schedules"].insert(0, sched)
        await self.async_save()
        return copy.deepcopy(sched)

    async def async_restore_schedule(
        self,
        schedule_id: str,
        *,
        one_off_date: str | None = None,
        enable: bool | None = None,
    ) -> dict[str, Any]:
        """Restore a soft-deleted schedule back into active schedules."""
        idx = next(
            (i for i, s in enumerate(self._data["deleted_schedules"]) if s["id"] == schedule_id),
            None,
        )
        if idx is None:
            raise KeyError(f"Deleted schedule not found: {schedule_id}")

        sched = self._data["deleted_schedules"].pop(idx)
        sched.pop("deleted_at", None)
        sched.pop("deleted_reason", None)
        if one_off_date is not None:
            sched["one_off_date"] = one_off_date
        if enable is not None:
            sched["enabled"] = bool(enable)
        restored = normalize_schedule(sched)
        existing_ids = {s["id"] for s in self._data["schedules"]}
        while restored["id"] in existing_ids:
            restored["id"] = f"{restored['id']}_1"
        self._data["schedules"].append(restored)
        await self.async_save()
        return copy.deepcopy(restored)

    async def async_purge_deleted(self, schedule_id: str | None = None) -> int:
        """Permanently purge one deleted schedule or all deleted schedules."""
        before = len(self._data["deleted_schedules"])
        if schedule_id is None:
            self._data["deleted_schedules"] = []
        else:
            self._data["deleted_schedules"] = [
                d for d in self._data["deleted_schedules"] if d["id"] != schedule_id
            ]
        purged = before - len(self._data["deleted_schedules"])
        if purged > 0:
            await self.async_save()
        return purged

    async def async_update_settings(self, patch: Mapping[str, Any]) -> dict[str, Any]:
        """Merge a settings patch (including nested buckets/presets) and persist."""
        merged = copy.deepcopy(self._data["settings"])
        for key, value in patch.items():
            if key in ("buckets", "presets", "away_mode") and isinstance(value, Mapping):
                merged.setdefault(key, {}).update(value)
            else:
                merged[key] = copy.deepcopy(value)
        self._data["settings"] = normalize_settings(merged)
        await self.async_save()
        return copy.deepcopy(self._data["settings"])

    async def async_set_rescue_lamp(self, entity_id: str, snapshot: Mapping[str, Any]) -> None:
        """Persist a fade-out rescue snapshot for an entity."""
        self._data["rescue_lamps"][entity_id] = copy.deepcopy(dict(snapshot))
        await self.async_save()

    async def async_pop_rescue_lamp(self, entity_id: str) -> dict[str, Any] | None:
        """Remove and return a persisted rescue snapshot if present."""
        snap = self._data["rescue_lamps"].pop(entity_id, None)
        if snap is not None:
            await self.async_save()
        return snap

    async def async_clear_rescue_lamps(self) -> int:
        """Clear all persisted rescue snapshots."""
        count = len(self._data["rescue_lamps"])
        if count > 0:
            self._data["rescue_lamps"] = {}
            await self.async_save()
        return count

    async def async_set_away_sim(self, away_sim: Mapping[str, Any]) -> None:
        """Persist updated Away Mode activity simulation state."""
        self._data["away_sim"] = copy.deepcopy(dict(away_sim))
        await self.async_save()

    async def async_clear_away_sim(self) -> None:
        """Clear persisted Away Mode activity simulation state if non-empty."""
        cur = self.away_sim
        if cur.get("window_key") or cur.get("lamps") or cur.get("next_start_at"):
            self._data["away_sim"] = {"window_key": "", "lamps": {}, "next_start_at": ""}
            await self.async_save()

    async def async_append_run_log(self, entry: Mapping[str, Any]) -> None:
        """Prepend an execution entry to the run log (capped at MAX_RUN_LOG_ENTRIES)."""
        self._data["run_log"].insert(0, copy.deepcopy(dict(entry)))
        if len(self._data["run_log"]) > MAX_RUN_LOG_ENTRIES:
            del self._data["run_log"][MAX_RUN_LOG_ENTRIES:]
        await self.async_save()

    def export_json(self) -> dict[str, Any]:
        """Export the full store payload for Admin backup/portability."""
        payload = copy.deepcopy(self._data)
        payload["schema_version"] = STORAGE_VERSION
        return payload

    async def async_import_json(self, payload: Mapping[str, Any]) -> dict[str, Any]:
        """Validate, normalize, and replace store state from an Admin JSON import."""
        if not isinstance(payload, Mapping) or "schedules" not in payload:
            raise ValueError("Import payload must be a JSON object containing 'schedules'")
        self._data = normalize_store_data(payload)
        await self.async_save()
        return copy.deepcopy(self._data)
