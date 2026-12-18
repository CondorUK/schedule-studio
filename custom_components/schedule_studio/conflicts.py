"""Weekly-ring (0..10079) conflict detection for enabled schedules."""

from __future__ import annotations

import math
from collections.abc import Callable, Mapping, Sequence
from dataclasses import dataclass
from datetime import date, timedelta
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from .const import DAY_TO_INDEX, FADE_SLOW, WEEKDAYS
from .models import parse_iso_date
from .sun_utils import SunCache, resolve_schedule_off, resolve_schedule_start

WEEK_MINUTES = 7 * 1440  # 10080 (valid indices 0..10079)


@dataclass(frozen=True, slots=True)
class _LegSpec:
    schedule_id: str
    schedule_name: str
    leg: str  # "start" | "off"
    minutes: int
    fade_duration: int  # >0 only when fade_type == "slow"
    days_idx: tuple[int, ...]
    one_off_date: str  # "" for recurring, YYYY-MM-DD for one-off leg
    entities: frozenset[str]


def _split_week_interval(start: int, end: int) -> list[tuple[int, int]]:
    """Split a closed interval on the weekly ring 0..10079 if it wraps past 10079."""
    if end < WEEK_MINUTES:
        return [(start, end)]
    return [(start, WEEK_MINUTES - 1), (0, end - WEEK_MINUTES)]


def _build_intervals(leg: _LegSpec, *, use_fade_duration: bool) -> list[tuple[int, int, int]]:
    """Build (start, end, dow_index) closed intervals for a leg."""
    dur = leg.fade_duration if use_fade_duration else 0
    return [
        (seg_s, seg_e, dow)
        for dow in leg.days_idx
        for seg_s, seg_e in _split_week_interval(
            dow * 1440 + leg.minutes, dow * 1440 + leg.minutes + dur
        )
    ]


def _overlapping_days(
    leg_a: _LegSpec,
    leg_b: _LegSpec,
    *,
    a_uses_fade: bool,
    b_uses_fade: bool,
) -> list[str]:
    """Return sorted weekday names where leg_a and leg_b overlap, or empty list."""
    # Exact calendar check when both legs are One-Offs (handles different dates & midnight fade spill)
    if leg_a.one_off_date and leg_b.one_off_date:
        da = parse_iso_date(leg_a.one_off_date)
        db = parse_iso_date(leg_b.one_off_date)
        if da is None or db is None:
            return []
        abs_a_s = da.toordinal() * 1440 + leg_a.minutes
        abs_a_e = abs_a_s + (leg_a.fade_duration if a_uses_fade else 0)
        abs_b_s = db.toordinal() * 1440 + leg_b.minutes
        abs_b_e = abs_b_s + (leg_b.fade_duration if b_uses_fade else 0)
        return [WEEKDAYS[da.weekday()]] if abs_a_s <= abs_b_e and abs_b_s <= abs_a_e else []

    iv_a = _build_intervals(leg_a, use_fade_duration=a_uses_fade)
    iv_b = _build_intervals(leg_b, use_fade_duration=b_uses_fade)
    hit_days = {
        a_dow for a_s, a_e, a_dow in iv_a for b_s, b_e, _ in iv_b if a_s <= b_e and b_s <= a_e
    }
    return [WEEKDAYS[d] for d in sorted(hit_days)]


def _extract_legs(
    hass: HomeAssistant,
    schedule: Mapping[str, Any],
    ref_date: date,
    sun_cache: SunCache,
    *,
    settings: Mapping[str, Any] | None = None,
    discovered_devices: Sequence[Mapping[str, Any]] | None = None,
) -> list[_LegSpec]:
    """Extract Start and optional paired Auto-Off leg specs from an enabled schedule."""
    from .discovery import resolve_schedule_entities

    if not schedule.get("enabled"):
        return []

    entities = frozenset(
        resolve_schedule_entities(
            hass,
            schedule,
            settings,
            discovered_devices=discovered_devices,
        )
    )
    if not entities:
        return []

    is_one_off = bool(schedule.get("is_one_off", False))
    fade_dur = (
        math.ceil(float(schedule.get("fade_duration", 0)))
        if schedule.get("fade_type") == FADE_SLOW
        else 0
    )
    sched_id = str(schedule["id"])
    sched_name = str(schedule.get("name") or sched_id)

    if is_one_off:
        one_off_dt = parse_iso_date(schedule.get("one_off_date"))
        if one_off_dt is None:
            return []
        start_date = one_off_dt
        start_days = (one_off_dt.weekday(),)
        start_one_off_str = one_off_dt.isoformat()
    else:
        one_off_dt = None
        start_days = tuple(
            DAY_TO_INDEX[d] for d in (schedule.get("days") or []) if d in DAY_TO_INDEX
        )
        if not start_days:
            return []
        start_date = ref_date
        start_one_off_str = ""

    start_res = resolve_schedule_start(hass, schedule, start_date, sun_cache)
    legs = [
        _LegSpec(
            sched_id,
            sched_name,
            "start",
            start_res.minutes,
            fade_dur,
            start_days,
            start_one_off_str,
            entities,
        )
    ]

    off_res = resolve_schedule_off(hass, schedule, start_date, sun_cache)
    if off_res is not None:
        is_overnight = off_res.minutes < start_res.minutes
        if is_one_off and one_off_dt is not None:
            off_dt = one_off_dt + timedelta(days=1) if is_overnight else one_off_dt
            off_next = (
                resolve_schedule_off(hass, schedule, off_dt, sun_cache) if is_overnight else off_res
            )
            off_minutes = off_next.minutes if off_next is not None else off_res.minutes
            off_days = (off_dt.weekday(),)
            off_one_off_str = off_dt.isoformat()
        else:
            off_minutes = off_res.minutes
            off_days = tuple((d + 1) % 7 for d in start_days) if is_overnight else start_days
            off_one_off_str = ""

        legs.append(
            _LegSpec(
                sched_id,
                sched_name,
                "off",
                off_minutes,
                fade_dur,
                off_days,
                off_one_off_str,
                entities,
            )
        )

    return legs


