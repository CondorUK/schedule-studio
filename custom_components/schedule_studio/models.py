"""Data schema normalization, validation, and time helpers for Schedule Studio."""

from __future__ import annotations

import copy
import time
import uuid
from collections.abc import Mapping, Sequence
from datetime import date
from typing import Any

from .const import (
    ACTION_ON,
    AWAY_START_SUNSET,
    AWAY_STAY_NORMAL,
    DEFAULT_BRIGHTNESS,
    DEFAULT_COLOR_TEMP,
    DEFAULT_FADE_DURATION,
    DEFAULT_MAX_KELVIN,
    DEFAULT_MIN_KELVIN,
    FADE_FAST,
    FADE_SLOW,
    MAX_FADE_DURATION,
    MAX_KELVIN_BOUND,
    MAX_RUN_LOG_ENTRIES,
    MAX_SUN_OFFSET,
    MIN_FADE_DURATION,
    MIN_KELVIN_BOUND,
    MIN_SUN_OFFSET,
    SKIP_MODE_CYCLE,
    SKIP_MODE_NONE,
    SKIP_MODE_OFF_ONLY,
    TRIGGER_TIME,
    VALID_ACTIONS,
    VALID_AWAY_START_TYPES,
    VALID_AWAY_STAY_PRESETS,
    VALID_AWAY_WINDOWS,
    VALID_FADE_TYPES,
    VALID_SKIP_MODES,
    VALID_TRIGGER_TYPES,
    WEEKDAYS,
)

RESERVED_SCHEDULE_KEYS: tuple[str, ...] = (
    "color_mode",
    "rgb_color",
    "scene_entity_id",
    "conditions",
)
RESERVED_SETTINGS_KEYS: tuple[str, ...] = ("global_times",)
DELETED_METADATA_KEYS: tuple[str, ...] = ("deleted_at", "deleted_reason")

DEFAULT_BUCKETS: dict[str, str] = {
    "morning": "05:00",
    "afternoon": "12:00",
    "evening": "16:00",
    "night": "21:00",
}

DEFAULT_PRESETS: dict[str, int] = {
    "cosy": 2500,
    "warm": 3000,
    "neutral": 4000,
    "daylight": 5000,
}


def parse_hhmm(value: Any) -> int | None:
    """Parse 'HH:MM' into minutes since midnight (0..1439), or None if invalid."""
    if not isinstance(value, str):
        return None
    parts = value.strip().split(":")
    if len(parts) != 2:
        return None
    try:
        hour = int(parts[0])
        minute = int(parts[1])
    except ValueError:
        return None
    if not (0 <= hour <= 23 and 0 <= minute <= 59):
        return None
    return hour * 60 + minute


def format_hhmm(minutes: int) -> str:
    """Format minutes since midnight (clamped to 0..1439) as 'HH:MM'."""
    clamped = max(0, min(1439, int(minutes)))
    return f"{clamped // 60:02d}:{clamped % 60:02d}"


def parse_iso_date(value: Any) -> date | None:
    """Parse an ISO YYYY-MM-DD string into a date, or None if invalid."""
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        return date.fromisoformat(value.strip())
    except ValueError:
        return None


def _clamp_int(value: Any, low: int, high: int, default: int) -> int:
    try:
        num = int(round(float(value)))
    except (TypeError, ValueError):
        return default
    return max(low, min(high, num))


def _clamp_duration(value: Any, low: float, high: float, default: float) -> int | float:
    try:
        num = float(value)
    except (TypeError, ValueError):
        num = float(default)
    clamped = round(max(low, min(high, num)), 2)
    return int(clamped) if clamped.is_integer() else clamped


def _enum(value: Any, valid: Sequence[str], default: str) -> str:
    val = str(value or default).strip().lower()
    return val if val in valid else default


def _opt_hhmm(value: Any) -> str:
    parsed = parse_hhmm(value)
    return format_hhmm(parsed) if parsed is not None else ""


