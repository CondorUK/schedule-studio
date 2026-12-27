"""Tests for Schedule Studio WebSocket API and authoritative permission enforcement."""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta
from typing import Any
from unittest.mock import patch

from homeassistant.const import SUN_EVENT_SUNRISE
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.schedule_studio.const import (
    CONF_EXPOSE_SCHEDULE_SWITCHES,
    CONF_NON_ADMIN_ROLE,
    CONF_SHADOW_MODE,
    CONF_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    NAME,
    ROLE_FULL_EDIT,
    ROLE_TOGGLE_SKIP_ONLY,
)


async def _setup_entry(hass: HomeAssistant, *, non_admin_role: str) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=NAME,
        unique_id=DOMAIN,
        data={},
        options={
            CONF_SHOW_SIDEBAR_PANEL: False,
            CONF_EXPOSE_SCHEDULE_SWITCHES: True,
            CONF_NON_ADMIN_ROLE: non_admin_role,
            CONF_SHADOW_MODE: False,
        },
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def _make_ws_for_user(hass: HomeAssistant, hass_ws_client: Any, *, is_admin: bool) -> Any:
    user = await hass.auth.async_create_user(
        "Admin" if is_admin else "Household",
        group_ids=["system-admin"] if is_admin else ["system-users"],
    )
    refresh_token = await hass.auth.async_create_refresh_token(user, client_id="http://test")
    token = hass.auth.async_create_access_token(refresh_token)
    return await hass_ws_client(hass, access_token=token)


async def test_ws_full_edit_non_admin_vs_admin_boundaries(
    hass: HomeAssistant, hass_ws_client: Any
) -> None:
    await _setup_entry(hass, non_admin_role=ROLE_FULL_EDIT)
    non_admin = await _make_ws_for_user(hass, hass_ws_client, is_admin=False)
    admin = await _make_ws_for_user(hass, hass_ws_client, is_admin=True)

    # Non-admin in full_edit can view, upsert, duplicate, toggle, skip, soft-delete, restore
    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/get_state"})
    state_msg = await non_admin.receive_json()
    assert state_msg["success"] is True
    assert state_msg["result"]["permissions"] == {
        "is_admin": False,
        "can_edit": True,
        "can_admin_actions": False,
    }

    await non_admin.send_json_auto_id(
        {
            "type": f"{DOMAIN}/upsert_schedule",
            "schedule": {
                "id": "s1",
                "name": "Hallway",
                "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
                "time": "18:00",
                "entities": ["light.hall"],
            },
        }
    )
    assert (await non_admin.receive_json())["success"] is True

    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/duplicate_schedule", "schedule_id": "s1"})
    dup_res = await non_admin.receive_json()
    assert dup_res["success"] is True
    assert dup_res["result"]["schedule"]["name"] == "Hallway (Copy)"

    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/skip_next", "schedule_id": "s1"})
    assert (await non_admin.receive_json())["success"] is True

    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/clear_skip", "schedule_id": "s1"})
    assert (await non_admin.receive_json())["success"] is True

    await non_admin.send_json_auto_id(
        {"type": f"{DOMAIN}/soft_delete_schedule", "schedule_id": "s1"}
    )
    assert (await non_admin.receive_json())["success"] is True

    # Non-admin MUST be rejected on all 5 Admin-only commands
    for cmd in (
        {"type": f"{DOMAIN}/purge_deleted", "schedule_id": "s1"},
        {"type": f"{DOMAIN}/update_settings", "settings": {"include_all_switches": True}},
        {"type": f"{DOMAIN}/clear_rescue"},
        {"type": f"{DOMAIN}/export_json"},
        {"type": f"{DOMAIN}/import_json", "backup": {"schedules": []}},
    ):
        await non_admin.send_json_auto_id(cmd)
        resp = await non_admin.receive_json()
        assert resp["success"] is False
        assert resp["error"]["code"] == "unauthorized"

    # Non-admin CAN restore in full_edit
    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/restore_schedule", "schedule_id": "s1"})
    assert (await non_admin.receive_json())["success"] is True

    # Admin succeeds on all Admin-only commands including export/import round-trip
    await admin.send_json_auto_id(
        {"type": f"{DOMAIN}/update_settings", "settings": {"include_all_switches": True}}
    )
    assert (await admin.receive_json())["result"]["settings"]["include_all_switches"] is True

    await admin.send_json_auto_id({"type": f"{DOMAIN}/export_json"})
    exp_res = await admin.receive_json()
    assert exp_res["success"] is True
    backup = exp_res["result"]["backup"]

    await admin.send_json_auto_id({"type": f"{DOMAIN}/import_json", "backup": backup})
    imp_res = await admin.receive_json()
    assert imp_res["success"] is True
    assert imp_res["result"]["imported_count"] == 2

    await admin.send_json_auto_id({"type": f"{DOMAIN}/soft_delete_schedule", "schedule_id": "s1"})
    assert (await admin.receive_json())["success"] is True
    await admin.send_json_auto_id({"type": f"{DOMAIN}/purge_deleted", "schedule_id": "s1"})
    assert (await admin.receive_json())["result"]["purged"] == 1

    # Invalid JSON import returns invalid_format
    await admin.send_json_auto_id({"type": f"{DOMAIN}/import_json", "backup": {"bad": True}})
    bad_imp = await admin.receive_json()
    assert bad_imp["success"] is False
    assert bad_imp["error"]["code"] == "invalid_format"

    # Admin clear_rescue (single + all)
    rt = hass.data[DOMAIN]["runtime"]
    await rt.rescue.async_record_snapshot("light.a", {"brightness_pct": 80})
    await rt.rescue.async_record_snapshot("light.b", {"brightness_pct": 60})
    await admin.send_json_auto_id({"type": f"{DOMAIN}/clear_rescue", "entity_id": "light.a"})
    assert (await admin.receive_json())["result"]["cleared"] == 1
    await admin.send_json_auto_id({"type": f"{DOMAIN}/clear_rescue"})
    assert (await admin.receive_json())["result"]["cleared"] == 1
    assert rt.store.rescue_lamps == {}


