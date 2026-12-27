"""Skip Next Run targeting, matching, auto-clear, and save preservation logic."""

from __future__ import annotations

from collections.abc import Mapping
from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .const import (
    ACTION_ON,
    SKIP_MODE_CYCLE,
    SKIP_MODE_NONE,
    SKIP_MODE_OFF_ONLY,
    WEEKDAYS,
)
from .models import format_hhmm, parse_hhmm, parse_iso_date
from .sun_utils import ResolvedTime, SunCache


def _resolve_times(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    target_date: date,
    settings: Mapping[str, Any] | None,
    cache: SunCache,
) -> tuple[ResolvedTime, ResolvedTime | None]:
    from .away_mode import resolve_effective_schedule_times

    start_res, off_res, _, _ = resolve_effective_schedule_times(
        hass, schedule, target_date, settings, cache
    )
    return (start_res, off_res)


_TIMING_FIELDS: tuple[str, ...] = (
    "action",
    "has_off_time",
    "trigger_type",
    "time",
    "sun_offset",
    "has_earliest",
    "earliest_time",
    "has_latest",
    "latest_time",
    "off_trigger_type",
    "off_time",
    "off_sun_offset",
    "off_has_earliest",
    "off_earliest_time",
    "off_has_latest",
    "off_latest_time",
)


def preserve_skip_on_save(
    old_schedule: Mapping[str, Any], new_schedule: Mapping[str, Any]
) -> tuple[str, str]:
    """Preserve an active skip on edit only if still enabled recurring, same days, and valid off_only."""
    old_date = str(old_schedule.get("skip_date") or "")
    old_mode = str(old_schedule.get("skip_mode") or "")
    if not old_date or not old_mode:
        return ("", SKIP_MODE_NONE)

    if not new_schedule.get("enabled") or new_schedule.get("is_one_off"):
        return ("", SKIP_MODE_NONE)

    if set(old_schedule.get("days") or []) != set(new_schedule.get("days") or []):
        return ("", SKIP_MODE_NONE)

    if old_mode == SKIP_MODE_OFF_ONLY and not (
        new_schedule.get("has_off_time") and new_schedule.get("action") == ACTION_ON
    ):
        return ("", SKIP_MODE_NONE)

    return (old_date, old_mode)


def preserve_override_on_save(
    old_schedule: Mapping[str, Any], new_schedule: Mapping[str, Any]
) -> dict[str, str] | None:
    """Preserve an active one-time override only if schedule remains recurring with unchanged timing."""
    old_ov = old_schedule.get("next_override")
    if not isinstance(old_ov, Mapping):
        return None
    if not new_schedule.get("enabled") or new_schedule.get("is_one_off"):
        return None
    if set(old_schedule.get("days") or []) != set(new_schedule.get("days") or []):
        return None
    for field in _TIMING_FIELDS:
        if old_schedule.get(field) != new_schedule.get(field):
            return None
    return {str(k): str(v) for k, v in old_ov.items()}


