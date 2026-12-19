"""Daily locked sunrise/sunset resolution and trigger time clamping."""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from datetime import date, datetime
from typing import Any

from homeassistant.const import SUN_EVENT_SUNRISE, SUN_EVENT_SUNSET
from homeassistant.core import HomeAssistant
from homeassistant.helpers import sun as sun_helper
from homeassistant.util import dt as dt_util

from .const import (
    ACTION_ON,
    FALLBACK_SUNRISE_MIN,
    FALLBACK_SUNSET_MIN,
    MAX_SUN_OFFSET,
    MIN_SUN_OFFSET,
    TRIGGER_SUNRISE,
    TRIGGER_TIME,
)
from .models import format_hhmm, parse_hhmm


@dataclass(frozen=True, slots=True)
class SunTimes:
    """Locked daily sunrise and sunset minutes since local midnight."""

    date: date
    sunrise_min: int
    sunset_min: int
    source: str


@dataclass(frozen=True, slots=True)
class ResolvedTime:
    """Resolved trigger time in local minutes since midnight."""

    minutes: int
    hhmm: str
    clamp_warning: bool = False
    clamped_by: str = ""


def combine_local_minutes(target_date: date, minutes: int) -> datetime:
    """Combine a local calendar date and clamped minutes-since-midnight into a local datetime."""
    clamped = max(0, min(1439, int(minutes)))
    return datetime(
        target_date.year,
        target_date.month,
        target_date.day,
        clamped // 60,
        clamped % 60,
        tzinfo=dt_util.get_default_time_zone(),
    )


def _dt_to_local_minutes(dt_val: datetime) -> int:
    local_dt = dt_util.as_local(dt_val)
    return local_dt.hour * 60 + local_dt.minute


def _fallback_from_sun_entity(hass: HomeAssistant, attr_name: str) -> int | None:
    sun_state = hass.states.get("sun.sun")
    if sun_state is None:
        return None
    raw = sun_state.attributes.get(attr_name)
    if not isinstance(raw, str):
        return None
    parsed = dt_util.parse_datetime(raw)
    if parsed is None:
        return None
    return _dt_to_local_minutes(parsed)


class SunCache:
    """Locks daily sunrise/sunset minutes once per local calendar day."""

    def __init__(self) -> None:
        self._cache: dict[date, SunTimes] = {}

    def invalidate(self, target_date: date | None = None) -> None:
        """Clear cached sun times for a specific date or all dates."""
        if target_date is None:
            self._cache.clear()
        else:
            self._cache.pop(target_date, None)

    def get_sun_times(self, hass: HomeAssistant, target_date: date) -> SunTimes:
        """Return locked sunrise/sunset minutes for target_date."""
        cached = self._cache.get(target_date)
        if cached is not None:
            return cached

        sunrise_dt = sun_helper.get_astral_event_date(hass, SUN_EVENT_SUNRISE, target_date)
        sunset_dt = sun_helper.get_astral_event_date(hass, SUN_EVENT_SUNSET, target_date)

        sources: set[str] = set()
        if sunrise_dt is not None:
            sunrise_min = _dt_to_local_minutes(sunrise_dt)
            sources.add("astral")
        elif (ent_rise := _fallback_from_sun_entity(hass, "next_rising")) is not None:
            sunrise_min = ent_rise
            sources.add("sun.sun")
        else:
            sunrise_min = FALLBACK_SUNRISE_MIN
            sources.add("fallback")

        if sunset_dt is not None:
            sunset_min = _dt_to_local_minutes(sunset_dt)
            sources.add("astral")
        elif (ent_set := _fallback_from_sun_entity(hass, "next_setting")) is not None:
            sunset_min = ent_set
            sources.add("sun.sun")
        else:
            sunset_min = FALLBACK_SUNSET_MIN
            sources.add("fallback")

        source = next(iter(sources)) if len(sources) == 1 else "mixed"
        result = SunTimes(
            date=target_date,
            sunrise_min=sunrise_min,
            sunset_min=sunset_min,
            source=source,
        )
        # Keep cache bounded to recent dates so long-running HA instances never leak memory
        if len(self._cache) >= 32:
            self._cache.clear()
        self._cache[target_date] = result
        return result


def resolve_trigger_time(
    *,
    trigger_type: str,
    time_str: str,
    sun_offset: int,
    has_earliest: bool,
    earliest_time: str,
    has_latest: bool,
    latest_time: str,
    sun_times: SunTimes,
) -> ResolvedTime:
    """Resolve a single leg's trigger time with offset and earliest/latest clamping."""
    if trigger_type == TRIGGER_TIME:
        parsed = parse_hhmm(time_str)
        minutes = parsed if parsed is not None else 0
        return ResolvedTime(minutes=minutes, hhmm=format_hhmm(minutes))

    base = sun_times.sunrise_min if trigger_type == TRIGGER_SUNRISE else sun_times.sunset_min
    offset = max(MIN_SUN_OFFSET, min(MAX_SUN_OFFSET, int(sun_offset)))
    total = max(0, min(1439, base + offset))

    earliest = parse_hhmm(earliest_time) if has_earliest else None
    latest = parse_hhmm(latest_time) if has_latest else None

    clamp_warning = False
    clamped_by = ""
    if earliest is not None and latest is not None and earliest > latest:
        clamp_warning = True
    else:
        if earliest is not None and total < earliest:
            total = earliest
            clamped_by = "earliest"
        if latest is not None and total > latest:
            total = latest
            clamped_by = "latest"

    return ResolvedTime(
        minutes=total,
        hhmm=format_hhmm(total),
        clamp_warning=clamp_warning,
        clamped_by=clamped_by,
    )


def resolve_schedule_start(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    target_date: date,
    sun_cache: SunCache | None = None,
) -> ResolvedTime:
    """Resolve a schedule's start trigger time for target_date."""
    cache = sun_cache or SunCache()
    sun_times = cache.get_sun_times(hass, target_date)
    return resolve_trigger_time(
        trigger_type=str(schedule.get("trigger_type") or TRIGGER_TIME),
        time_str=str(schedule.get("time") or "00:00"),
        sun_offset=int(schedule.get("sun_offset", 0)),
        has_earliest=bool(schedule.get("has_earliest", False)),
        earliest_time=str(schedule.get("earliest_time") or ""),
        has_latest=bool(schedule.get("has_latest", False)),
        latest_time=str(schedule.get("latest_time") or ""),
        sun_times=sun_times,
    )


def resolve_schedule_off(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    target_date: date,
    sun_cache: SunCache | None = None,
) -> ResolvedTime | None:
    """Resolve a schedule's paired Auto-Off trigger time, or None if not paired."""
    if not schedule.get("has_off_time") or schedule.get("action") != ACTION_ON:
        return None
    off_trigger_type = str(schedule.get("off_trigger_type") or TRIGGER_TIME)
    off_time = str(schedule.get("off_time") or "")
    if off_trigger_type == TRIGGER_TIME and parse_hhmm(off_time) is None:
        return None

    cache = sun_cache or SunCache()
    sun_times = cache.get_sun_times(hass, target_date)
    return resolve_trigger_time(
        trigger_type=off_trigger_type,
        time_str=off_time,
        sun_offset=int(schedule.get("off_sun_offset", 0)),
        has_earliest=bool(schedule.get("off_has_earliest", False)),
        earliest_time=str(schedule.get("off_earliest_time") or ""),
        has_latest=bool(schedule.get("off_has_latest", False)),
        latest_time=str(schedule.get("off_latest_time") or ""),
        sun_times=sun_times,
    )
