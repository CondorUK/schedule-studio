"""Multi-home device discovery, capability inspection, and target expansion."""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from typing import Any

from homeassistant.components import light
from homeassistant.const import (
    ATTR_DEVICE_CLASS,
    ATTR_ENTITY_ID,
    ENTITY_MATCH_ALL,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
    EntityCategory,
)
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers import (
    area_registry as ar,
)
from homeassistant.helpers import (
    device_registry as dr,
)
from homeassistant.helpers import (
    entity_registry as er,
)
from homeassistant.helpers import (
    floor_registry as fr,
)
from homeassistant.helpers import (
    target as target_helper,
)

from .const import DEFAULT_MAX_KELVIN, DEFAULT_MIN_KELVIN, DOMAIN

_EXCLUDED_CATEGORIES = {EntityCategory.CONFIG, EntityCategory.DIAGNOSTIC}


@dataclass(frozen=True, slots=True)
class EntityCapabilities:
    """Hardware capability summary for a light or switch entity."""

    entity_id: str
    domain: str
    is_dimmable: bool
    supports_color_temp: bool
    supports_color: bool
    min_color_temp_kelvin: int
    max_color_temp_kelvin: int
    available: bool
    supports_white: bool = False
    supports_transition: bool = False
    has_kelvin_bounds: bool = False

    @property
    def can_apply_kelvin(self) -> bool:
        """Return True if HA can apply color_temp_kelvin (native CT, RGBWW, or color emulation)."""
        return self.supports_color_temp or self.supports_color


def get_entity_capabilities(
    hass: HomeAssistant,
    entity_id: str,
    *,
    state: State | None = None,
    ent_entry: er.RegistryEntry | None = None,
) -> EntityCapabilities:
    """Inspect a light.* or switch.* entity's dimming, color temp, and availability."""
    domain = entity_id.split(".", 1)[0] if "." in entity_id else ""
    st = state if state is not None else hass.states.get(entity_id)
    available = st is not None and st.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)

    if domain != "light":
        return EntityCapabilities(
            entity_id=entity_id,
            domain=domain,
            is_dimmable=False,
            supports_color_temp=False,
            supports_color=False,
            min_color_temp_kelvin=DEFAULT_MIN_KELVIN,
            max_color_temp_kelvin=DEFAULT_MAX_KELVIN,
            available=available,
            supports_white=False,
            supports_transition=False,
            has_kelvin_bounds=False,
        )

    attrs = st.attributes if st is not None else {}
    raw_modes = attrs.get("supported_color_modes")
    min_k = attrs.get("min_color_temp_kelvin")
    max_k = attrs.get("max_color_temp_kelvin")
    raw_features = attrs.get("supported_features")

    if not raw_modes or min_k is None or max_k is None or raw_features is None:
        entry = ent_entry if ent_entry is not None else er.async_get(hass).async_get(entity_id)
        reg_caps = entry.capabilities if entry is not None and entry.capabilities else {}
        if not raw_modes:
            raw_modes = reg_caps.get("supported_color_modes")
        if min_k is None:
            min_k = reg_caps.get("min_color_temp_kelvin")
        if max_k is None:
            max_k = reg_caps.get("max_color_temp_kelvin")
        if raw_features is None and entry is not None and entry.supported_features:
            raw_features = entry.supported_features

    modes = {str(m) for m in raw_modes} if raw_modes else set()
    low = int(min_k) if isinstance(min_k, int | float) and min_k > 0 else DEFAULT_MIN_KELVIN
    high = int(max_k) if isinstance(max_k, int | float) and max_k > 0 else DEFAULT_MAX_KELVIN
    if low > high:
        low, high = high, low

    is_dimmable = light.brightness_supported(modes) if modes else False
    supports_ct = str(light.ColorMode.COLOR_TEMP) in modes
    supports_color = light.color_supported(modes) if modes else False
    supports_white = str(light.ColorMode.WHITE) in modes
    has_kelvin_bounds = supports_ct or str(light.ColorMode.RGBWW) in modes
    if isinstance(raw_features, int):
        supports_transition = bool(raw_features & int(light.LightEntityFeature.TRANSITION))
    else:
        supports_transition = is_dimmable

    return EntityCapabilities(
        entity_id=entity_id,
        domain=domain,
        is_dimmable=is_dimmable,
        supports_color_temp=supports_ct,
        supports_color=supports_color,
        min_color_temp_kelvin=low,
        max_color_temp_kelvin=high,
        available=available,
        supports_white=supports_white,
        supports_transition=supports_transition,
        has_kelvin_bounds=has_kelvin_bounds,
    )