def compute_skip_target(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    now: datetime,
    sun_cache: SunCache | None = None,
    settings: Mapping[str, Any] | None = None,
) -> tuple[str, str] | None:
    """Compute (skip_date_iso, skip_mode) for Skip Next Run, or None if ineligible."""
    if not schedule.get("enabled") or schedule.get("is_one_off"):
        return None
    days = set(schedule.get("days") or [])
    if not days:
        return None

    cache = sun_cache or SunCache()
    local_now = dt_util.as_local(now)
    today = local_now.date()
    yesterday = today - timedelta(days=1)
    now_min = local_now.hour * 60 + local_now.minute
    today_day = WEEKDAYS[today.weekday()]
    yesterday_day = WEEKDAYS[yesterday.weekday()]

    start_today, off_today = _resolve_times(hass, schedule, today, settings, cache)

    # Check mid-cycle for paired On -> Off schedules
    if off_today is not None:
        if off_today.minutes > start_today.minutes:
            # Same-day paired cycle: start <= now < off on a scheduled day
            if today_day in days and start_today.minutes <= now_min < off_today.minutes:
                return (today.isoformat(), SKIP_MODE_OFF_ONLY)
        elif off_today.minutes < start_today.minutes:
            # Overnight paired cycle, part 1: already started today, Auto-Off is tomorrow
            if today_day in days and now_min >= start_today.minutes:
                return ((today + timedelta(days=1)).isoformat(), SKIP_MODE_OFF_ONLY)
            # Overnight paired cycle, part 2: started yesterday, Auto-Off is later today
            if yesterday_day in days and now_min < off_today.minutes:
                start_yesterday, _ = _resolve_times(hass, schedule, yesterday, settings, cache)
                if off_today.minutes < start_yesterday.minutes:
                    return (today.isoformat(), SKIP_MODE_OFF_ONLY)

    # Otherwise target the next scheduled start occurrence strictly ahead of now (d=0..7)
    for offset_days in range(8):
        cand_date = today + timedelta(days=offset_days)
        if WEEKDAYS[cand_date.weekday()] not in days:
            continue
        cand_start, _ = _resolve_times(hass, schedule, cand_date, settings, cache)
        if offset_days == 0 and cand_start.minutes <= now_min:
            continue
        return (cand_date.isoformat(), SKIP_MODE_CYCLE)

    return None


def is_start_skipped(schedule: Mapping[str, Any], fire_date: date) -> bool:
    """Return True if the schedule's Start leg on fire_date is skipped."""
    if not schedule.get("enabled") or schedule.get("is_one_off"):
        return False
    return (
        schedule.get("skip_mode") == SKIP_MODE_CYCLE
        and schedule.get("skip_date") == fire_date.isoformat()
    )


def is_off_skipped(schedule: Mapping[str, Any], fire_date: date, *, is_overnight: bool) -> bool:
    """Return True if the schedule's paired Auto-Off leg on fire_date is skipped."""
    if not schedule.get("enabled") or schedule.get("is_one_off"):
        return False
    skip_mode = schedule.get("skip_mode")
    skip_date = schedule.get("skip_date")
    if skip_mode == SKIP_MODE_OFF_ONLY:
        return skip_date == fire_date.isoformat()
    if skip_mode == SKIP_MODE_CYCLE:
        cycle_start_date = fire_date - timedelta(days=1) if is_overnight else fire_date
        return skip_date == cycle_start_date.isoformat()
    return False


def should_clear_skip(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    now: datetime,
    sun_cache: SunCache | None = None,
    settings: Mapping[str, Any] | None = None,
) -> bool:
    """Return True if an active skip has finished (or is invalid) as of now."""
    skip_date_str = str(schedule.get("skip_date") or "")
    skip_mode = str(schedule.get("skip_mode") or "")
    if not skip_date_str and not skip_mode:
        return False

    if not schedule.get("enabled") or schedule.get("is_one_off"):
        return True

    skip_date = parse_iso_date(skip_date_str)
    if skip_date is None or skip_mode not in (SKIP_MODE_CYCLE, SKIP_MODE_OFF_ONLY):
        return True

    cache = sun_cache or SunCache()
    local_now = dt_util.as_local(now)
    today = local_now.date()
    now_min = local_now.hour * 60 + local_now.minute

    end_pair = _compute_cycle_end(hass, schedule, skip_date, skip_mode, cache, settings)
    if end_pair is None:
        return True
    end_date, end_min = end_pair
    return today > end_date or (today == end_date and now_min > end_min)


def _compute_cycle_end(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    for_date: date,
    mode: str,
    cache: SunCache,
    settings: Mapping[str, Any] | None = None,
) -> tuple[date, int] | None:
    """Return (end_date, end_min) for a suppressed cycle or off_only occurrence."""
    if mode == SKIP_MODE_OFF_ONLY:
        _, off_res = _resolve_times(hass, schedule, for_date, settings, cache)
        if off_res is None:
            return None
        return (for_date, off_res.minutes)

    start_res, off_res = _resolve_times(hass, schedule, for_date, settings, cache)
    if off_res is not None:
        if off_res.minutes < start_res.minutes:
            end_date = for_date + timedelta(days=1)
            _, off_next = _resolve_times(hass, schedule, end_date, settings, cache)
            return (end_date, off_next.minutes if off_next is not None else off_res.minutes)
        return (for_date, off_res.minutes)
    return (for_date, start_res.minutes)