async def test_ws_toggle_skip_only_role_and_live_subscribe(
    hass: HomeAssistant, hass_ws_client: Any
) -> None:
    entry = await _setup_entry(hass, non_admin_role=ROLE_TOGGLE_SKIP_ONLY)
    await entry.runtime_data.store.async_upsert_schedule(
        {
            "id": "s_role",
            "name": "Porch",
            "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
            "time": "20:00",
        }
    )

    non_admin = await _make_ws_for_user(hass, hass_ws_client, is_admin=False)

    # Subscribe receives initial snapshot + live push on toggle
    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    sub_ack = await non_admin.receive_json()
    assert sub_ack["success"] is True
    initial_ev = await non_admin.receive_json()
    assert initial_ev["type"] == "event"
    assert initial_ev["event"]["permissions"]["can_edit"] is False

    # Allowed in toggle_skip_only: skip_next, clear_skip, set_enabled
    await non_admin.send_json_auto_id({"type": f"{DOMAIN}/skip_next", "schedule_id": "s_role"})
    msg1 = await non_admin.receive_json()
    msg2 = await non_admin.receive_json()
    types = {msg1["type"], msg2["type"]}
    assert types == {"result", "event"}

    await non_admin.send_json_auto_id(
        {"type": f"{DOMAIN}/set_enabled", "schedule_id": "s_role", "enabled": False}
    )
    r1 = await non_admin.receive_json()
    r2 = await non_admin.receive_json()
    assert {r1["type"], r2["type"]} == {"result", "event"}

    # Rejected in toggle_skip_only: upsert, duplicate, soft_delete, restore, run_schedule, cancel_fade
    for cmd in (
        {"type": f"{DOMAIN}/upsert_schedule", "schedule": {"id": "x", "name": "Nope"}},
        {"type": f"{DOMAIN}/duplicate_schedule", "schedule_id": "s_role"},
        {"type": f"{DOMAIN}/soft_delete_schedule", "schedule_id": "s_role"},
        {"type": f"{DOMAIN}/restore_schedule", "schedule_id": "s_role"},
        {"type": f"{DOMAIN}/run_schedule", "schedule_id": "s_role"},
        {"type": f"{DOMAIN}/cancel_fade"},
    ):
        await non_admin.send_json_auto_id(cmd)
        resp = await non_admin.receive_json()
        assert resp["success"] is False
        assert resp["error"]["code"] == "unauthorized"


async def test_ws_subscribe_survives_options_flow_reload(
    hass: HomeAssistant, hass_ws_client: Any
) -> None:
    entry = await _setup_entry(hass, non_admin_role=ROLE_FULL_EDIT)
    admin = await _make_ws_for_user(hass, hass_ws_client, is_admin=True)

    await admin.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    assert (await admin.receive_json())["success"] is True
    initial = await admin.receive_json()
    assert initial["event"]["options"][CONF_SHADOW_MODE] is False

    # Toggling Shadow Mode reloads the config entry and swaps runtime; subscriber MUST stay alive
    hass.config_entries.async_update_entry(entry, options={**entry.options, CONF_SHADOW_MODE: True})
    await hass.async_block_till_done()

    # Receive push reflecting shadow_mode=True after reload
    reloaded_ev = await admin.receive_json()
    assert reloaded_ev["type"] == "event"
    assert reloaded_ev["event"]["options"][CONF_SHADOW_MODE] is True

    # Subsequent mutations on the new runtime still push to the original subscription
    await entry.runtime_data.store.async_upsert_schedule({"id": "post_reload", "name": "Live"})
    await hass.async_block_till_done()
    live_ev = await admin.receive_json()
    assert live_ev["type"] == "event"
    assert any(s["id"] == "post_reload" for s in live_ev["event"]["schedules"])