def is_entity_dimmable(hass: HomeAssistant, entity_id: str) -> bool:
    """Return True if entity_id is a dimmable light."""
    return get_entity_capabilities(hass, entity_id).is_dimmable


def clamp_kelvin(kelvin: int, caps: EntityCapabilities) -> int:
    """Clamp requested Kelvin to the bulb's supported [min_color_temp_kelvin, max_color_temp_kelvin]."""
    return max(caps.min_color_temp_kelvin, min(caps.max_color_temp_kelvin, int(kelvin)))


def _is_light_group(attrs: Mapping[str, Any]) -> bool:
    if attrs.get("is_hue_group") is True:
        return True
    members = attrs.get(ATTR_ENTITY_ID)
    return isinstance(members, list | tuple | set) and len(members) > 0


def _resolve_area_id(
    ent_entry: er.RegistryEntry | None,
    dev_reg: dr.DeviceRegistry,
) -> str | None:
    if ent_entry is None:
        return None
    if ent_entry.area_id:
        return ent_entry.area_id
    if ent_entry.device_id and (dev_entry := dev_reg.async_get(ent_entry.device_id)) is not None:
        return dev_entry.area_id
    return None


def _build_device_entry(
    hass: HomeAssistant,
    state: State,
    ent_entry: er.RegistryEntry | None,
    *,
    dev_reg: dr.DeviceRegistry,
    area_reg: ar.AreaRegistry,
    floor_reg: fr.FloorRegistry,
    hidden_set: set[str],
) -> dict[str, Any]:
    eid = state.entity_id
    caps = get_entity_capabilities(hass, eid, state=state, ent_entry=ent_entry)
    area_id = _resolve_area_id(ent_entry, dev_reg)
    area_entry = area_reg.async_get_area(area_id) if area_id else None
    floor_id = area_entry.floor_id if area_entry else None
    floor_entry = floor_reg.async_get_floor(floor_id) if floor_id else None

    return {
        "entity_id": eid,
        "name": state.name,
        "domain": state.domain,
        "state": state.state,
        "available": caps.available,
        "area_id": area_id,
        "area_name": area_entry.name if area_entry else None,
        "floor_id": floor_id,
        "floor_name": floor_entry.name if floor_entry else None,
        "floor_level": floor_entry.level if floor_entry else None,
        "is_dimmable": caps.is_dimmable,
        "supports_color_temp": caps.supports_color_temp,
        "supports_color": caps.supports_color,
        "supports_white": caps.supports_white,
        "supports_transition": caps.supports_transition,
        "can_apply_kelvin": caps.can_apply_kelvin,
        "has_kelvin_bounds": caps.has_kelvin_bounds,
        "min_color_temp_kelvin": caps.min_color_temp_kelvin,
        "max_color_temp_kelvin": caps.max_color_temp_kelvin,
        "hidden": eid in hidden_set,
    }