def build_override_target(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    now: datetime,
    *,
    start_time: str | None = None,
    off_time: str | None = None,
    for_date: str | None = None,
    sun_cache: SunCache | None = None,
    settings: Mapping[str, Any] | None = None,
) -> dict[str, str]:
    """Compute and validate a one-time time override dict for an enabled recurring schedule."""
    cache = sun_cache or SunCache()
    local_now = dt_util.as_local(now)
    today = local_now.date()
    now_min = local_now.hour * 60 + local_now.minute
    paired = bool(schedule.get("has_off_time")) and schedule.get("action") == ACTION_ON

    if for_date is not None and str(for_date).strip() != "":
        if not schedule.get("enabled") or schedule.get("is_one_off"):
            raise ValueError("Schedule is not eligible for a one-time time override")
        parsed_date = parse_iso_date(for_date)
        if parsed_date is None:
            raise ValueError("Invalid override date (YYYY-MM-DD)")
        if parsed_date < today or parsed_date > today + timedelta(days=7):
            raise ValueError("Override date must be within the next 7 days")
        auto_target = compute_skip_target(hass, schedule, now, cache, settings=settings)
        days = set(schedule.get("days") or [])
        if (
            auto_target is not None
            and auto_target[1] == SKIP_MODE_OFF_ONLY
            and auto_target[0] == parsed_date.isoformat()
            and (start_time is None or str(start_time).strip() == "")
        ):
            for_date_iso, mode = auto_target
        else:
            if WEEKDAYS[parsed_date.weekday()] not in days:
                raise ValueError(f"Schedule does not run on {parsed_date.isoformat()}")
            for_date_iso, mode = (parsed_date.isoformat(), SKIP_MODE_CYCLE)
    else:
        target = compute_skip_target(hass, schedule, now, cache, settings=settings)
        if target is None:
            raise ValueError("Schedule is not eligible for a one-time time override")
        for_date_iso, mode = target

    target_date = date.fromisoformat(for_date_iso)

    if mode == SKIP_MODE_OFF_ONLY:
        if not paired:
            raise ValueError("Schedule has no paired Auto-Off to override")
        off_min = parse_hhmm(off_time)
        if off_min is None:
            raise ValueError("A valid Auto-Off time (HH:MM) is required")
        start_today, _ = _resolve_times(hass, schedule, today, settings, cache)
        if target_date == today:
            if off_min > now_min:
                off_date = today
            elif off_min < start_today.minutes:
                off_date = today + timedelta(days=1)
            else:
                raise ValueError(f"{format_hhmm(off_min)} has already passed today")
        else:
            # Already an overnight cycle whose normal Auto-Off is tomorrow
            if off_min > now_min:
                off_date = today
            elif off_min < start_today.minutes:
                off_date = target_date
            else:
                raise ValueError(f"{format_hhmm(off_min)} has already passed today")
        return {
            "for_date": for_date_iso,
            "mode": SKIP_MODE_OFF_ONLY,
            "start_date": "",
            "start_time": "",
            "off_date": off_date.isoformat(),
            "off_time": format_hhmm(off_min),
        }

    start_min = parse_hhmm(start_time)
    if start_min is None:
        raise ValueError("A valid Start time (HH:MM) is required")
    orig_start, orig_off = _resolve_times(hass, schedule, target_date, settings, cache)
    if target_date == today:
        if start_min > now_min:
            start_date = today
        elif orig_start.minutes >= 18 * 60 and start_min < 6 * 60:
            start_date = today + timedelta(days=1)
        else:
            raise ValueError(f"{format_hhmm(start_min)} has already passed today")
    else:
        if orig_start.minutes >= 18 * 60 and start_min < 6 * 60:
            start_date = target_date + timedelta(days=1)
        else:
            start_date = target_date

    off_date_str = ""
    off_time_str = ""
    if paired:
        if off_time is not None and str(off_time).strip() != "":
            off_min = parse_hhmm(off_time)
            if off_min is None:
                raise ValueError("Invalid Auto-Off time (HH:MM)")
        else:
            duration = ((orig_off.minutes - orig_start.minutes) % 1440) if orig_off else 60
            off_min = (start_min + duration) % 1440
        if off_min == start_min:
            raise ValueError("Auto-Off time must be different from Start time")
        off_date = start_date if off_min > start_min else start_date + timedelta(days=1)
        off_date_str = off_date.isoformat()
        off_time_str = format_hhmm(off_min)

    return {
        "for_date": for_date_iso,
        "mode": SKIP_MODE_CYCLE,
        "start_date": start_date.isoformat(),
        "start_time": format_hhmm(start_min),
        "off_date": off_date_str,
        "off_time": off_time_str,
    }