def _dedupe_str_list(raw: Any) -> list[str]:
    if not isinstance(raw, list | tuple | set):
        return []
    seen: set[str] = set()
    result: list[str] = []
    for item in raw:
        if isinstance(item, str) and (val := item.strip()) and val not in seen:
            seen.add(val)
            result.append(val)
    return result


def _normalize_days(raw: Any) -> list[str]:
    if not isinstance(raw, list | tuple | set):
        return list(WEEKDAYS)
    lowered = {str(d).strip().lower() for d in raw}
    return [day for day in WEEKDAYS if day in lowered]


def default_away_mode() -> dict[str, Any]:
    """Return default Away Mode configuration."""
    return {
        "enabled": False,
        "randomize_enabled": True,
        "randomize_window_min": 30,
        "excluded_schedule_ids": [],
        "activity_enabled": False,
        "activity_start_type": AWAY_START_SUNSET,
        "activity_start_time": "19:00",
        "activity_end_time": "23:00",
        "activity_stay_preset": AWAY_STAY_NORMAL,
        "activity_entities": [],
        "seed": uuid.uuid4().hex[:8],
    }


def normalize_away_mode(raw: Any) -> dict[str, Any]:
    """Normalize Away Mode settings dict cleanly."""
    result = default_away_mode()
    if not isinstance(raw, Mapping):
        return result
    result["enabled"] = bool(raw.get("enabled", False))
    result["randomize_enabled"] = bool(raw.get("randomize_enabled", True))
    raw_win = _clamp_int(raw.get("randomize_window_min"), 15, 60, 30)
    # Snap to nearest valid preset window (15, 30, 45, 60)
    result["randomize_window_min"] = min(VALID_AWAY_WINDOWS, key=lambda w: abs(w - raw_win))
    result["excluded_schedule_ids"] = _dedupe_str_list(raw.get("excluded_schedule_ids", []))
    result["activity_enabled"] = bool(raw.get("activity_enabled", False))
    result["activity_start_type"] = _enum(
        raw.get("activity_start_type"), VALID_AWAY_START_TYPES, AWAY_START_SUNSET
    )
    result["activity_start_time"] = _opt_hhmm(raw.get("activity_start_time")) or "19:00"
    result["activity_end_time"] = _opt_hhmm(raw.get("activity_end_time")) or "23:00"
    result["activity_stay_preset"] = _enum(
        raw.get("activity_stay_preset"), VALID_AWAY_STAY_PRESETS, AWAY_STAY_NORMAL
    )
    result["activity_entities"] = _dedupe_str_list(raw.get("activity_entities", []))
    seed = str(raw.get("seed") or "").strip()
    if seed:
        result["seed"] = seed[:16]
    return result


def default_settings() -> dict[str, Any]:
    """Return a fresh copy of v1.0 global settings defaults."""
    return {
        "buckets": dict(DEFAULT_BUCKETS),
        "presets": dict(DEFAULT_PRESETS),
        "default_transition": 1,
        "enable_sun_triggers": True,
        "include_all_switches": False,
        "hidden_entities": [],
        "fade_rescue_enabled": True,
        "fade_step_seconds": 6,
        "fade_override_tolerance_pct": 15,
        "rescue_off_dwell_seconds": 5,
        "kelvin_range_override": False,
        "kelvin_min": None,
        "kelvin_max": None,
        "away_mode": default_away_mode(),
    }


