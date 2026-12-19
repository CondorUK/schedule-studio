"""Integration tests for Schedule Studio entities, services, options reload, and diagnostics."""

from __future__ import annotations

from datetime import UTC, date, datetime
from typing import Any
from unittest.mock import patch

import pytest
from homeassistant.const import STATE_OFF, STATE_ON
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import service as service_helper
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.schedule_studio.const import (
    CONF_EXPOSE_SCHEDULE_SWITCHES,
    CONF_NON_ADMIN_ROLE,
    CONF_SHADOW_MODE,
    CONF_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    NAME,
    ROLE_FULL_EDIT,
)
from custom_components.schedule_studio.diagnostics import async_get_config_entry_diagnostics


async def _setup_entry(hass: HomeAssistant, **options: Any) -> MockConfigEntry:
    opts = {
        CONF_SHOW_SIDEBAR_PANEL: False,
        CONF_EXPOSE_SCHEDULE_SWITCHES: True,
        CONF_NON_ADMIN_ROLE: ROLE_FULL_EDIT,
        CONF_SHADOW_MODE: False,
        **options,
    }
    entry = MockConfigEntry(domain=DOMAIN, title=NAME, unique_id=DOMAIN, data={}, options=opts)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_entities_dynamic_switch_lifecycle_and_diagnostics(hass: HomeAssistant) -> None:
    entry = await _setup_entry(hass)
    rt = entry.runtime_data
    ent_reg = er.async_get(hass)

    # Integration sensors and binary sensor exist with clean entity_ids
    active_st = hass.states.get("sensor.schedule_studio_active_schedules")
    rescue_st = hass.states.get("sensor.schedule_studio_fade_rescue")
    conflict_st = hass.states.get("binary_sensor.schedule_studio_conflicts")
    assert active_st is not None and active_st.state == "0"
    assert rescue_st is not None and rescue_st.state == "0"
    assert conflict_st is not None and conflict_st.state == STATE_OFF

    # Create a schedule -> per-schedule switch appears + active_schedules updates
    await rt.store.async_upsert_schedule(
        {
            "id": "evening_on",
            "name": "Evening On",
            "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
            "time": "18:00",
            "has_off_time": True,
            "off_time": "22:30",
            "entities": ["light.lamp"],
        }
    )
    await hass.async_block_till_done()

    uid = f"{DOMAIN}_schedule_evening_on"
    sw_entity_id = ent_reg.async_get_entity_id("switch", DOMAIN, uid)
    assert sw_entity_id is not None
    sw_state = hass.states.get(sw_entity_id)
    assert sw_state is not None
    assert sw_state.state == STATE_ON
    assert sw_state.attributes["resolved_start_time"] == "18:00"
    assert sw_state.attributes["resolved_off_time"] == "22:30"
    assert sw_state.attributes["skip_active"] is False
    assert sw_state.attributes["entities"] == ["light.lamp"]
    assert sw_state.attributes["is_one_off"] is False
    assert hass.states.get("sensor.schedule_studio_active_schedules").state == "1"  # type: ignore[union-attr]

    # Toggle switch OFF -> disables schedule
    await hass.services.async_call("switch", "turn_off", {"entity_id": sw_entity_id}, blocking=True)
    await hass.async_block_till_done()
    assert rt.store.get_schedule("evening_on")["enabled"] is False  # type: ignore[index]
    assert hass.states.get("sensor.schedule_studio_active_schedules").state == "0"  # type: ignore[union-attr]

    # Re-enable + add conflicting schedule -> binary_sensor.schedule_studio_conflicts turns ON
    await hass.services.async_call("switch", "turn_on", {"entity_id": sw_entity_id}, blocking=True)
    await rt.store.async_upsert_schedule(
        {
            "id": "evening_dup",
            "name": "Evening Overlap",
            "days": ["mon"],
            "time": "18:00",
            "entities": ["light.lamp"],
        }
    )
    await hass.async_block_till_done()
    c_state = hass.states.get("binary_sensor.schedule_studio_conflicts")
    assert c_state is not None and c_state.state == STATE_ON
    assert c_state.attributes["count"] == 1

    # Soft-delete removes switch from state and entity registry; restore recreates same unique_id
    await rt.store.async_soft_delete_schedule("evening_dup")
    await hass.async_block_till_done()
    dup_uid = f"{DOMAIN}_schedule_evening_dup"
    assert ent_reg.async_get_entity_id("switch", DOMAIN, dup_uid) is None
    assert hass.states.get("binary_sensor.schedule_studio_conflicts").state == STATE_OFF  # type: ignore[union-attr]

    await rt.scheduler.async_restore_schedule("evening_dup")
    await hass.async_block_till_done()
    assert ent_reg.async_get_entity_id("switch", DOMAIN, dup_uid) is not None

    # Fade rescue sensor reflects persisted rescue lamps
    await rt.rescue.async_record_snapshot("light.lamp", {"brightness_pct": 70})
    await hass.async_block_till_done()
    r_state = hass.states.get("sensor.schedule_studio_fade_rescue")
    assert r_state is not None and r_state.state == "1"
    assert r_state.attributes["lamps"]["light.lamp"]["brightness_pct"] == 70

    # Diagnostics returns full sanitized snapshot
    diag = await async_get_config_entry_diagnostics(hass, entry)
    assert len(diag["schedules"]) == 2
    assert diag["rescue_lamps"]["light.lamp"]["brightness_pct"] == 70
    assert "devices" not in diag

    # Toggling expose_schedule_switches OFF removes per-schedule switch registry entries on reload
    hass.config_entries.async_update_entry(
        entry, options={**entry.options, CONF_EXPOSE_SCHEDULE_SWITCHES: False}
    )
    await hass.async_block_till_done()
    assert ent_reg.async_get_entity_id("switch", DOMAIN, uid) is None
    assert await hass.config_entries.async_unload(entry.entry_id)


