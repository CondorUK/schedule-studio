"""Tests for conflicts.py weekly-ring conflict detection."""

from __future__ import annotations

from datetime import date

from homeassistant.core import HomeAssistant

from custom_components.schedule_studio.conflicts import detect_conflicts
from custom_components.schedule_studio.models import normalize_schedule


def _sched(**overrides: object) -> dict:
    base = {
        "id": "s1",
        "name": "Sched 1",
        "enabled": True,
        "days": ["mon"],
        "trigger_type": "time",
        "time": "18:00",
        "action": "on",
        "fade_type": "fast",
        "fade_duration": 0,
        "entities": ["light.lamp"],
    }
    base.update(overrides)
    return normalize_schedule(base)


def test_point_conflict_and_disabled_ignored(hass: HomeAssistant) -> None:
    s1 = _sched(id="a", name="A", time="18:00", days=["mon", "wed"])
    s2 = _sched(id="b", name="B", time="18:00", days=["wed", "fri"])
    s3 = _sched(id="c", name="C", time="18:00", days=["wed"], enabled=False)

    conflicts = detect_conflicts(
        hass, [s1, s2, s3], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True
    )
    assert len(conflicts) == 1
    assert conflicts[0]["days"] == ["wed"]
    assert conflicts[0]["is_self_conflict"] is False


def test_slow_fade_only_extends_interval_when_shared_entity_is_dimmable(
    hass: HomeAssistant,
) -> None:
    # A has a 10-minute slow fade on both a dimmable light and a smart plug
    s1 = _sched(
        id="a",
        name="Slow",
        time="18:00",
        fade_type="slow",
        fade_duration=10,
        entities=["light.dimmer", "switch.plug"],
    )
    # B shares ONLY the smart plug 5 minutes later -> NO conflict (plug switches instantly at 18:00)
    s2 = _sched(id="b", name="Plug Only", time="18:05", entities=["switch.plug"])
    # C shares the dimmable light 5 minutes later -> CONFLICT
    s3 = _sched(id="c", name="Dimmer", time="18:05", entities=["light.dimmer"])

    dimmable = lambda eid: eid == "light.dimmer"  # noqa: E731
    assert detect_conflicts(hass, [s1, s2], ref_date=date(2026, 12, 4), is_dimmable=dimmable) == []
    res = detect_conflicts(hass, [s1, s3], ref_date=date(2026, 12, 4), is_dimmable=dimmable)
    assert len(res) == 1
    assert res[0]["shared_entities"] == ["light.dimmer"]


def test_sunday_to_monday_week_wrap_conflict(hass: HomeAssistant) -> None:
    s_sun = _sched(
        id="sun",
        name="Sun Late",
        days=["sun"],
        time="23:55",
        fade_type="slow",
        fade_duration=10,
    )
    s_mon = _sched(id="mon", name="Mon Early", days=["mon"], time="00:03")

    res = detect_conflicts(
        hass, [s_sun, s_mon], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True
    )
    assert len(res) == 1
    assert res[0]["days"] == ["sun"]


def test_overnight_auto_off_shifts_weekday_and_detects_self_conflict(
    hass: HomeAssistant,
) -> None:
    # Monday 23:00 -> overnight Auto-Off at Tuesday 01:00
    s1 = _sched(
        id="night",
        name="Overnight",
        days=["mon"],
        time="23:00",
        has_off_time=True,
        off_time="01:00",
    )
    s2 = _sched(id="tue_early", name="Tue 01:00", days=["tue"], time="01:00")

    res = detect_conflicts(hass, [s1, s2], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True)
    assert len(res) == 1
    assert res[0]["leg_a"] == "off"
    assert res[0]["days"] == ["tue"]

    # Self-conflict: 23:55 slow fade 10 min overlaps own 00:02 Auto-Off
    s_self = _sched(
        id="self",
        name="Tight Overnight",
        days=["sun"],
        time="23:55",
        fade_type="slow",
        fade_duration=10,
        has_off_time=True,
        off_time="00:02",
    )
    res_self = detect_conflicts(
        hass, [s_self], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True
    )
    assert len(res_self) == 1
    assert res_self[0]["is_self_conflict"] is True


def test_one_off_date_isolation_and_overnight_self_conflict(hass: HomeAssistant) -> None:
    # Two One-Offs on different Sundays (Dec 6 vs Dec 13) NEVER conflict
    o1 = _sched(id="o1", name="Sun 1", is_one_off=True, one_off_date="2026-12-06", time="18:00")
    o2 = _sched(id="o2", name="Sun 2", is_one_off=True, one_off_date="2026-12-13", time="18:00")
    assert (
        detect_conflicts(hass, [o1, o2], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True)
        == []
    )

    # Two One-Offs on the same date DO conflict
    o3 = _sched(id="o3", name="Sun 1b", is_one_off=True, one_off_date="2026-12-06", time="18:00")
    res_same = detect_conflicts(
        hass, [o1, o3], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True
    )
    assert len(res_same) == 1

    # One-Off conflicts with recurring on the same weekday
    rec = _sched(id="rec", name="Sun Rec", days=["sun"], time="18:00")
    res_mix = detect_conflicts(
        hass, [o1, rec], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True
    )
    assert len(res_mix) == 1

    # Overnight One-Off self-conflict across midnight
    o_self = _sched(
        id="oself",
        name="Overnight OneOff",
        is_one_off=True,
        one_off_date="2026-12-06",
        time="23:55",
        fade_type="slow",
        fade_duration=10,
        has_off_time=True,
        off_time="00:02",
    )
    res_oself = detect_conflicts(
        hass, [o_self], ref_date=date(2026, 12, 4), is_dimmable=lambda _: True
    )
    assert len(res_oself) == 1
    assert res_oself[0]["is_self_conflict"] is True