def normalize_settings(raw: Mapping[str, Any] | None) -> dict[str, Any]:
    """Normalize settings dict against v1.0 defaults while preserving reserved v1.1+ keys."""
    result = default_settings()
    if not isinstance(raw, Mapping):
        return result

    raw_buckets = raw.get("buckets")
    if isinstance(raw_buckets, Mapping):
        for key, default_val in DEFAULT_BUCKETS.items():
            result["buckets"][key] = _opt_hhmm(raw_buckets.get(key)) or default_val

    raw_presets = raw.get("presets")
    if isinstance(raw_presets, Mapping):
        for key, default_val in DEFAULT_PRESETS.items():
            if key in raw_presets:
                result["presets"][key] = _clamp_int(
                    raw_presets[key], MIN_KELVIN_BOUND, MAX_KELVIN_BOUND, default_val
                )

    result["default_transition"] = _clamp_int(raw.get("default_transition"), 0, 2, 1)
    result["enable_sun_triggers"] = bool(raw.get("enable_sun_triggers", True))
    result["include_all_switches"] = bool(raw.get("include_all_switches", False))
    result["hidden_entities"] = _dedupe_str_list(raw.get("hidden_entities", []))
    result["fade_rescue_enabled"] = bool(raw.get("fade_rescue_enabled", True))
    result["fade_step_seconds"] = _clamp_int(raw.get("fade_step_seconds"), 1, 60, 6)
    result["fade_override_tolerance_pct"] = _clamp_int(
        raw.get("fade_override_tolerance_pct"), 1, 100, 15
    )
    result["rescue_off_dwell_seconds"] = _clamp_int(raw.get("rescue_off_dwell_seconds"), 0, 60, 5)
    override = bool(raw.get("kelvin_range_override", False))
    result["kelvin_range_override"] = override
    raw_kmin = raw.get("kelvin_min")
    raw_kmax = raw.get("kelvin_max")
    if override or (raw_kmin is not None and raw_kmax is not None):
        kmin = _clamp_int(raw_kmin, MIN_KELVIN_BOUND, MAX_KELVIN_BOUND - 100, DEFAULT_MIN_KELVIN)
        kmax = _clamp_int(raw_kmax, MIN_KELVIN_BOUND + 100, MAX_KELVIN_BOUND, DEFAULT_MAX_KELVIN)
        if kmin > kmax:
            kmin, kmax = kmax, kmin
        if kmin == kmax:
            kmax = min(MAX_KELVIN_BOUND, kmin + 100)
        result["kelvin_min"] = kmin
        result["kelvin_max"] = kmax
    result["away_mode"] = normalize_away_mode(raw.get("away_mode"))

    for key in RESERVED_SETTINGS_KEYS:
        if key in raw:
            result[key] = copy.deepcopy(raw[key])

    return result


def generate_schedule_id() -> str:
    """Generate a unique schedule identifier."""
    return f"sched_{int(time.time() * 1000)}_{uuid.uuid4().hex[:4]}"


def normalize_next_override(
    raw: Any,
    *,
    enabled: bool,
    is_one_off: bool,
    has_off_time: bool,
    action: str,
) -> dict[str, str] | None:
    """Validate and normalize an optional one-time next-run time override."""
    if not enabled or is_one_off or not isinstance(raw, Mapping):
        return None
    for_date = parse_iso_date(raw.get("for_date"))
    mode = str(raw.get("mode") or "").strip().lower()
    if for_date is None or mode not in (SKIP_MODE_CYCLE, SKIP_MODE_OFF_ONLY):
        return None

    paired = has_off_time and action == ACTION_ON
    if mode == SKIP_MODE_OFF_ONLY:
        if not paired:
            return None
        off_date = parse_iso_date(raw.get("off_date"))
        off_time = _opt_hhmm(raw.get("off_time"))
        if off_date is None or not off_time:
            return None
        return {
            "for_date": for_date.isoformat(),
            "mode": SKIP_MODE_OFF_ONLY,
            "start_date": "",
            "start_time": "",
            "off_date": off_date.isoformat(),
            "off_time": off_time,
        }

    start_date = parse_iso_date(raw.get("start_date"))
    start_time = _opt_hhmm(raw.get("start_time"))
    if start_date is None or not start_time:
        return None

    off_date_str = ""
    off_time_str = ""
    if paired:
        off_date = parse_iso_date(raw.get("off_date"))
        off_time_str = _opt_hhmm(raw.get("off_time"))
        if off_date is None or not off_time_str:
            return None
        off_date_str = off_date.isoformat()

    return {
        "for_date": for_date.isoformat(),
        "mode": SKIP_MODE_CYCLE,
        "start_date": start_date.isoformat(),
        "start_time": start_time,
        "off_date": off_date_str,
        "off_time": off_time_str,
    }