def _make_conflict(
    leg_a: _LegSpec,
    leg_b: _LegSpec,
    *,
    is_self: bool,
    shared_entities: list[str],
    days: list[str],
) -> dict[str, Any]:
    day_list = ", ".join(d.title() for d in days)
    message = (
        f"{leg_a.schedule_name} Start overlaps its own Auto-Off on {day_list}"
        if is_self
        else f"{leg_a.schedule_name} ({leg_a.leg}) overlaps {leg_b.schedule_name} ({leg_b.leg}) on {day_list}"
    )
    return {
        "schedule_a_id": leg_a.schedule_id,
        "schedule_a_name": leg_a.schedule_name,
        "leg_a": leg_a.leg,
        "schedule_b_id": leg_b.schedule_id,
        "schedule_b_name": leg_b.schedule_name,
        "leg_b": leg_b.leg,
        "is_self_conflict": is_self,
        "shared_entities": shared_entities,
        "days": days,
        "message": message,
    }


def detect_conflicts(
    hass: HomeAssistant,
    schedules: Sequence[Mapping[str, Any]],
    *,
    ref_date: date | None = None,
    sun_cache: SunCache | None = None,
    is_dimmable: Callable[[str], bool] | None = None,
    settings: Mapping[str, Any] | None = None,
    discovered_devices: Sequence[Mapping[str, Any]] | None = None,
) -> list[dict[str, Any]]:
    """Detect all self-conflicts and pairwise conflicts across enabled schedules."""
    from .discovery import is_entity_dimmable

    dimmable_check = is_dimmable or (lambda eid: is_entity_dimmable(hass, eid))
    cache = sun_cache or SunCache()
    target_date = ref_date or dt_util.now().date()

    legs_by_sched: list[list[_LegSpec]] = [
        legs
        for sched in schedules
        if (
            legs := _extract_legs(
                hass,
                sched,
                target_date,
                cache,
                settings=settings,
                discovered_devices=discovered_devices,
            )
        )
    ]

    conflicts: list[dict[str, Any]] = []

    # 1. Self-conflicts: Start leg overlapping own paired Auto-Off leg
    for legs in legs_by_sched:
        if len(legs) < 2:
            continue
        start_leg, off_leg = legs[0], legs[1]
        has_dimmable = any(dimmable_check(eid) for eid in start_leg.entities)
        if days := _overlapping_days(
            start_leg, off_leg, a_uses_fade=has_dimmable, b_uses_fade=has_dimmable
        ):
            conflicts.append(
                _make_conflict(
                    start_leg,
                    off_leg,
                    is_self=True,
                    shared_entities=sorted(start_leg.entities),
                    days=days,
                )
            )

    # 2. Pairwise conflicts across distinct enabled schedules sharing >=1 entity
    for i in range(len(legs_by_sched)):
        for j in range(i + 1, len(legs_by_sched)):
            for leg_a in legs_by_sched[i]:
                for leg_b in legs_by_sched[j]:
                    shared_set = leg_a.entities & leg_b.entities
                    if not shared_set:
                        continue
                    shared_dim = any(dimmable_check(eid) for eid in shared_set)
                    if days := _overlapping_days(
                        leg_a, leg_b, a_uses_fade=shared_dim, b_uses_fade=shared_dim
                    ):
                        conflicts.append(
                            _make_conflict(
                                leg_a,
                                leg_b,
                                is_self=False,
                                shared_entities=sorted(shared_set),
                                days=days,
                            )
                        )

    return conflicts