async def test_ha_services_run_skip_fade_and_cancel(hass: HomeAssistant) -> None:
    entry = await _setup_entry(hass, **{CONF_SHADOW_MODE: True})
    rt = entry.runtime_data

    calls: list[tuple[str, str, dict[str, Any]]] = []

    async def _handler(call: ServiceCall) -> None:
        calls.append((call.domain, call.service, dict(call.data)))
        hass.states.async_set(
            call.data["entity_id"], STATE_ON if call.service == "turn_on" else STATE_OFF
        )

    for dom in ("light", "switch"):
        for svc in ("turn_on", "turn_off"):
            hass.services.async_register(dom, svc, _handler)

    hass.states.async_set("switch.plug", STATE_OFF)

    await rt.store.async_upsert_schedule(
        {
            "id": "svc_sched",
            "name": "Service Test",
            "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
            "time": "19:00",
            "fade_type": "fast",
            "entities": ["switch.plug"],
        }
    )

    # run_schedule in Shadow Mode logs without touching switch.plug; force_preview=True overrides it
    await hass.services.async_call(
        DOMAIN, "run_schedule", {"schedule_id": "svc_sched"}, blocking=True
    )
    assert calls == []
    assert rt.store.run_log[0]["shadow"] is True

    await hass.services.async_call(
        DOMAIN,
        "run_schedule",
        {"schedule_id": "svc_sched", "force_preview": True},
        blocking=True,
    )
    assert calls == [("switch", "turn_on", {"entity_id": "switch.plug"})]

    # skip_next sets skip_date & skip_mode
    await hass.services.async_call(DOMAIN, "skip_next", {"schedule_id": "svc_sched"}, blocking=True)
    assert rt.store.get_schedule("svc_sched")["skip_mode"] != ""  # type: ignore[index]

    # smooth_fade + cancel_fade services execute cleanly
    await hass.services.async_call(
        DOMAIN,
        "smooth_fade",
        {"entities": ["switch.plug"], "direction": "off", "duration_minutes": 1},
        blocking=True,
    )
    assert calls[-1] == ("switch", "turn_off", {"entity_id": "switch.plug"})
    await hass.services.async_call(DOMAIN, "cancel_fade", {}, blocking=True)

    # Unknown schedule raises ServiceValidationError
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "run_schedule", {"schedule_id": "missing"}, blocking=True
        )
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "skip_next", {"schedule_id": "missing"}, blocking=True
        )