def async_discover_devices(
    hass: HomeAssistant,
    settings: Mapping[str, Any] | None = None,
) -> dict[str, Any]:
    """Discover physical lights & smart plugs grouped by Floor -> Area -> Unassigned."""
    cfg = settings or {}
    include_all_switches = bool(cfg.get("include_all_switches", False))
    hidden_set = set(cfg.get("hidden_entities") or [])

    ent_reg = er.async_get(hass)
    dev_reg = dr.async_get(hass)
    area_reg = ar.async_get(hass)
    floor_reg = fr.async_get(hass)

    light_states = hass.states.async_all("light")
    switch_states = hass.states.async_all("switch")
    switch_as_x_light_oids: set[str] = set()

    discovered: list[dict[str, Any]] = []

    for state in light_states:
        eid = state.entity_id
        if "_segment_" in eid or _is_light_group(state.attributes):
            continue
        ent_entry = ent_reg.async_get(eid)
        if ent_entry is not None:
            if ent_entry.platform == "switch_as_x":
                switch_as_x_light_oids.add(state.object_id)
            if (
                ent_entry.disabled_by is not None
                or ent_entry.entity_category in _EXCLUDED_CATEGORIES
            ):
                continue

        discovered.append(
            _build_device_entry(
                hass,
                state,
                ent_entry,
                dev_reg=dev_reg,
                area_reg=area_reg,
                floor_reg=floor_reg,
                hidden_set=hidden_set,
            )
        )

    for state in switch_states:
        eid = state.entity_id
        ent_entry = ent_reg.async_get(eid)
        if ent_entry is not None and (
            ent_entry.platform == DOMAIN
            or ent_entry.disabled_by is not None
            or ent_entry.hidden_by is not None
            or ent_entry.entity_category in _EXCLUDED_CATEGORIES
        ):
            continue

        # Exclude switches wrapped into a light.* via HA's switch_as_x helper
        if state.object_id in switch_as_x_light_oids:
            continue

        device_class = state.attributes.get(ATTR_DEVICE_CLASS) or (
            ent_entry.device_class or ent_entry.original_device_class
            if ent_entry is not None
            else None
        )
        if not include_all_switches and device_class != "outlet":
            continue

        discovered.append(
            _build_device_entry(
                hass,
                state,
                ent_entry,
                dev_reg=dev_reg,
                area_reg=area_reg,
                floor_reg=floor_reg,
                hidden_set=hidden_set,
            )
        )

    discovered.sort(key=lambda d: (str(d["name"]).lower(), d["entity_id"]))
    visible = [d for d in discovered if not d["hidden"]]
    hidden_devices = [d for d in discovered if d["hidden"]]

    has_floors = any(d["floor_id"] is not None for d in visible)
    groups = _group_by_floor(visible) if has_floors else _group_by_area(visible)

    return {
        "grouping": "floor" if has_floors else "area",
        "groups": groups,
        "devices": visible,
        "hidden_devices": hidden_devices,
        "kelvin_range": _compute_kelvin_range(visible),
    }


def _compute_kelvin_range(devices: Sequence[Mapping[str, Any]]) -> dict[str, Any]:
    """Compute workable (intersection) and full (union) Kelvin ranges across installed lights."""
    kelvin_devs = [d for d in devices if d.get("has_kelvin_bounds")]
    if not kelvin_devs:
        return {
            "detected": False,
            "workable_min": DEFAULT_MIN_KELVIN,
            "workable_max": DEFAULT_MAX_KELVIN,
            "full_min": DEFAULT_MIN_KELVIN,
            "full_max": DEFAULT_MAX_KELVIN,
            "has_disjoint_ranges": False,
            "light_count": 0,
        }

    mins = [int(d["min_color_temp_kelvin"]) for d in kelvin_devs]
    maxs = [int(d["max_color_temp_kelvin"]) for d in kelvin_devs]
    full_min = min(mins)
    full_max = max(maxs)
    overlap_min = max(mins)
    overlap_max = min(maxs)
    disjoint = overlap_min > overlap_max

    return {
        "detected": True,
        "workable_min": full_min if disjoint else overlap_min,
        "workable_max": full_max if disjoint else overlap_max,
        "full_min": full_min,
        "full_max": full_max,
        "has_disjoint_ranges": disjoint,
        "light_count": len(kelvin_devs),
    }


def _group_by_floor(devices: list[dict[str, Any]]) -> list[dict[str, Any]]:
    floors: dict[str, dict[str, Any]] = {}
    unassigned_areas: dict[str, list[dict[str, Any]]] = {}
    unassigned_loose: list[dict[str, Any]] = []

    for dev in devices:
        fid = dev["floor_id"]
        aid = dev["area_id"]
        if fid:
            floor_bucket = floors.setdefault(
                fid,
                {
                    "id": fid,
                    "name": dev["floor_name"] or fid,
                    "level": dev["floor_level"],
                    "areas": {},
                },
            )
            floor_bucket["areas"].setdefault(
                aid or "__unassigned__",
                {"id": aid, "name": dev["area_name"] or "Unassigned", "devices": []},
            )["devices"].append(dev)
        elif aid:
            unassigned_areas.setdefault(aid, []).append(dev)
        else:
            unassigned_loose.append(dev)

    sorted_floors = sorted(
        floors.values(),
        key=lambda f: (
            f["level"] is None,
            f["level"] if f["level"] is not None else 0,
            f["name"].lower(),
        ),
    )
    result: list[dict[str, Any]] = [
        {
            "id": f["id"],
            "name": f["name"],
            "level": f["level"],
            "areas": sorted(f["areas"].values(), key=lambda a: a["name"].lower()),
        }
        for f in sorted_floors
    ]

    extra_areas: list[dict[str, Any]] = [
        {"id": aid, "name": devs[0]["area_name"] or aid, "devices": devs}
        for aid, devs in sorted(
            unassigned_areas.items(), key=lambda kv: (kv[1][0]["area_name"] or "").lower()
        )
    ]
    if unassigned_loose:
        extra_areas.append({"id": None, "name": "Unassigned", "devices": unassigned_loose})
    if extra_areas:
        result.append({"id": None, "name": "Unassigned", "level": None, "areas": extra_areas})

    return result


