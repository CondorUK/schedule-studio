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
from .models import parse_iso_date
from .sun_utils import SunCache, resolve_schedule_off, resolve_schedule_start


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


def compute_skip_target(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    now: datetime,
    sun_cache: SunCache | None = None,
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

    start_today = resolve_schedule_start(hass, schedule, today, cache)
    off_today = resolve_schedule_off(hass, schedule, today, cache)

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
                start_yesterday = resolve_schedule_start(hass, schedule, yesterday, cache)
                if off_today.minutes < start_yesterday.minutes:
                    return (today.isoformat(), SKIP_MODE_OFF_ONLY)

    # Otherwise target the next scheduled start occurrence strictly ahead of now (d=0..7)
    for offset_days in range(8):
        cand_date = today + timedelta(days=offset_days)
        if WEEKDAYS[cand_date.weekday()] not in days:
            continue
        cand_start = resolve_schedule_start(hass, schedule, cand_date, cache)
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

    if skip_mode == SKIP_MODE_OFF_ONLY:
        off_res = resolve_schedule_off(hass, schedule, skip_date, cache)
        if off_res is None:
            return True
        end_date = skip_date
        end_min = off_res.minutes
    else:
        start_res = resolve_schedule_start(hass, schedule, skip_date, cache)
        off_res = resolve_schedule_off(hass, schedule, skip_date, cache)
        if off_res is not None:
            if off_res.minutes < start_res.minutes:
                end_date = skip_date + timedelta(days=1)
                off_next = resolve_schedule_off(hass, schedule, end_date, cache)
                end_min = off_next.minutes if off_next is not None else off_res.minutes
            else:
                end_date = skip_date
                end_min = off_res.minutes
        else:
            end_date = skip_date
            end_min = start_res.minutes

    return today > end_date or (today == end_date and now_min > end_min)
