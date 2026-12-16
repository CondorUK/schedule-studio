"""Tests for models.py and store.py."""

from __future__ import annotations

import pytest
from homeassistant.core import HomeAssistant

from custom_components.schedule_studio.const import MAX_RUN_LOG_ENTRIES
from custom_components.schedule_studio.models import (
    format_hhmm,
    normalize_schedule,
    normalize_settings,
    parse_hhmm,
    parse_iso_date,
)
from custom_components.schedule_studio.store import ScheduleStore


def test_time_and_date_helpers() -> None:
    assert parse_hhmm("00:00") == 0
    assert parse_hhmm("23:59") == 1439
    assert parse_hhmm("06:30") == 390
    assert parse_hhmm("24:00") is None
    assert parse_hhmm("12:60") is None
    assert parse_hhmm("bad") is None
    assert parse_hhmm(None) is None

    assert format_hhmm(0) == "00:00"
    assert format_hhmm(1439) == "23:59"
    assert format_hhmm(-50) == "00:00"
    assert format_hhmm(9999) == "23:59"

    assert parse_iso_date("2026-12-04").isoformat() == "2026-12-04"  # type: ignore[union-attr]
    assert parse_iso_date("") is None
    assert parse_iso_date("not-a-date") is None


def test_normalize_schedule_clamps_and_preserves_reserved_v11_keys() -> None:
    sched = normalize_schedule(
        {
            "id": "s1",
            "name": "  Evening  ",
            "trigger_type": "sunset",
            "sun_offset": 999,
            "fade_type": "slow",
            "fade_duration": 99,
            "brightness": 200,
            "days": ["fri", "mon", "MON", "invalid"],
            "entities": ["light.a", "light.a", "light.b"],
            # Reserved v1.1+ keys
            "areas": ["living_room"],
            "floors": ["ground"],
            "exclude_entities": ["light.c"],
            "color_mode": "rgb",
            "rgb_color": [255, 128, 0],
            "scene_entity_id": "scene.movie",
            "conditions": [{"type": "home"}],
        }
    )
    assert sched["name"] == "Evening"
    assert sched["sun_offset"] == 180
    assert sched["fade_duration"] == 60
    assert sched["brightness"] == 100
    assert normalize_schedule({"fade_type": "slow", "fade_duration": 0.5})["fade_duration"] == 0.5
    assert normalize_schedule({"fade_type": "slow", "fade_duration": 0.1})["fade_duration"] == 0.25
    assert sched["days"] == ["mon", "fri"]
    assert sched["entities"] == ["light.a", "light.b"]
    assert sched["areas"] == ["living_room"]
    assert sched["floors"] == ["ground"]
    assert sched["exclude_entities"] == ["light.c"]
    assert sched["color_mode"] == "rgb"
    assert sched["rgb_color"] == [255, 128, 0]
    assert sched["scene_entity_id"] == "scene.movie"
    assert sched["conditions"] == [{"type": "home"}]


def test_normalize_settings_preserves_reserved_keys() -> None:
    cfg = normalize_settings(
        {
            "buckets": {"evening": "17:30"},
            "presets": {"warm": 2800},
            "default_transition": 10,
            "fade_step_seconds": 0,
            "rescue_off_dwell_seconds": 8,
            "global_times": {"bedtime": "22:30"},
        }
    )
    assert cfg["buckets"]["evening"] == "17:30"
    assert cfg["buckets"]["morning"] == "05:00"
    assert cfg["presets"]["warm"] == 2800
    assert cfg["presets"]["cosy"] == 2500
    assert cfg["default_transition"] == 2
    assert normalize_settings({"default_transition": 0})["default_transition"] == 0
    assert cfg["fade_step_seconds"] == 1
    assert cfg["rescue_off_dwell_seconds"] == 8
    assert cfg["global_times"] == {"bedtime": "22:30"}