def normalize_schedule(raw: Mapping[str, Any]) -> dict[str, Any]:
    """Normalize a schedule dict to the v1.0 schema, preserving reserved v1.1+ keys."""
    sched_id = str(raw.get("id") or "").strip() or generate_schedule_id()
    trigger_type = _enum(raw.get("trigger_type"), VALID_TRIGGER_TYPES, TRIGGER_TIME)
    off_trigger_type = _enum(raw.get("off_trigger_type"), VALID_TRIGGER_TYPES, TRIGGER_TIME)
    action = _enum(raw.get("action"), VALID_ACTIONS, ACTION_ON)
    fade_type = _enum(raw.get("fade_type"), VALID_FADE_TYPES, FADE_FAST)
    skip_mode = _enum(raw.get("skip_mode"), VALID_SKIP_MODES, SKIP_MODE_NONE)

    skip_date_parsed = parse_iso_date(raw.get("skip_date"))
    skip_date = skip_date_parsed.isoformat() if skip_date_parsed and skip_mode else ""
    if not skip_date:
        skip_mode = SKIP_MODE_NONE

    is_one_off = bool(raw.get("is_one_off", False))
    one_off_parsed = parse_iso_date(raw.get("one_off_date"))
    one_off_date = one_off_parsed.isoformat() if is_one_off and one_off_parsed else ""

    enabled = bool(raw.get("enabled", True))
    if not enabled or is_one_off:
        skip_date = ""
        skip_mode = SKIP_MODE_NONE

    has_off_time = bool(raw.get("has_off_time", False)) and action == ACTION_ON
    next_override = normalize_next_override(
        raw.get("next_override"),
        enabled=enabled,
        is_one_off=is_one_off,
        has_off_time=has_off_time,
        action=action,
    )
    if next_override is not None:
        skip_date = ""
        skip_mode = SKIP_MODE_NONE

    fade_duration = (
        _clamp_duration(
            raw.get("fade_duration"), MIN_FADE_DURATION, MAX_FADE_DURATION, DEFAULT_FADE_DURATION
        )
        if fade_type == FADE_SLOW
        else _clamp_duration(raw.get("fade_duration"), 0, MAX_FADE_DURATION, 0)
    )

    normalized: dict[str, Any] = {
        "id": sched_id,
        "name": str(raw.get("name") or "").strip() or "Untitled Schedule",
        "enabled": enabled,
        "is_one_off": is_one_off,
        "one_off_date": one_off_date,
        "skip_date": skip_date,
        "skip_mode": skip_mode,
        "next_override": next_override,
        "trigger_type": trigger_type,
        "time": _opt_hhmm(raw.get("time")) or "18:00",
        "sun_offset": _clamp_int(raw.get("sun_offset"), MIN_SUN_OFFSET, MAX_SUN_OFFSET, 0),
        "has_earliest": bool(raw.get("has_earliest", False)),
        "earliest_time": _opt_hhmm(raw.get("earliest_time")),
        "has_latest": bool(raw.get("has_latest", False)),
        "latest_time": _opt_hhmm(raw.get("latest_time")),
        "has_off_time": has_off_time,
        "off_trigger_type": off_trigger_type,
        "off_time": _opt_hhmm(raw.get("off_time")),
        "off_sun_offset": _clamp_int(raw.get("off_sun_offset"), MIN_SUN_OFFSET, MAX_SUN_OFFSET, 0),
        "off_has_earliest": bool(raw.get("off_has_earliest", False)),
        "off_earliest_time": _opt_hhmm(raw.get("off_earliest_time")),
        "off_has_latest": bool(raw.get("off_has_latest", False)),
        "off_latest_time": _opt_hhmm(raw.get("off_latest_time")),
        "days": _normalize_days(raw.get("days")),
        "action": action,
        "fade_type": fade_type,
        "fade_duration": fade_duration,
        "brightness": _clamp_int(raw.get("brightness"), 1, 100, DEFAULT_BRIGHTNESS),
        "color_preset": str(raw.get("color_preset") or "warm").strip().lower(),
        "color_temp": _clamp_int(
            raw.get("color_temp"), MIN_KELVIN_BOUND, MAX_KELVIN_BOUND, DEFAULT_COLOR_TEMP
        ),
        "include_already_on": bool(raw.get("include_already_on", True)),
        "entities": _dedupe_str_list(raw.get("entities", [])),
        "floors": _dedupe_str_list(raw.get("floors", [])),
        "areas": _dedupe_str_list(raw.get("areas", [])),
        "exclude_entities": _dedupe_str_list(raw.get("exclude_entities", [])),
    }

    for key in (*RESERVED_SCHEDULE_KEYS, *DELETED_METADATA_KEYS):
        if key in raw:
            normalized[key] = copy.deepcopy(raw[key])

    return normalized


