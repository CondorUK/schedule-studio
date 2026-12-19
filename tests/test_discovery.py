"""Tests for discovery.py multi-home device discovery, capabilities, and target expansion."""

from __future__ import annotations

from homeassistant.const import STATE_UNAVAILABLE, EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
)
from homeassistant.helpers import (
    entity_registry as er,
)
from homeassistant.helpers import (
    floor_registry as fr,
)
from homeassistant.helpers import (
    label_registry as lr,
)

from custom_components.schedule_studio.conflicts import detect_conflicts
from custom_components.schedule_studio.discovery import (
    async_discover_devices,
    clamp_kelvin,
    expand_target_entities,
    get_entity_capabilities,
    resolve_schedule_entities,
)
from custom_components.schedule_studio.models import normalize_schedule


def test_discovery_floor_ordering_filtering_and_offline_lights(hass: HomeAssistant) -> None:
    floor_reg = fr.async_get(hass)
    area_reg = ar.async_get(hass)
    ent_reg = er.async_get(hass)

    f_up = floor_reg.async_create("First Floor", level=1)
    f_down = floor_reg.async_create("Ground Floor", level=0)
    a_bed = area_reg.async_create("Bedroom", floor_id=f_up.floor_id)
    a_living = area_reg.async_create("Living Room", floor_id=f_down.floor_id)

    # Register entities (bed_lamp is a switch_as_x light wrapping zha switch.bed_lamp)
    e_bed = ent_reg.async_get_or_create(
        "light", "switch_as_x", "bed_lamp", suggested_object_id="bed_lamp"
    )
    ent_reg.async_update_entity(e_bed.entity_id, area_id=a_bed.id)

    e_off = ent_reg.async_get_or_create(
        "light", "demo", "offline_lamp", suggested_object_id="offline_lamp"
    )
    ent_reg.async_update_entity(e_off.entity_id, area_id=a_living.id)

    e_plug = ent_reg.async_get_or_create(
        "switch", "demo", "tv_plug", suggested_object_id="tv_plug", original_device_class="outlet"
    )
    ent_reg.async_update_entity(e_plug.entity_id, area_id=a_living.id)

    e_cfg = ent_reg.async_get_or_create(
        "switch",
        "demo",
        "cfg_sw",
        suggested_object_id="cfg_sw",
        entity_category=EntityCategory.CONFIG,
    )
    ent_reg.async_update_entity(e_cfg.entity_id, area_id=a_living.id)

    e_wrap = ent_reg.async_get_or_create(
        "switch", "zha", "bed_lamp_w", suggested_object_id="bed_lamp"
    )
    ent_reg.async_update_entity(e_wrap.entity_id, area_id=a_bed.id)

    # States
    hass.states.async_set(
        "light.bed_lamp",
        "on",
        {
            "friendly_name": "Bed Lamp",
            "supported_color_modes": ["color_temp"],
            "min_color_temp_kelvin": 2200,
            "max_color_temp_kelvin": 4500,
        },
    )
    # Offline physical light MUST remain visible
    hass.states.async_set(
        "light.offline_lamp", STATE_UNAVAILABLE, {"friendly_name": "Offline Lamp"}
    )
    # Light group MUST be excluded (HA Light Group AND Philips Hue Room/Zone)
    hass.states.async_set(
        "light.all_lights",
        "on",
        {"friendly_name": "All Lights", "entity_id": ["light.bed_lamp"]},
    )
    hass.states.async_set(
        "light.living_room_hue_zone",
        "on",
        {"friendly_name": "Living Room Zone", "is_hue_group": True},
    )
    # Segment sub-entity MUST be excluded
    hass.states.async_set("light.strip_segment_1", "on", {"friendly_name": "Strip Seg 1"})
    # Outlet switch included; plain switch excluded unless include_all_switches=True
    hass.states.async_set(
        "switch.tv_plug", "off", {"friendly_name": "TV Plug", "device_class": "outlet"}
    )
    hass.states.async_set("switch.plain_relay", "off", {"friendly_name": "Plain Relay"})
    hass.states.async_set(
        "switch.cfg_sw", "off", {"friendly_name": "Config Switch", "device_class": "outlet"}
    )
    hass.states.async_set(
        "switch.bed_lamp", "off", {"friendly_name": "Wrapped Lamp", "device_class": "outlet"}
    )

    result = async_discover_devices(hass, {"include_all_switches": False, "hidden_entities": []})
    assert result["grouping"] == "floor"
    # Ground Floor (level 0) comes before First Floor (level 1)
    assert [g["name"] for g in result["groups"]] == ["Ground Floor", "First Floor"]

    ids = {d["entity_id"] for d in result["devices"]}
    assert ids == {"light.bed_lamp", "light.offline_lamp", "switch.tv_plug"}

    offline_item = next(d for d in result["devices"] if d["entity_id"] == "light.offline_lamp")
    assert offline_item["available"] is False

    # Enable include_all_switches & hide one entity
    result_all = async_discover_devices(
        hass,
        {"include_all_switches": True, "hidden_entities": ["switch.tv_plug"]},
    )
    ids_all = {d["entity_id"] for d in result_all["devices"]}
    assert "switch.plain_relay" in ids_all
    assert "switch.tv_plug" not in ids_all
    assert "switch.cfg_sw" not in ids_all
    assert "switch.bed_lamp" not in ids_all
    assert [d["entity_id"] for d in result_all["hidden_devices"]] == ["switch.tv_plug"]