async def test_store_persistence_and_crud(hass: HomeAssistant) -> None:
    store = ScheduleStore(hass)
    await store.async_load()
    assert store.schedules == []

    listener_calls = 0

    def _on_change() -> None:
        nonlocal listener_calls
        listener_calls += 1

    unsub = store.add_listener(_on_change)

    created = await store.async_upsert_schedule(
        {
            "id": "sched_1",
            "name": "Morning",
            "days": ["mon", "tue"],
            "time": "07:00",
            "has_off_time": True,
            "off_time": "09:00",
            "entities": ["light.hall"],
        }
    )
    assert created["id"] == "sched_1"
    assert listener_calls == 1

    await store.async_set_skip("sched_1", "2026-12-07", "off_only")
    # Editing name with same days and Auto-Off intact preserves skip
    updated = await store.async_upsert_schedule(
        {
            "id": "sched_1",
            "name": "Morning Updated",
            "days": ["mon", "tue"],
            "time": "07:15",
            "has_off_time": True,
            "off_time": "09:00",
            "entities": ["light.hall"],
        }
    )
    assert updated["skip_date"] == "2026-12-07"
    assert updated["skip_mode"] == "off_only"

    # Changing days clears active skip
    updated2 = await store.async_upsert_schedule(
        {
            "id": "sched_1",
            "name": "Morning Updated",
            "days": ["mon", "wed"],
            "time": "07:15",
            "has_off_time": True,
            "off_time": "09:00",
            "entities": ["light.hall"],
        }
    )
    assert updated2["skip_date"] == ""
    assert updated2["skip_mode"] == ""

    # Disabling clears skip
    await store.async_set_skip("sched_1", "2026-12-07", "cycle")
    disabled = await store.async_set_enabled("sched_1", False)
    assert disabled["enabled"] is False
    assert disabled["skip_date"] == ""

    # Soft delete, restore, soft delete, purge
    deleted = await store.async_soft_delete_schedule("sched_1", reason="Deleted")
    assert deleted["deleted_reason"] == "Deleted"
    assert store.get_schedule("sched_1") is None
    assert store.get_deleted_schedule("sched_1") is not None

    restored = await store.async_restore_schedule("sched_1", enable=True)
    assert restored["enabled"] is True
    assert "deleted_at" not in restored

    await store.async_soft_delete_schedule("sched_1")
    assert await store.async_purge_deleted("sched_1") == 1
    assert store.deleted_schedules == []

    # Settings & rescue lamps & run log capping
    await store.async_update_settings({"include_all_switches": True, "presets": {"cosy": 2400}})
    await store.async_set_rescue_lamp(
        "light.hall", {"brightness_pct": 80, "color_temp_kelvin": 2700}
    )
    for idx in range(MAX_RUN_LOG_ENTRIES + 5):
        await store.async_append_run_log({"seq": idx})
    assert len(store.run_log) == MAX_RUN_LOG_ENTRIES
    assert store.run_log[0]["seq"] == MAX_RUN_LOG_ENTRIES + 4

    # Simulate HA restart with a fresh ScheduleStore reading from .storage
    reloaded = ScheduleStore(hass)
    await reloaded.async_load()
    assert reloaded.settings["include_all_switches"] is True
    assert reloaded.settings["presets"]["cosy"] == 2400
    assert reloaded.rescue_lamps["light.hall"]["brightness_pct"] == 80
    assert len(reloaded.run_log) == MAX_RUN_LOG_ENTRIES

    # Export / Import round-trip + invalid import rejection
    exported = reloaded.export_json()
    assert exported["schema_version"] == 1
    exported["schedules"].append({"id": "imported_1", "name": "Imported", "entities": ["light.a"]})
    await store.async_import_json(exported)
    assert store.get_schedule("imported_1") is not None

    with pytest.raises(ValueError):
        await store.async_import_json({"not_schedules": []})

    # Restoring a deleted schedule when an active schedule shares its ID avoids duplicate IDs
    await store.async_upsert_schedule({"id": "dup_id", "name": "Original", "entities": ["light.a"]})
    await store.async_soft_delete_schedule("dup_id")
    await store.async_upsert_schedule(
        {"id": "dup_id", "name": "Replacement", "entities": ["light.b"]}
    )
    restored_dup = await store.async_restore_schedule("dup_id")
    assert restored_dup["id"] != "dup_id"
    assert len({s["id"] for s in store.schedules}) == len(store.schedules)

    unsub()
