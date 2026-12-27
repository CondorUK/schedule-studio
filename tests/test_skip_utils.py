"""Tests for skip_utils.py Skip Next Run logic."""

from __future__ import annotations

from datetime import UTC, date, datetime

import pytest
from homeassistant.core import HomeAssistant

from custom_components.schedule_studio.models import normalize_schedule
from custom_components.schedule_studio.skip_utils import (
    build_override_target,
    compute_skip_target,
    is_off_skipped,
    is_off_suppressed_by_override,
    is_start_skipped,
    is_start_suppressed_by_override,
    preserve_override_on_save,
    preserve_skip_on_save,
    should_clear_override,
    should_clear_skip,
)


def _utc(y: int, m: int, d: int, hh: int, mm: int) -> datetime:
    return datetime(y, m, d, hh, mm, tzinfo=UTC)


async def test_skip_ineligible_for_disabled_and_one_off(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    now = _utc(2026, 12, 4, 15, 0)  # Friday
    assert (
        compute_skip_target(hass, normalize_schedule({"enabled": False, "time": "18:00"}), now)
        is None
    )
    assert (
        compute_skip_target(
            hass,
            normalize_schedule(
                {"enabled": True, "is_one_off": True, "one_off_date": "2026-12-04", "time": "18:00"}
            ),
            now,
        )
        is None
    )


async def test_skip_targets_next_cycle_when_not_mid_cycle(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    sched = normalize_schedule(
        {"days": ["fri", "mon"], "time": "18:00", "has_off_time": True, "off_time": "22:00"}
    )
    # Friday 15:00 -> strictly ahead today -> cycle on Friday 2026-12-04
    assert compute_skip_target(hass, sched, _utc(2026, 12, 4, 15, 0)) == ("2026-12-04", "cycle")
    # Friday 22:30 -> past today's cycle -> next scheduled day is Monday 2026-12-07
    assert compute_skip_target(hass, sched, _utc(2026, 12, 4, 22, 30)) == ("2026-12-07", "cycle")


async def test_skip_mid_cycle_same_day_and_overnight_targets_off_only(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    # Same-day paired 18:00 -> 22:00 on Friday
    same_day = normalize_schedule(
        {"days": ["fri"], "time": "18:00", "has_off_time": True, "off_time": "22:00"}
    )
    assert compute_skip_target(hass, same_day, _utc(2026, 12, 4, 19, 0)) == (
        "2026-12-04",
        "off_only",
    )

    # Overnight paired 22:00 -> 02:00 on Friday (Fri 22:00 -> Sat 02:00)
    overnight = normalize_schedule(
        {"days": ["fri"], "time": "22:00", "has_off_time": True, "off_time": "02:00"}
    )
    # Part 1: Friday 23:00 (after start) -> off_only on Saturday 2026-12-05
    assert compute_skip_target(hass, overnight, _utc(2026, 12, 4, 23, 0)) == (
        "2026-12-05",
        "off_only",
    )
    # Part 2: Saturday 01:00 (yesterday was Friday, before 02:00) -> off_only on Saturday 2026-12-05
    assert compute_skip_target(hass, overnight, _utc(2026, 12, 5, 1, 0)) == (
        "2026-12-05",
        "off_only",
    )
    # After Saturday 02:00 -> next Friday 2026-12-11 cycle
    assert compute_skip_target(hass, overnight, _utc(2026, 12, 5, 2, 0)) == (
        "2026-12-11",
        "cycle",
    )


async def test_skip_matching_and_auto_clear(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    sched = normalize_schedule(
        {
            "days": ["fri"],
            "time": "22:00",
            "has_off_time": True,
            "off_time": "02:00",
            "skip_date": "2026-12-04",
            "skip_mode": "cycle",
        }
    )
    assert is_start_skipped(sched, date(2026, 12, 4)) is True
    assert is_start_skipped(sched, date(2026, 12, 5)) is False
    assert is_off_skipped(sched, date(2026, 12, 5), is_overnight=True) is True
    assert is_off_skipped(sched, date(2026, 12, 4), is_overnight=False) is True

    # During skipped overnight cycle (Sat 01:59 and Sat 02:00) -> not yet cleared
    assert should_clear_skip(hass, sched, _utc(2026, 12, 5, 1, 59)) is False
    assert should_clear_skip(hass, sched, _utc(2026, 12, 5, 2, 0)) is False
    # Strictly after Sat 02:00 -> auto-clears!
    assert should_clear_skip(hass, sched, _utc(2026, 12, 5, 2, 1)) is True


def test_preserve_skip_on_save_rules() -> None:
    old = normalize_schedule(
        {
            "days": ["mon", "tue"],
            "has_off_time": True,
            "off_time": "22:00",
            "skip_date": "2026-12-07",
            "skip_mode": "off_only",
        }
    )
    # Same days + Auto-Off -> preserved
    assert preserve_skip_on_save(
        old, normalize_schedule({"days": ["mon", "tue"], "has_off_time": True, "off_time": "22:30"})
    ) == ("2026-12-07", "off_only")
    # Removed Auto-Off -> cleared for off_only
    assert preserve_skip_on_save(
        old, normalize_schedule({"days": ["mon", "tue"], "has_off_time": False})
    ) == ("", "")
    # Changed days -> cleared
    assert preserve_skip_on_save(
        old, normalize_schedule({"days": ["mon"], "has_off_time": True, "off_time": "22:00"})
    ) == ("", "")
    # Disabled -> cleared
    assert preserve_skip_on_save(
        old,
        normalize_schedule(
            {"enabled": False, "days": ["mon", "tue"], "has_off_time": True, "off_time": "22:00"}
        ),
    ) == ("", "")


async def test_override_target_cycle_early_late_past_and_mid_cycle_midnight(
    hass: HomeAssistant,
) -> None:
    await hass.config.async_set_time_zone("UTC")
    morning = normalize_schedule(
        {
            "days": ["fri", "sat"],
            "time": "07:00",
            "has_off_time": True,
            "off_time": "08:30",
        }
    )
    # Friday 22:00 -> next cycle is Saturday 2026-12-05; lie-in to 08:30 preserves 90m duration -> 10:00
    ov = build_override_target(hass, morning, _utc(2026, 12, 4, 22, 0), start_time="08:30")
    assert ov == {
        "for_date": "2026-12-05",
        "mode": "cycle",
        "start_date": "2026-12-05",
        "start_time": "08:30",
        "off_date": "2026-12-05",
        "off_time": "10:00",
    }

    # Explicit off_time overrides auto-duration
    ov_custom = build_override_target(
        hass, morning, _utc(2026, 12, 4, 22, 0), start_time="08:00", off_time="08:30"
    )
    assert ov_custom["off_time"] == "08:30"

    # Moving earlier on tomorrow's cycle (07:00 -> 06:15) is valid
    ov_early = build_override_target(
        hass, morning, _utc(2026, 12, 4, 22, 0), start_time="06:15", off_time="07:45"
    )
    assert ov_early["start_date"] == "2026-12-05"
    assert ov_early["start_time"] == "06:15"

    # Past time on today's cycle is rejected
    with pytest.raises(ValueError, match="already passed"):
        build_override_target(hass, morning, _utc(2026, 12, 5, 6, 40), start_time="06:30")

    # Mid-cycle Auto-Off push across midnight (Fri 17:30 -> 22:30, at 21:45 push to 00:30 Sat)
    evening = normalize_schedule(
        {
            "days": ["fri", "sat"],
            "time": "17:30",
            "has_off_time": True,
            "off_time": "22:30",
        }
    )
    ov_late = build_override_target(hass, evening, _utc(2026, 12, 4, 21, 45), off_time="00:30")
    assert ov_late == {
        "for_date": "2026-12-04",
        "mode": "off_only",
        "start_date": "",
        "start_time": "",
        "off_date": "2026-12-05",
        "off_time": "00:30",
    }


async def test_override_auto_clear_and_save_preservation(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    # Early move (normal 07:00, moved earlier to 06:15) MUST NOT clear until strictly after 07:00!
    early_sched = normalize_schedule(
        {
            "days": ["sat"],
            "time": "07:00",
            "has_off_time": False,
            "next_override": {
                "for_date": "2026-12-05",
                "mode": "cycle",
                "start_date": "2026-12-05",
                "start_time": "06:15",
                "off_date": "",
                "off_time": "",
            },
        }
    )
    assert is_start_suppressed_by_override(early_sched, date(2026, 12, 5)) is True
    assert is_off_suppressed_by_override(early_sched, date(2026, 12, 5), is_overnight=False) is True
    assert should_clear_override(hass, early_sched, _utc(2026, 12, 5, 6, 16)) is False
    assert should_clear_override(hass, early_sched, _utc(2026, 12, 5, 7, 0)) is False
    assert should_clear_override(hass, early_sched, _utc(2026, 12, 5, 7, 1)) is True

    # Editing brightness preserves override; editing permanent time clears it
    assert (
        preserve_override_on_save(
            early_sched,
            normalize_schedule({"days": ["sat"], "time": "07:00", "brightness": 50}),
        )
        is not None
    )
    assert (
        preserve_override_on_save(
            early_sched,
            normalize_schedule({"days": ["sat"], "time": "07:30"}),
        )
        is None
    )


async def test_override_target_explicit_future_for_date_and_validation(
    hass: HomeAssistant,
) -> None:
    await hass.config.async_set_time_zone("UTC")
    morning = normalize_schedule(
        {
            "days": ["mon", "tue", "wed", "thu", "fri"],
            "time": "07:00",
            "has_off_time": True,
            "off_time": "08:30",
        }
    )
    # Monday 2026-12-07 10:00 -> plan ahead for Thursday 2026-12-10
    ov = build_override_target(
        hass,
        morning,
        _utc(2026, 12, 7, 10, 0),
        start_time="08:15",
        off_time="09:45",
        for_date="2026-12-10",
    )
    assert ov == {
        "for_date": "2026-12-10",
        "mode": "cycle",
        "start_date": "2026-12-10",
        "start_time": "08:15",
        "off_date": "2026-12-10",
        "off_time": "09:45",
    }

    # Invalid for_date: unscheduled weekday (Saturday 2026-12-12)
    with pytest.raises(ValueError, match="does not run"):
        build_override_target(
            hass,
            morning,
            _utc(2026, 12, 7, 10, 0),
            start_time="08:15",
            for_date="2026-12-12",
        )

    # Invalid for_date: in the past or > 7 days ahead
    with pytest.raises(ValueError, match="within the next 7 days"):
        build_override_target(
            hass,
            morning,
            _utc(2026, 12, 7, 10, 0),
            start_time="08:15",
            for_date="2026-12-06",
        )
    with pytest.raises(ValueError, match="within the next 7 days"):
        build_override_target(
            hass,
            morning,
            _utc(2026, 12, 7, 10, 0),
            start_time="08:15",
            for_date="2026-12-15",
        )

    # Today while mid-cycle resolves off_only cleanly
    ov_mid = build_override_target(
        hass,
        morning,
        _utc(2026, 12, 7, 7, 30),
        off_time="09:15",
        for_date="2026-12-07",
    )
    assert ov_mid == {
        "for_date": "2026-12-07",
        "mode": "off_only",
        "start_date": "",
        "start_time": "",
        "off_date": "2026-12-07",
        "off_time": "09:15",
    }