async def test_ws_get_state_includes_per_day_sun_times_for_upcoming_week(
    hass: HomeAssistant, hass_ws_client: Any
) -> None:
    await hass.config.async_set_time_zone("UTC")
    entry = await _setup_entry(hass, non_admin_role=ROLE_FULL_EDIT)
    admin = await _make_ws_for_user(hass, hass_ws_client, is_admin=True)

    today = dt_util.now().date()

    def _varying_astral(_hass: HomeAssistant, event: str, target_date: date) -> datetime:
        delta = (target_date - today).days
        base_min = (7 * 60 + delta * 3) if event == SUN_EVENT_SUNRISE else (17 * 60 - delta * 2)
        h, m = divmod(base_min, 60)
        return datetime(target_date.year, target_date.month, target_date.day, h, m, tzinfo=UTC)

    with patch(
        "custom_components.schedule_studio.sun_utils.sun_helper.get_astral_event_date",
        side_effect=_varying_astral,
    ):
        entry.runtime_data.scheduler.sun_cache.invalidate()
        await admin.send_json_auto_id({"type": f"{DOMAIN}/get_state"})
        resp = await admin.receive_json()

    assert resp["success"] is True
    by_date = resp["result"]["sun_times_by_date"]
    assert set(by_date.keys()) == {(today + timedelta(days=d)).isoformat() for d in range(-1, 7)}
    assert by_date[today.isoformat()] == {"sunrise": "07:00", "sunset": "17:00"}
    assert by_date[(today + timedelta(days=3)).isoformat()] == {
        "sunrise": "07:09",
        "sunset": "16:54",
    }
    assert by_date[(today - timedelta(days=1)).isoformat()] == {
        "sunrise": "06:57",
        "sunset": "17:02",
    }


async def test_ws_override_next_and_service_allowed_for_toggle_skip_only(
    hass: HomeAssistant, hass_ws_client: Any
) -> None:
    await hass.config.async_set_time_zone("UTC")
    entry = await _setup_entry(hass, non_admin_role=ROLE_TOGGLE_SKIP_ONLY)
    await entry.runtime_data.store.async_upsert_schedule(
        {
            "id": "ov1",
            "name": "Morning",
            "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
            "time": "07:00",
            "has_off_time": True,
            "off_time": "08:30",
        }
    )
    member = await _make_ws_for_user(hass, hass_ws_client, is_admin=False)

    # Non-admin toggle_skip_only user can set and clear a one-time override
    with patch(
        "custom_components.schedule_studio.scheduler.dt_util.now",
        return_value=datetime(2026, 12, 4, 22, 0, tzinfo=UTC),
    ):
        await member.send_json_auto_id(
            {
                "type": f"{DOMAIN}/override_next",
                "schedule_id": "ov1",
                "start_time": "08:15",
                "off_time": "09:45",
            }
        )
        res = await member.receive_json()
    assert res["success"] is True
    assert res["result"]["schedule"]["next_override"]["start_time"] == "08:15"
    assert res["result"]["schedule"]["next_override"]["off_time"] == "09:45"

    await member.send_json_auto_id({"type": f"{DOMAIN}/get_state"})
    state_res = await member.receive_json()
    ov_sched = next(s for s in state_res["result"]["schedules"] if s["id"] == "ov1")
    assert ov_sched["override_active"] is True

    await member.send_json_auto_id({"type": f"{DOMAIN}/clear_override", "schedule_id": "ov1"})
    cleared = await member.receive_json()
    assert cleared["success"] is True
    assert cleared["result"]["schedule"]["next_override"] is None

    # HA service schedule_studio.override_next also works
    with patch(
        "custom_components.schedule_studio.scheduler.dt_util.now",
        return_value=datetime(2026, 12, 4, 22, 0, tzinfo=UTC),
    ):
        await hass.services.async_call(
            DOMAIN,
            "override_next",
            {"schedule_id": "ov1", "start_time": "08:30"},
            blocking=True,
        )
    sched = entry.runtime_data.store.get_schedule("ov1")
    assert sched is not None
    assert sched["next_override"]["start_time"] == "08:30"
    assert sched["next_override"]["off_time"] == "10:00"

    # Explicit future for_date works over WebSocket for non-admin toggle_skip_only users too
    with patch(
        "custom_components.schedule_studio.scheduler.dt_util.now",
        return_value=datetime(2026, 12, 4, 22, 0, tzinfo=UTC),
    ):
        await member.send_json_auto_id(
            {
                "type": f"{DOMAIN}/override_next",
                "schedule_id": "ov1",
                "start_time": "09:00",
                "off_time": "10:30",
                "for_date": "2026-12-08",
            }
        )
        fut_res = await member.receive_json()
    assert fut_res["success"] is True
    assert fut_res["result"]["schedule"]["next_override"]["for_date"] == "2026-12-08"
    assert fut_res["result"]["schedule"]["next_override"]["start_date"] == "2026-12-08"
    assert fut_res["result"]["schedule"]["next_override"]["start_time"] == "09:00"