def is_start_suppressed_by_override(schedule: Mapping[str, Any], fire_date: date) -> bool:
    """Return True if the schedule's normal Start leg on fire_date is replaced by next_override."""
    if not schedule.get("enabled") or schedule.get("is_one_off"):
        return False
    ov = schedule.get("next_override")
    if not isinstance(ov, Mapping):
        return False
    return ov.get("mode") == SKIP_MODE_CYCLE and ov.get("for_date") == fire_date.isoformat()


def is_off_suppressed_by_override(
    schedule: Mapping[str, Any], fire_date: date, *, is_overnight: bool
) -> bool:
    """Return True if the schedule's normal paired Auto-Off leg on fire_date is replaced by next_override."""
    if not schedule.get("enabled") or schedule.get("is_one_off"):
        return False
    ov = schedule.get("next_override")
    if not isinstance(ov, Mapping):
        return False
    mode = ov.get("mode")
    for_date = ov.get("for_date")
    if mode == SKIP_MODE_OFF_ONLY:
        return for_date == fire_date.isoformat()
    if mode == SKIP_MODE_CYCLE:
        cycle_start_date = fire_date - timedelta(days=1) if is_overnight else fire_date
        return for_date == cycle_start_date.isoformat()
    return False


def should_clear_override(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    now: datetime,
    sun_cache: SunCache | None = None,
    settings: Mapping[str, Any] | None = None,
) -> bool:
    """Return True if next_override is invalid or BOTH suppressed & moved occurrences have finished."""
    ov = schedule.get("next_override")
    if ov is None:
        return False
    if not isinstance(ov, Mapping) or not schedule.get("enabled") or schedule.get("is_one_off"):
        return True

    for_date = parse_iso_date(ov.get("for_date"))
    mode = str(ov.get("mode") or "")
    if for_date is None or mode not in (SKIP_MODE_CYCLE, SKIP_MODE_OFF_ONLY):
        return True

    cache = sun_cache or SunCache()
    suppressed_end = _compute_cycle_end(hass, schedule, for_date, mode, cache, settings)
    if suppressed_end is None:
        return True

    # Determine the latest leg of the replacement override itself
    ov_end: tuple[date, int] | None = None
    off_d = parse_iso_date(ov.get("off_date"))
    off_m = parse_hhmm(ov.get("off_time"))
    start_d = parse_iso_date(ov.get("start_date"))
    start_m = parse_hhmm(ov.get("start_time"))
    if off_d is not None and off_m is not None:
        ov_end = (off_d, off_m)
    elif mode == SKIP_MODE_CYCLE and start_d is not None and start_m is not None:
        ov_end = (start_d, start_m)
    if ov_end is None:
        return True

    end_date, end_min = max(suppressed_end, ov_end)
    local_now = dt_util.as_local(now)
    today = local_now.date()
    now_min = local_now.hour * 60 + local_now.minute
    return today > end_date or (today == end_date and now_min > end_min)
