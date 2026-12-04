"""Tests for sun_utils.py."""

from __future__ import annotations

from datetime import UTC, date, datetime
from unittest.mock import patch

from homeassistant.core import HomeAssistant

from custom_components.schedule_studio.sun_utils import (
    SunCache,
    SunTimes,
    resolve_schedule_off,
    resolve_schedule_start,
    resolve_trigger_time,
)


async def test_sun_cache_locks_daily_values_and_invalidates(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    target = date(2026, 12, 4)
    rise_dt = datetime(2026, 12, 4, 7, 45, tzinfo=UTC)
    set_dt = datetime(2026, 12, 4, 15, 55, tzinfo=UTC)

    with patch(
        "custom_components.schedule_studio.sun_utils.sun_helper.get_astral_event_date",
        side_effect=[rise_dt, set_dt],
    ) as mock_astral:
        cache = SunCache()
        first = cache.get_sun_times(hass, target)
        second = cache.get_sun_times(hass, target)
        assert first == second
        assert first.sunrise_min == 7 * 60 + 45
        assert first.sunset_min == 15 * 60 + 55
        assert first.source == "astral"
        assert mock_astral.call_count == 2

        cache.invalidate(target)
        assert target not in cache._cache


async def test_sun_cache_fallbacks_to_sun_entity_then_defaults(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    target = date(2026, 12, 4)

    hass.states.async_set(
        "sun.sun",
        "below_horizon",
        {
            "next_rising": "2026-12-05T07:50:00+00:00",
            "next_setting": "2026-12-05T16:10:00+00:00",
        },
    )
    with patch(
        "custom_components.schedule_studio.sun_utils.sun_helper.get_astral_event_date",
        return_value=None,
    ):
        times = SunCache().get_sun_times(hass, target)
        assert times.sunrise_min == 7 * 60 + 50
        assert times.sunset_min == 16 * 60 + 10
        assert times.source == "sun.sun"

    hass.states.async_remove("sun.sun")
    with patch(
        "custom_components.schedule_studio.sun_utils.sun_helper.get_astral_event_date",
        return_value=None,
    ):
        times = SunCache().get_sun_times(hass, target)
        assert times.sunrise_min == 7 * 60
        assert times.sunset_min == 18 * 60
        assert times.source == "fallback"


def test_resolve_trigger_time_offset_and_clamps() -> None:
    sun_times = SunTimes(date=date(2026, 12, 4), sunrise_min=450, sunset_min=960, source="astral")

    # Sunset 16:00 - 15m = 15:45, clamped by Not Before 16:00 -> 16:00
    res = resolve_trigger_time(
        trigger_type="sunset",
        time_str="18:00",
        sun_offset=-15,
        has_earliest=True,
        earliest_time="16:00",
        has_latest=True,
        latest_time="20:30",
        sun_times=sun_times,
    )
    assert res.hhmm == "16:00"
    assert res.clamped_by == "earliest"
    assert res.clamp_warning is False

    # Sunset 16:00 + 300m (clamped to +180m -> 19:00), clamped by Not After 18:30 -> 18:30
    res_late = resolve_trigger_time(
        trigger_type="sunset",
        time_str="18:00",
        sun_offset=300,
        has_earliest=False,
        earliest_time="",
        has_latest=True,
        latest_time="18:30",
        sun_times=sun_times,
    )
    assert res_late.hhmm == "18:30"
    assert res_late.clamped_by == "latest"

    # Inverted clamps (earliest > latest): ignore both and emit clamp_warning=True
    res_warn = resolve_trigger_time(
        trigger_type="sunset",
        time_str="18:00",
        sun_offset=-15,
        has_earliest=True,
        earliest_time="20:00",
        has_latest=True,
        latest_time="17:00",
        sun_times=sun_times,
    )
    assert res_warn.hhmm == "15:45"
    assert res_warn.clamp_warning is True
    assert res_warn.clamped_by == ""

    # Total clamping at day bounds [0, 1439]
    late_sun = SunTimes(date=date(2026, 6, 21), sunrise_min=60, sunset_min=1380, source="astral")
    assert (
        resolve_trigger_time(
            trigger_type="sunrise",
            time_str="",
            sun_offset=-180,
            has_earliest=False,
            earliest_time="",
            has_latest=False,
            latest_time="",
            sun_times=late_sun,
        ).minutes
        == 0
    )
    assert (
        resolve_trigger_time(
            trigger_type="sunset",
            time_str="",
            sun_offset=180,
            has_earliest=False,
            earliest_time="",
            has_latest=False,
            latest_time="",
            sun_times=late_sun,
        ).minutes
        == 1439
    )


def test_resolve_schedule_start_and_off(hass: HomeAssistant) -> None:
    sched = {
        "trigger_type": "time",
        "time": "17:30",
        "action": "on",
        "has_off_time": True,
        "off_trigger_type": "time",
        "off_time": "23:15",
    }
    assert resolve_schedule_start(hass, sched, date(2026, 12, 4)).hhmm == "17:30"
    off = resolve_schedule_off(hass, sched, date(2026, 12, 4))
    assert off is not None and off.hhmm == "23:15"

    sched_no_off = {**sched, "has_off_time": False}
    assert resolve_schedule_off(hass, sched_no_off, date(2026, 12, 4)) is None