def test_discovery_falls_back_to_area_when_no_floors(hass: HomeAssistant) -> None:
    area_reg = ar.async_get(hass)
    ent_reg = er.async_get(hass)
    a_kitchen = area_reg.async_create("Kitchen")

    e1 = ent_reg.async_get_or_create("light", "demo", "k1", suggested_object_id="kitchen")
    ent_reg.async_update_entity(e1.entity_id, area_id=a_kitchen.id)

    hass.states.async_set("light.kitchen", "off", {"friendly_name": "Kitchen"})
    hass.states.async_set("light.porch", "off", {"friendly_name": "Porch"})

    result = async_discover_devices(hass)
    assert result["grouping"] == "area"
    assert [g["name"] for g in result["groups"]] == ["Kitchen", "Unassigned"]


def test_capabilities_kelvin_clamp_and_target_expansion(hass: HomeAssistant) -> None:
    floor_reg = fr.async_get(hass)
    area_reg = ar.async_get(hass)
    label_reg = lr.async_get(hass)
    ent_reg = er.async_get(hass)

    f1 = floor_reg.async_create("Downstairs", level=0)
    a1 = area_reg.async_create("Lounge", floor_id=f1.floor_id)
    lbl = label_reg.async_create("Lamps")

    e1 = ent_reg.async_get_or_create("light", "demo", "l1", suggested_object_id="l1")
    ent_reg.async_update_entity(e1.entity_id, area_id=a1.id, labels={lbl.label_id})

    hass.states.async_set(
        "light.l1",
        "on",
        {
            "supported_color_modes": ["color_temp"],
            "min_color_temp_kelvin": 2700,
            "max_color_temp_kelvin": 4000,
        },
    )
    hass.states.async_set("light.l2", "off", {"supported_color_modes": ["onoff"]})
    hass.states.async_set("light.grp", "on", {"entity_id": ["light.l1", "light.l2"]})

    caps1 = get_entity_capabilities(hass, "light.l1")
    assert caps1.is_dimmable is True
    assert caps1.supports_color_temp is True
    assert clamp_kelvin(2000, caps1) == 2700
    assert clamp_kelvin(6000, caps1) == 4000

    caps2 = get_entity_capabilities(hass, "light.l2")
    assert caps2.is_dimmable is False
    assert caps2.supports_color_temp is False

    # Expand light group, area, floor, label, and 'all'
    assert expand_target_entities(hass, {"entity_id": "light.grp"}, domain_filter="light") == {
        "light.l1",
        "light.l2",
    }
    assert expand_target_entities(hass, {"area_id": a1.id}, domain_filter="light") == {"light.l1"}
    assert expand_target_entities(hass, {"floor_id": f1.floor_id}, domain_filter="light") == {
        "light.l1"
    }
    assert expand_target_entities(hass, {"label_id": lbl.label_id}, domain_filter="light") == {
        "light.l1"
    }
    assert "light.l1" in expand_target_entities(hass, {"entity_id": "all"}, domain_filter="light")