async def test_daily_refresh_updates_switch_and_rapid_delete_restore_keeps_registry(
    hass: HomeAssistant,
) -> None:
    await hass.config.async_set_time_zone("UTC")
    entry = await _setup_entry(hass)
    rt = entry.runtime_data
    ent_reg = er.async_get(hass)

    sun_time = [datetime(2026, 12, 4, 16, 0, tzinfo=UTC)]

    def _fake_astral(_hass: HomeAssistant, _event: str, _target_date: date) -> datetime:
        return sun_time[0]

    with patch(
        "custom_components.schedule_studio.sun_utils.sun_helper.get_astral_event_date",
        side_effect=_fake_astral,
    ):
        rt.scheduler.sun_cache.invalidate()
        await rt.store.async_upsert_schedule(
            {
                "id": "sun_sw",
                "name": "Sunset Lamp",
                "trigger_type": "sunset",
                "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
                "entities": ["light.lamp"],
            }
        )
        await hass.async_block_till_done()

        uid = f"{DOMAIN}_schedule_sun_sw"
        sw_id = ent_reg.async_get_entity_id("switch", DOMAIN, uid)
        assert sw_id is not None
        assert hass.states.get(sw_id).attributes["resolved_start_time"] == "16:00"  # type: ignore[union-attr]

        # Simulate 00:01 daily refresh with new sunset time (16:12) — switch MUST update
        sun_time[0] = datetime(2026, 12, 4, 16, 12, tzinfo=UTC)
        await rt.scheduler._handle_daily_refresh(datetime(2026, 12, 4, 0, 1, tzinfo=UTC))
        await hass.async_block_till_done()
        assert hass.states.get(sw_id).attributes["resolved_start_time"] == "16:12"  # type: ignore[union-attr]

    # Rapid soft-delete + immediate restore before block_till_done MUST keep switch registered
    await rt.store.async_soft_delete_schedule("sun_sw")
    await rt.scheduler.async_restore_schedule("sun_sw")
    await hass.async_block_till_done()
    assert ent_reg.async_get_entity_id("switch", DOMAIN, uid) is not None


async def test_services_yaml_parses_cleanly_and_heavy_attributes_unrecorded(
    hass: HomeAssistant,
) -> None:
    """Regression: services.yaml keeps 'off' as string and excludes heavy attrs from Recorder."""
    from custom_components.schedule_studio.binary_sensor import ConflictsBinarySensor
    from custom_components.schedule_studio.sensor import ActiveSchedulesSensor, FadeRescueSensor

    await _setup_entry(hass)
    descriptions = await service_helper.async_get_all_descriptions(hass)
    ss_services = descriptions.get(DOMAIN, {})
    assert {"run_schedule", "smooth_fade", "skip_next", "cancel_fade"} <= set(ss_services)
    leg_options = ss_services["run_schedule"]["fields"]["leg"]["selector"]["select"]["options"]
    assert leg_options == ["start", "off"]
    assert all(isinstance(opt, str) for opt in leg_options)

    assert {"run_log", "active_fades"} <= ActiveSchedulesSensor._unrecorded_attributes
    assert "lamps" in FadeRescueSensor._unrecorded_attributes
    assert "conflicts" in ConflictsBinarySensor._unrecorded_attributes
    active_st = hass.states.get("sensor.schedule_studio_active_schedules")
    assert active_st is not None and "run_log" in active_st.attributes


async def test_dynamic_switch_entities_attr_and_single_broadcast_discovery(
    hass: HomeAssistant,
) -> None:
    """Regression (#8, #9): Switch exposes resolved dynamic entities and broadcast shares one discovery scan."""
    from homeassistant.helpers import area_registry as ar

    entry = await _setup_entry(hass)
    rt = entry.runtime_data
    area_reg = ar.async_get(hass)
    ent_reg = er.async_get(hass)

    den = area_reg.async_create("Den")
    lamp = ent_reg.async_get_or_create("light", "demo", "den_lamp", suggested_object_id="den_lamp")
    ent_reg.async_update_entity(lamp.entity_id, area_id=den.id)
    hass.states.async_set(lamp.entity_id, STATE_OFF, {"friendly_name": "Den Lamp"})

    await rt.store.async_upsert_schedule(
        {
            "id": "dyn_den",
            "name": "Den Evening",
            "days": ["mon"],
            "time": "19:00",
            "areas": [den.id],
            "entities": [],
        }
    )
    await hass.async_block_till_done()

    sw_id = ent_reg.async_get_entity_id("switch", DOMAIN, f"{DOMAIN}_schedule_dyn_den")
    assert sw_id is not None
    assert hass.states.get(sw_id).attributes["entities"] == [lamp.entity_id]  # type: ignore[union-attr]

    # Attach 3 simulated WS subscribers + existing sensors/switches -> ONE discovery call per broadcast
    from custom_components.schedule_studio import discovery as disc_mod

    orig_discover = disc_mod.async_discover_devices
    call_count = 0

    def _counting_discover(*args: Any, **kwargs: Any) -> dict[str, Any]:
        nonlocal call_count
        call_count += 1
        return orig_discover(*args, **kwargs)

    unsubs = [
        rt.add_update_listener(lambda: rt.build_state_payload(is_admin=True)),
        rt.add_update_listener(lambda: rt.build_state_payload(is_admin=False)),
        rt.add_update_listener(lambda: rt.build_state_payload(is_admin=True)),
    ]
    try:
        with patch(
            "custom_components.schedule_studio.async_discover_devices",
            side_effect=_counting_discover,
        ):
            rt.notify_update()
        assert call_count == 1
    finally:
        for unsub in unsubs:
            unsub()