def _group_by_area(devices: list[dict[str, Any]]) -> list[dict[str, Any]]:
    areas: dict[str, dict[str, Any]] = {}
    unassigned: list[dict[str, Any]] = []

    for dev in devices:
        aid = dev["area_id"]
        if aid:
            areas.setdefault(aid, {"id": aid, "name": dev["area_name"] or aid, "devices": []})[
                "devices"
            ].append(dev)
        else:
            unassigned.append(dev)

    result = sorted(areas.values(), key=lambda a: a["name"].lower())
    if unassigned:
        result.append({"id": None, "name": "Unassigned", "devices": unassigned})
    return result


def expand_target_entities(
    hass: HomeAssistant,
    service_data: Mapping[str, Any],
    *,
    domain_filter: str | None = None,
) -> set[str]:
    """Expand entity_id, device_id, area_id, floor_id, label_id, and light/entity groups."""
    raw_eid = service_data.get(ATTR_ENTITY_ID)
    if raw_eid == ENTITY_MATCH_ALL or (
        isinstance(raw_eid, list | tuple | set) and ENTITY_MATCH_ALL in raw_eid
    ):
        states = hass.states.async_all(domain_filter) if domain_filter else hass.states.async_all()
        return {s.entity_id for s in states}

    selection = target_helper.TargetSelection(dict(service_data))
    if not selection.has_any_target:
        return set()

    selected = target_helper.async_extract_referenced_entity_ids(hass, selection, expand_group=True)
    queue = list(selected.referenced | selected.indirectly_referenced)

    # Also expand light groups / Hue zones that carry member entity_ids in state.attributes
    expanded: set[str] = set()
    visited: set[str] = set()
    while queue:
        eid = queue.pop()
        if not isinstance(eid, str) or eid in visited:
            continue
        visited.add(eid)
        state = hass.states.get(eid)
        if state is not None and _is_light_group(state.attributes):
            for member in state.attributes[ATTR_ENTITY_ID]:
                if isinstance(member, str) and member not in visited:
                    queue.append(member)
        else:
            expanded.add(eid)

    if domain_filter is not None:
        prefix = f"{domain_filter}."
        return {eid for eid in expanded if eid.startswith(prefix)}
    return expanded


def resolve_schedule_entities(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    settings: Mapping[str, Any] | None = None,
    *,
    discovered_devices: Sequence[Mapping[str, Any]] | None = None,
) -> list[str]:
    """Resolve a schedule's effective entity IDs from explicit entities, dynamic floors/areas, and exclusions."""
    excluded = {str(e) for e in (schedule.get("exclude_entities") or []) if isinstance(e, str)}
    explicit = [
        eid
        for eid in (schedule.get("entities") or [])
        if isinstance(eid, str) and eid and eid not in excluded
    ]
    target_floors = {str(f) for f in (schedule.get("floors") or []) if isinstance(f, str) and f}
    target_areas = {str(a) for a in (schedule.get("areas") or []) if isinstance(a, str) and a}

    if not target_floors and not target_areas:
        # Preserve deduplicated order without registry discovery overhead
        return list(dict.fromkeys(explicit))

    devices = (
        discovered_devices
        if discovered_devices is not None
        else async_discover_devices(hass, settings)["devices"]
    )
    resolved: list[str] = list(dict.fromkeys(explicit))
    seen = set(resolved)
    for dev in devices:
        eid = dev.get("entity_id")
        if not isinstance(eid, str) or not eid or eid in excluded or eid in seen:
            continue
        if dev.get("floor_id") in target_floors or dev.get("area_id") in target_areas:
            seen.add(eid)
            resolved.append(eid)
    return resolved