def test_discovery_dynamic_kelvin_range_and_color_transition_caps(hass: HomeAssistant) -> None:
    # LIFX wide range (1500-9000K) + IKEA Tradfri narrow range (2200-4000K)
    hass.states.async_set(
        "light.lifx_bulb",
        "on",
        {
            "friendly_name": "LIFX Bulb",
            "supported_color_modes": ["color_temp", "hs"],
            "supported_features": 32,  # LightEntityFeature.TRANSITION
            "min_color_temp_kelvin": 1500,
            "max_color_temp_kelvin": 9000,
        },
    )
    hass.states.async_set(
        "light.tradfri_bulb",
        "on",
        {
            "friendly_name": "Tradfri Bulb",
            "supported_color_modes": ["color_temp"],
            "supported_features": 0,  # no TRANSITION
            "min_color_temp_kelvin": 2200,
            "max_color_temp_kelvin": 4000,
        },
    )
    # RGBWW strip without explicit color_temp mode
    hass.states.async_set(
        "light.wled_rgbww",
        "on",
        {
            "friendly_name": "WLED RGBWW",
            "supported_color_modes": ["rgbww"],
            "supported_features": 32,
            "min_color_temp_kelvin": 2000,
            "max_color_temp_kelvin": 6500,
        },
    )

    caps_lifx = get_entity_capabilities(hass, "light.lifx_bulb")
    assert caps_lifx.supports_transition is True
    assert caps_lifx.can_apply_kelvin is True

    caps_tradfri = get_entity_capabilities(hass, "light.tradfri_bulb")
    assert caps_tradfri.supports_transition is False
    assert caps_tradfri.can_apply_kelvin is True

    caps_rgbww = get_entity_capabilities(hass, "light.wled_rgbww")
    assert caps_rgbww.supports_color_temp is False
    assert caps_rgbww.supports_color is True
    assert caps_rgbww.can_apply_kelvin is True

    result = async_discover_devices(hass)
    kr = result["kelvin_range"]
    assert kr["detected"] is True
    # Workable intersection across LIFX (1500-9000), Tradfri (2200-4000), RGBWW (2000-6500) -> 2200-4000
    assert kr["workable_min"] == 2200
    assert kr["workable_max"] == 4000
    # Full hardware span -> 1500-9000
    assert kr["full_min"] == 1500
    assert kr["full_max"] == 9000
    assert kr["has_disjoint_ranges"] is False