def default_store_data() -> dict[str, Any]:
    """Return an empty v1.0 store payload."""
    return {
        "schedules": [],
        "deleted_schedules": [],
        "settings": default_settings(),
        "rescue_lamps": {},
        "away_sim": {"window_key": "", "lamps": {}, "next_start_at": ""},
        "run_log": [],
    }


def normalize_store_data(raw: Mapping[str, Any] | None) -> dict[str, Any]:
    """Validate and normalize a full store payload (used on disk load and JSON import)."""
    if raw is None:
        return default_store_data()
    if not isinstance(raw, Mapping):
        raise ValueError("Store payload must be a JSON object")

    raw_schedules = raw.get("schedules", [])
    raw_deleted = raw.get("deleted_schedules", [])
    raw_rescue = raw.get("rescue_lamps", {})
    raw_log = raw.get("run_log", [])

    if not isinstance(raw_schedules, list):
        raise ValueError("'schedules' must be a list")
    if not isinstance(raw_deleted, list):
        raise ValueError("'deleted_schedules' must be a list")
    if not isinstance(raw_rescue, Mapping):
        raise ValueError("'rescue_lamps' must be an object")
    if not isinstance(raw_log, list):
        raise ValueError("'run_log' must be a list")

    seen_ids: set[str] = set()
    schedules: list[dict[str, Any]] = []
    for item in raw_schedules:
        if not isinstance(item, Mapping):
            raise ValueError("Each schedule entry must be an object")
        sched = normalize_schedule(item)
        while sched["id"] in seen_ids:
            sched["id"] = f"{sched['id']}_dup"
        seen_ids.add(sched["id"])
        schedules.append(sched)

    deleted_schedules: list[dict[str, Any]] = []
    for item in raw_deleted:
        if not isinstance(item, Mapping):
            raise ValueError("Each deleted schedule entry must be an object")
        deleted_schedules.append(normalize_schedule(item))

    rescue_lamps = {
        entity_id: copy.deepcopy(dict(snap))
        for entity_id, snap in raw_rescue.items()
        if isinstance(entity_id, str) and isinstance(snap, Mapping)
    }

    run_log = [
        copy.deepcopy(dict(entry))
        for entry in raw_log[:MAX_RUN_LOG_ENTRIES]
        if isinstance(entry, Mapping)
    ]

    raw_away_sim = raw.get("away_sim")
    if isinstance(raw_away_sim, Mapping):
        raw_lamps = raw_away_sim.get("lamps")
        away_sim = {
            "window_key": str(raw_away_sim.get("window_key") or ""),
            "lamps": {
                str(eid): copy.deepcopy(dict(entry))
                for eid, entry in (raw_lamps.items() if isinstance(raw_lamps, Mapping) else [])
                if isinstance(eid, str) and isinstance(entry, Mapping)
            },
            "next_start_at": str(raw_away_sim.get("next_start_at") or ""),
        }
    else:
        away_sim = {"window_key": "", "lamps": {}, "next_start_at": ""}

    return {
        "schedules": schedules,
        "deleted_schedules": deleted_schedules,
        "settings": normalize_settings(raw.get("settings")),
        "rescue_lamps": rescue_lamps,
        "away_sim": away_sim,
        "run_log": run_log,
    }