def test_dynamic_floor_and_area_targeting_resolution_exclusions_and_conflicts(
    hass: HomeAssistant,
) -> None:
    floor_reg = fr.async_get(hass)
    area_reg = ar.async_get(hass)
    ent_reg = er.async_get(hass)

    ground = floor_reg.async_create("Downstairs", level=0)
    upstairs = floor_reg.async_create("Upstairs", level=1)
    lounge = area_reg.async_create("Lounge", floor_id=ground.floor_id)
    kitchen = area_reg.async_create("Kitchen", floor_id=ground.floor_id)
    bedroom = area_reg.async_create("Bedroom", floor_id=upstairs.floor_id)

    for oid, area in (
        ("lounge_lamp", lounge),
        ("kitchen_lamp", kitchen),
        ("kitchen_hidden", kitchen),
        ("bedroom_lamp", bedroom),
    ):
        e = ent_reg.async_get_or_create("light", "test", oid, suggested_object_id=oid)
        ent_reg.async_update_entity(e.entity_id, area_id=area.id)
        hass.states.async_set(
            e.entity_id,
            "off",
            {
                "friendly_name": oid.replace("_", " ").title(),
                "supported_color_modes": ["brightness"],
            },
        )

    settings = {"hidden_entities": ["light.kitchen_hidden"]}

    # 1. Floor targeting resolves Downstairs minus hidden & excluded, plus explicit Bedroom lamp
    sched_floor = normalize_schedule(
        {
            "id": "down",
            "name": "Downstairs",
            "days": ["mon"],
            "time": "18:00",
            "floors": [ground.floor_id],
            "exclude_entities": ["light.kitchen_lamp"],
            "entities": ["light.bedroom_lamp"],
        }
    )
    resolved = resolve_schedule_entities(hass, sched_floor, settings)
    assert set(resolved) == {"light.lounge_lamp", "light.bedroom_lamp"}
    assert "light.kitchen_lamp" not in resolved
    assert "light.kitchen_hidden" not in resolved

    # 2. Newly added bulb in Lounge auto-joins without editing the schedule!
    new_ent = ent_reg.async_get_or_create(
        "light", "test", "lounge_new", suggested_object_id="lounge_new"
    )
    ent_reg.async_update_entity(new_ent.entity_id, area_id=lounge.id)
    hass.states.async_set(
        new_ent.entity_id,
        "off",
        {"friendly_name": "Lounge New", "supported_color_modes": ["brightness"]},
    )
    assert "light.lounge_new" in resolve_schedule_entities(hass, sched_floor, settings)

    # 3. Conflict detection resolves dynamic floors/areas and honors exclude_entities
    sched_lounge = normalize_schedule(
        {
            "id": "lounge_only",
            "name": "Lounge Only",
            "days": ["mon"],
            "time": "18:00",
            "areas": [lounge.id],
        }
    )
    sched_kitchen_only = normalize_schedule(
        {
            "id": "kitchen_only",
            "name": "Kitchen Only",
            "days": ["mon"],
            "time": "18:00",
            "entities": ["light.kitchen_lamp"],
        }
    )
    conflicts = detect_conflicts(
        hass, [sched_floor, sched_lounge, sched_kitchen_only], settings=settings
    )
    # Downstairs conflicts with Lounge Only (lounge_lamp & lounge_new), NOT Kitchen Only (excluded!)
    assert len(conflicts) == 1
    assert set(conflicts[0]["shared_entities"]) == {"light.lounge_lamp", "light.lounge_new"}


async def test_discovery_excludes_own_schedule_studio_switches(hass: HomeAssistant) -> None:
    """Regression (#3): Schedule Studio switches never appear even when include_all_switches=True."""
    from homeassistant.helpers import entity_registry as er

    from custom_components.schedule_studio.const import DOMAIN
    from custom_components.schedule_studio.discovery import async_discover_devices

    ent_reg = er.async_get(hass)
    own_away = ent_reg.async_get_or_create(
        "switch", DOMAIN, f"{DOMAIN}_away_mode", suggested_object_id="schedule_studio_away_mode"
    )
    own_sched = ent_reg.async_get_or_create(
        "switch", DOMAIN, f"{DOMAIN}_schedule_s1", suggested_object_id="schedule_studio_evening"
    )
    real_sw = ent_reg.async_get_or_create(
        "switch", "tuya", "fan_switch", suggested_object_id="hall_fan"
    )
    hass.states.async_set(own_away.entity_id, "off", {"friendly_name": "Away Mode"})
    hass.states.async_set(own_sched.entity_id, "on", {"friendly_name": "Evening"})
    hass.states.async_set(real_sw.entity_id, "off", {"friendly_name": "Hall Fan"})

    res = async_discover_devices(hass, {"include_all_switches": True})
    found_ids = {d["entity_id"] for d in res["devices"]}
    assert real_sw.entity_id in found_ids
    assert own_away.entity_id not in found_ids
    assert own_sched.entity_id not in found_ids
