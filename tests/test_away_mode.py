"""Comprehensive non-live simulations for Away Mode (jitter + schedule-aware activity)."""

from __future__ import annotations

import random
from datetime import UTC, date, datetime, timedelta
from typing import Any

from homeassistant.components.light import ColorMode, LightEntityFeature
from homeassistant.const import STATE_OFF, STATE_ON, STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant, ServiceCall
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.schedule_studio.away_mode import (
    AwayActivitySimulator,
    compute_away_jitter_minutes,
    resolve_effective_schedule_times,
)
from custom_components.schedule_studio.const import (
    AWAY_START_TIME,
    AWAY_STAY_NORMAL,
    CONF_EXPOSE_SCHEDULE_SWITCHES,
    CONF_NON_ADMIN_ROLE,
    CONF_SHADOW_MODE,
    CONF_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    NAME,
    ROLE_TOGGLE_SKIP_ONLY,
)
from custom_components.schedule_studio.fade_engine import FadeEngine
from custom_components.schedule_studio.rescue import FadeRescueManager
from custom_components.schedule_studio.scheduler import ScheduleStudioScheduler
from custom_components.schedule_studio.store import ScheduleStore


def _utc(y: int, m: int, d: int, hh: int, mm: int) -> datetime:
    return datetime(y, m, d, hh, mm, tzinfo=UTC)


def _register_stateful_devices(
    hass: HomeAssistant,
) -> list[tuple[str, str, dict[str, Any]]]:
    """Register mock light/switch services that mutate HA state faithfully."""
    calls: list[tuple[str, str, dict[str, Any]]] = []

    async def _handler(call: ServiceCall) -> None:
        data = dict(call.data)
        calls.append((call.domain, call.service, data))
        eid = data["entity_id"]
        prev = hass.states.get(eid)
        attrs = dict(prev.attributes) if prev else {}
        if call.service == "turn_on":
            if "brightness_pct" in data:
                attrs["brightness"] = round((float(data["brightness_pct"]) / 100.0) * 255)
            if "color_temp_kelvin" in data:
                attrs["color_temp_kelvin"] = int(data["color_temp_kelvin"])
                attrs["color_mode"] = ColorMode.COLOR_TEMP
            hass.states.async_set(eid, STATE_ON, attrs)
        else:
            attrs.pop("brightness", None)
            hass.states.async_set(eid, STATE_OFF, attrs)

    for dom in ("light", "switch"):
        for svc in ("turn_on", "turn_off"):
            hass.services.async_register(dom, svc, _handler)
    return calls


def _set_tunable_light(
    hass: HomeAssistant,
    eid: str,
    state: str = STATE_OFF,
    *,
    brightness_pct: int | None = None,
    kelvin: int | None = None,
    min_k: int = 2000,
    max_k: int = 6500,
) -> None:
    attrs: dict[str, Any] = {
        "supported_color_modes": [ColorMode.COLOR_TEMP],
        "supported_features": LightEntityFeature.TRANSITION,
        "min_color_temp_kelvin": min_k,
        "max_color_temp_kelvin": max_k,
    }
    if state == STATE_ON:
        if brightness_pct is not None:
            attrs["brightness"] = round((brightness_pct / 100.0) * 255)
        if kelvin is not None:
            attrs["color_temp_kelvin"] = kelvin
            attrs["color_mode"] = ColorMode.COLOR_TEMP
    hass.states.async_set(eid, state, attrs)


async def test_jitter_independence_determinism_and_full_day_single_fire(
    hass: HomeAssistant,
) -> None:
    """Scenario 1: Per-schedule & per-leg independence across 7 days + restart-safe single fire."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.living", STATE_OFF)
    _set_tunable_light(hass, "light.hall", STATE_OFF)
    _set_tunable_light(hass, "light.porch", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "randomize_enabled": True,
                "randomize_window_min": 30,
                "seed": "sim-seed-01",
            }
        }
    )

    sched_ids = ("sched_a", "sched_b", "sched_c")
    unique_triples: set[tuple[int, int, int]] = set()
    start_vs_off_diffs = 0
    for day_offset in range(7):
        d = date(2026, 12, 7) + timedelta(days=day_offset)
        offsets = tuple(
            compute_away_jitter_minutes(store.settings, sid, "start", d) for sid in sched_ids
        )
        assert all(-30 <= o <= 30 for o in offsets)
        assert len(set(offsets)) > 1, "Schedules must not all receive the same offset"
        unique_triples.add(offsets)
        off_a = compute_away_jitter_minutes(store.settings, "sched_a", "off", d)
        if off_a != offsets[0]:
            start_vs_off_diffs += 1
    assert len(unique_triples) >= 6, "Offsets should vary day-to-day"
    assert start_vs_off_diffs >= 5, "Start and Auto-Off legs should have independent offsets"

    # Full 24h minute-by-minute simulation with a mid-day simulated restart: zero double fires
    await store.async_upsert_schedule(
        {
            "id": "sched_a",
            "name": "Evening Living",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "18:00",
            "has_off_time": True,
            "off_trigger_type": "time",
            "off_time": "22:00",
            "action": "on",
            "fade_type": "fast",
            "entities": ["light.living"],
        }
    )
    start_res, off_res, s_jit, o_jit = resolve_effective_schedule_times(
        hass, store.get_schedule("sched_a") or {}, date(2026, 12, 7), store.settings
    )
    assert off_res is not None
    assert -30 <= s_jit <= 30 and -30 <= o_jit <= 30

    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    # Run morning -> 20:00, then "restart" scheduler (fresh instance + reloaded store), run to 23:59
    for minute in range(0, 20 * 60):
        await scheduler.async_handle_tick(_utc(2026, 12, 7, minute // 60, minute % 60))

    store_reloaded = ScheduleStore(hass)
    await store_reloaded.async_load()
    scheduler2 = ScheduleStudioScheduler(
        hass, store_reloaded, FadeEngine(hass, FadeRescueManager(hass, store_reloaded))
    )
    for minute in range(20 * 60, 24 * 60):
        await scheduler2.async_handle_tick(_utc(2026, 12, 7, minute // 60, minute % 60))

    # Exactly 1 start (turn_on) and 1 off (turn_off), matching resolved jittered times
    turn_ons = [c for c in calls if c[1] == "turn_on"]
    turn_offs = [c for c in calls if c[1] == "turn_off"]
    assert len(turn_ons) == 1 and len(turn_offs) == 1
    assert len(store_reloaded.run_log) == 2
    assert store_reloaded.run_log[0]["away_jitter_min"] == o_jit
    assert store_reloaded.run_log[1]["away_jitter_min"] == s_jit


async def test_jitter_boundary_clamping_and_anti_inversion(hass: HomeAssistant) -> None:
    """Scenarios 2 & 3: Clamping within [00:00, 23:59] and short-pair anti-inversion over 30 days."""
    await hass.config.async_set_time_zone("UTC")
    settings = {
        "away_mode": {
            "enabled": True,
            "randomize_enabled": True,
            "randomize_window_min": 60,
            "seed": "clamp-seed",
        }
    }
    early = {
        "id": "early",
        "trigger_type": "time",
        "time": "00:05",
        "action": "on",
        "has_off_time": False,
    }
    late = {
        "id": "late",
        "trigger_type": "time",
        "time": "23:55",
        "action": "off",
        "has_off_time": False,
    }
    short_pair = {
        "id": "short_pair",
        "trigger_type": "time",
        "time": "18:00",
        "action": "on",
        "has_off_time": True,
        "off_trigger_type": "time",
        "off_time": "18:20",
    }

    for day_offset in range(30):
        d = date(2026, 12, 1) + timedelta(days=day_offset)
        s_early, _, _, _ = resolve_effective_schedule_times(hass, early, d, settings)
        s_late, _, _, _ = resolve_effective_schedule_times(hass, late, d, settings)
        s_pair, o_pair, _, _ = resolve_effective_schedule_times(hass, short_pair, d, settings)

        assert 0 <= s_early.minutes <= 65
        assert 1375 <= s_late.minutes <= 1439
        assert o_pair is not None
        assert o_pair.minutes >= s_pair.minutes + 5, (
            f"Inverted on {d}: start={s_pair.hhmm}, off={o_pair.hhmm}"
        )


async def test_jitter_exclusions_one_offs_and_move_once_bypass(hass: HomeAssistant) -> None:
    """Scenario 4: Excluded schedules, One-Offs, and Move Once overrides stay exact."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.exact", STATE_OFF)
    _set_tunable_light(hass, "light.moved", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "randomize_enabled": True,
                "randomize_window_min": 45,
                "excluded_schedule_ids": ["exact_sched"],
                "seed": "excl-seed",
            }
        }
    )

    exact_sched = await store.async_upsert_schedule(
        {
            "id": "exact_sched",
            "name": "Exact Porch",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "19:00",
            "action": "on",
            "fade_type": "fast",
            "entities": ["light.exact"],
        }
    )
    one_off = await store.async_upsert_schedule(
        {
            "id": "oneoff_exact",
            "name": "Guest One-Off",
            "is_one_off": True,
            "one_off_date": "2026-12-07",
            "trigger_type": "time",
            "time": "19:15",
            "action": "on",
            "fade_type": "fast",
            "entities": ["light.exact"],
        }
    )
    moved_sched = await store.async_upsert_schedule(
        {
            "id": "moved_sched",
            "name": "Morning Lamp",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "07:00",
            "action": "on",
            "fade_type": "fast",
            "entities": ["light.moved"],
        }
    )

    s_ex, _, j_ex, _ = resolve_effective_schedule_times(
        hass, exact_sched, date(2026, 12, 7), store.settings
    )
    s_oo, _, j_oo, _ = resolve_effective_schedule_times(
        hass, one_off, date(2026, 12, 7), store.settings
    )
    assert s_ex.hhmm == "19:00" and j_ex == 0
    assert s_oo.hhmm == "19:15" and j_oo == 0

    # Apply Move Once override to 08:30 on moved_sched — fires ONLY at 08:30, NOT at jittered time
    await store.async_set_override(
        moved_sched["id"],
        {
            "for_date": "2026-12-07",
            "mode": "cycle",
            "start_date": "2026-12-07",
            "start_time": "08:30",
            "off_date": "",
            "off_time": "",
        },
    )
    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, FadeRescueManager(hass, store))
    )
    for minute in range(6 * 60, 10 * 60):
        await scheduler.async_handle_tick(_utc(2026, 12, 7, minute // 60, minute % 60))

    assert len(calls) == 1
    assert calls[0][2]["entity_id"] == "light.moved"
    assert store.run_log[0]["overridden"] is True
    assert store.run_log[0]["timestamp"].startswith("2026-12-07T08:30")


async def test_full_evening_activity_simulation_realistic_stays_and_clean_restore(
    hass: HomeAssistant,
) -> None:
    """Scenario 5: Minute-by-minute 18:30 -> 23:00 simulation with 3 OFF lights."""
    await hass.config.async_set_time_zone("UTC")
    _register_stateful_devices(hass)
    pool = ["light.lounge", "light.kitchen", "light.study"]
    for eid in pool:
        _set_tunable_light(hass, eid, STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "randomize_enabled": False,
                "activity_enabled": True,
                "activity_start_type": AWAY_START_TIME,
                "activity_start_time": "18:30",
                "activity_end_time": "23:00",
                "activity_stay_preset": AWAY_STAY_NORMAL,
                "activity_entities": pool,
            }
        }
    )

    sim = AwayActivitySimulator(hass, store, rng=random.Random(42))
    stay_starts: dict[str, datetime] = {}
    completed_stays: list[tuple[str, int]] = []
    start_times: list[datetime] = []
    max_seen_concurrent = 0

    t = _utc(2026, 12, 7, 18, 25)
    end = _utc(2026, 12, 7, 23, 5)
    while t <= end:
        prev_active = set(sim.active_entities)
        await sim.async_tick(t)
        cur_active = set(sim.active_entities)
        max_seen_concurrent = max(max_seen_concurrent, len(cur_active))

        for started in cur_active - prev_active:
            stay_starts[started] = t
            start_times.append(t)
        for ended in prev_active - cur_active:
            dur = int((t - stay_starts.pop(ended)).total_seconds() // 60)
            completed_stays.append((ended, dur))
        t += timedelta(minutes=1)

    # Every stay is a natural room visit (20-45m), never brief flickers or tiny tail blips
    assert len(completed_stays) >= 5
    for eid, dur in completed_stays:
        assert 20 <= dur <= 45, f"Unnatural stay duration {dur}m on {eid}"

    # Concurrent stays bounded to <= 2 and inter-start gaps >= 10m
    assert max_seen_concurrent <= 2
    for prev_t, next_t in zip(start_times, start_times[1:], strict=False):
        gap = int((next_t - prev_t).total_seconds() // 60)
        assert gap >= 10, f"Stays started too close together ({gap}m gap)"

    # All lights returned to OFF baseline at 23:00 and persisted away_sim cleared
    assert sim.active_entities == []
    assert store.away_sim["lamps"] == {}
    for eid in pool:
        assert hass.states.get(eid).state == STATE_OFF


async def test_initially_on_light_restores_exact_brightness_and_kelvin(
    hass: HomeAssistant,
) -> None:
    """Scenario 6: Initially-ON light (70% / 2600K) flips OFF for a stay, then restores losslessly."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.hall", STATE_ON, brightness_pct=70, kelvin=2600)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "activity_enabled": True,
                "activity_start_type": AWAY_START_TIME,
                "activity_start_time": "19:00",
                "activity_end_time": "22:00",
                "activity_stay_preset": AWAY_STAY_NORMAL,
                "activity_entities": ["light.hall"],
            }
        }
    )

    sim = AwayActivitySimulator(hass, store, rng=random.Random(7))
    # First tick flips initially-ON lamp OFF
    await sim.async_tick(_utc(2026, 12, 7, 19, 0))
    assert hass.states.get("light.hall").state == STATE_OFF
    assert sim.active_entities == ["light.hall"]

    # Advance through end of stay (<= 45 min later)
    for m in range(1, 50):
        await sim.async_tick(_utc(2026, 12, 7, 19, 0) + timedelta(minutes=m))
        if not sim.active_entities:
            break

    assert sim.active_entities == []
    st = hass.states.get("light.hall")
    assert st.state == STATE_ON
    restore_calls = [c for c in calls if c[1] == "turn_on"]
    assert restore_calls[-1][2]["brightness_pct"] == 70
    assert restore_calls[-1][2]["color_temp_kelvin"] == 2600


async def test_schedule_handoff_on_and_bedtime_off_settled_guard(hass: HomeAssistant) -> None:
    """Scenarios 7, 8, 9: Real schedule ON keeps light ON at window end; Bedtime OFF settles it;
    daytime pre-window OFF does NOT pre-settle evening window."""
    await hass.config.async_set_time_zone("UTC")
    _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.porch", STATE_OFF)
    _set_tunable_light(hass, "light.bedroom", STATE_ON, brightness_pct=60, kelvin=2700)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "randomize_enabled": False,
                "activity_enabled": True,
                "activity_start_type": AWAY_START_TIME,
                "activity_start_time": "18:30",
                "activity_end_time": "23:00",
                "activity_stay_preset": AWAY_STAY_NORMAL,
                "activity_entities": ["light.porch", "light.bedroom"],
            }
        }
    )

    # Daytime schedule turns porch OFF at 15:00 (BEFORE evening window)
    await store.async_upsert_schedule(
        {
            "id": "daytime_off",
            "name": "Daytime Porch Off",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "15:00",
            "action": "off",
            "fade_type": "fast",
            "entities": ["light.porch"],
        }
    )
    # Evening schedule turns porch ON at 19:30 (INSIDE window, no Auto-Off)
    await store.async_upsert_schedule(
        {
            "id": "porch_on",
            "name": "Porch Evening On",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "19:30",
            "action": "on",
            "brightness": 85,
            "color_temp": 2800,
            "fade_type": "fast",
            "entities": ["light.porch"],
        }
    )
    # Bedtime schedule turns bedroom OFF at 21:30 (INSIDE window)
    await store.async_upsert_schedule(
        {
            "id": "bedtime_off",
            "name": "Bedroom Bedtime Off",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "21:30",
            "action": "off",
            "fade_type": "fast",
            "entities": ["light.bedroom"],
        }
    )

    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, FadeRescueManager(hass, store))
    )
    scheduler.away_sim._rng = random.Random(11)

    # Run daytime schedule at 15:00 -> must NOT settle light.porch for evening!
    await scheduler.async_handle_tick(_utc(2026, 12, 7, 15, 0))
    assert store.away_sim["lamps"] == {}

    # Run full evening 18:30 -> 23:05
    bedroom_re_on_after_bedtime = False
    t = _utc(2026, 12, 7, 18, 30)
    while t <= _utc(2026, 12, 7, 23, 5):
        await scheduler.async_handle_tick(t)
        if t > _utc(2026, 12, 7, 21, 30) and hass.states.get("light.bedroom").state == STATE_ON:
            bedroom_re_on_after_bedtime = True
        t += timedelta(minutes=1)

    assert not bedroom_re_on_after_bedtime, "Bedroom popped back ON after Bedtime Off!"
    # At 23:05: porch MUST remain ON (scheduled ON at 19:30), bedroom MUST remain OFF
    assert hass.states.get("light.porch").state == STATE_ON
    assert hass.states.get("light.bedroom").state == STATE_OFF
    assert scheduler.away_sim.active_entities == []


async def test_overnight_window_spans_midnight_and_restores_at_end(hass: HomeAssistant) -> None:
    """Scenario 10: Overnight activity window (20:00 -> 01:00) works cleanly across midnight."""
    await hass.config.async_set_time_zone("UTC")
    _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.den", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "activity_enabled": True,
                "activity_start_type": AWAY_START_TIME,
                "activity_start_time": "20:00",
                "activity_end_time": "01:00",
                "activity_stay_preset": AWAY_STAY_NORMAL,
                "activity_entities": ["light.den"],
            }
        }
    )

    sim = AwayActivitySimulator(hass, store, rng=random.Random(3))
    saw_active_after_midnight = False
    t = _utc(2026, 12, 7, 20, 0)
    while t <= _utc(2026, 12, 8, 1, 5):
        await sim.async_tick(t)
        if t.date() == date(2026, 12, 8) and t < _utc(2026, 12, 8, 1, 0) and sim.active_entities:
            saw_active_after_midnight = True
        t += timedelta(minutes=1)

    assert saw_active_after_midnight
    assert sim.active_entities == []
    assert hass.states.get("light.den").state == STATE_OFF


async def test_early_homecoming_and_restart_crash_recovery(hass: HomeAssistant) -> None:
    """Scenarios 11 & 12: Turning Away Mode off early + HA restart mid-window & post-window."""
    await hass.config.async_set_time_zone("UTC")
    _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.a", STATE_OFF)
    _set_tunable_light(hass, "light.b", STATE_ON, brightness_pct=55, kelvin=2400)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "activity_enabled": True,
                "activity_start_type": AWAY_START_TIME,
                "activity_start_time": "19:00",
                "activity_end_time": "23:00",
                "activity_stay_preset": AWAY_STAY_NORMAL,
                "activity_entities": ["light.a", "light.b"],
            }
        }
    )

    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, FadeRescueManager(hass, store))
    )
    scheduler.away_sim._rng = random.Random(5)
    await scheduler.async_handle_tick(_utc(2026, 12, 7, 19, 0))
    assert len(scheduler.away_sim.active_entities) == 1
    first_flipped = scheduler.away_sim.active_entities[0]

    # Scenario 11: Early homecoming turns Away Mode OFF immediately -> restores flipped lamp
    await scheduler.async_set_away_mode(False)
    assert scheduler.away_sim.active_entities == []
    assert hass.states.get("light.a").state == STATE_OFF
    assert hass.states.get("light.b").state == STATE_ON
    assert first_flipped in ("light.a", "light.b")

    # Scenario 12: Turn back ON, flip a lamp, simulate HA crash & restart AFTER window close (23:30)
    await scheduler.async_set_away_mode(True)
    await scheduler.async_handle_tick(_utc(2026, 12, 7, 20, 0))
    assert len(scheduler.away_sim.active_entities) == 1

    # Fresh store + scheduler simulates full HA reboot at 23:30
    restarted_store = ScheduleStore(hass)
    await restarted_store.async_load()
    restarted_sched = ScheduleStudioScheduler(
        hass, restarted_store, FadeEngine(hass, FadeRescueManager(hass, restarted_store))
    )
    assert len(restarted_sched.away_sim.active_entities) == 1
    await restarted_sched.away_sim.async_tick(_utc(2026, 12, 7, 23, 30))
    assert restarted_sched.away_sim.active_entities == []
    assert hass.states.get("light.a").state == STATE_OFF
    assert hass.states.get("light.b").state == STATE_ON


async def test_shadow_mode_hardware_caps_active_fade_and_offline_safety(
    hass: HomeAssistant,
) -> None:
    """Scenarios 13 & 14: Shadow mode, onoff/switch caps, Kelvin clamp, active fade & offline skip."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_stateful_devices(hass)

    hass.states.async_set("switch.fan_plug", STATE_OFF)
    hass.states.async_set(
        "light.onoff_lamp", STATE_OFF, {"supported_color_modes": [ColorMode.ONOFF]}
    )
    _set_tunable_light(hass, "light.narrow_k", STATE_OFF, min_k=2200, max_k=4000)
    _set_tunable_light(hass, "light.fading_lamp", STATE_OFF)
    hass.states.async_set("light.offline_lamp", STATE_UNAVAILABLE)

    store = ScheduleStore(hass)
    await store.async_load()
    await store.async_update_settings(
        {
            "presets": {"cosy": 2000, "warm": 1800, "neutral": 4000, "daylight": 5000},
            "away_mode": {
                "enabled": True,
                "activity_enabled": True,
                "activity_start_type": AWAY_START_TIME,
                "activity_start_time": "19:00",
                "activity_end_time": "23:00",
                "activity_stay_preset": AWAY_STAY_NORMAL,
                "activity_entities": [
                    "switch.fan_plug",
                    "light.onoff_lamp",
                    "light.narrow_k",
                    "light.fading_lamp",
                    "light.offline_lamp",
                ],
            },
        }
    )

    # 13: Shadow Mode logs without touching any hardware
    shadow_sim = AwayActivitySimulator(
        hass, store, is_shadow_mode=lambda: True, rng=random.Random(1)
    )
    await shadow_sim.async_tick(_utc(2026, 12, 7, 19, 0))
    assert calls == []
    assert store.run_log[0]["shadow"] is True
    assert store.run_log[0]["away_sim"] is True
    await shadow_sim.async_restore_all(_utc(2026, 12, 7, 19, 5))
    assert calls == []

    # 14: Non-shadow mode — fading_lamp and offline_lamp are skipped; switch/onoff/narrow_k safe
    live_sim = AwayActivitySimulator(
        hass,
        store,
        get_active_fade_entities=lambda: {"light.fading_lamp"},
        rng=random.Random(2),
    )
    t = _utc(2026, 12, 7, 19, 0)
    while t <= _utc(2026, 12, 7, 23, 0):
        await live_sim.async_tick(t)
        t += timedelta(minutes=1)

    called_eids = {c[2]["entity_id"] for c in calls}
    assert "light.fading_lamp" not in called_eids
    assert "light.offline_lamp" not in called_eids
    assert {"switch.fan_plug", "light.onoff_lamp", "light.narrow_k"}.issubset(called_eids)

    for _domain, service, data in calls:
        eid = data["entity_id"]
        if eid in ("switch.fan_plug", "light.onoff_lamp"):
            assert "brightness_pct" not in data
            assert "color_temp_kelvin" not in data
        if eid == "light.narrow_k" and service == "turn_on":
            # Warm preset was 1800K -> must clamp to bulb min 2200K!
            assert data["color_temp_kelvin"] == 2200


async def test_away_mode_switch_entity_and_non_admin_ws_permissions(
    hass: HomeAssistant, hass_ws_client: Any
) -> None:
    """Scenario 15: switch.schedule_studio_away_mode + non-admin WS toggle vs Admin-only config."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title=NAME,
        unique_id=DOMAIN,
        data={},
        options={
            CONF_SHOW_SIDEBAR_PANEL: False,
            CONF_EXPOSE_SCHEDULE_SWITCHES: False,  # Away Mode switch MUST still exist!
            CONF_NON_ADMIN_ROLE: ROLE_TOGGLE_SKIP_ONLY,
            CONF_SHADOW_MODE: False,
        },
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    # Away Mode switch is always registered and starts OFF
    sw_state = hass.states.get("switch.schedule_studio_away_mode")
    assert sw_state is not None
    assert sw_state.state == STATE_OFF

    # Turning on via native HA switch service updates store & state
    await hass.services.async_call(
        "switch", "turn_on", {"entity_id": "switch.schedule_studio_away_mode"}, blocking=True
    )
    await hass.async_block_till_done()
    assert hass.states.get("switch.schedule_studio_away_mode").state == STATE_ON
    assert entry.runtime_data.store.settings["away_mode"]["enabled"] is True

    # Non-admin user (even in toggle_skip_only) can toggle Away Mode via WS, NOT update_settings
    user = await hass.auth.async_create_user("Guest", group_ids=["system-users"])
    rtok = await hass.auth.async_create_refresh_token(user, client_id="http://test")
    ws = await hass_ws_client(hass, access_token=hass.auth.async_create_access_token(rtok))

    await ws.send_json_auto_id({"type": f"{DOMAIN}/set_away_mode", "enabled": False})
    res = await ws.receive_json()
    assert res["success"] is True
    assert res["result"]["settings"]["away_mode"]["enabled"] is False
    assert hass.states.get("switch.schedule_studio_away_mode").state == STATE_OFF

    await ws.send_json_auto_id(
        {
            "type": f"{DOMAIN}/update_settings",
            "settings": {"away_mode": {"randomize_window_min": 60}},
        }
    )
    denied = await ws.receive_json()
    assert denied["success"] is False
    assert denied["error"]["code"] == "unauthorized"


async def test_skip_next_and_move_once_honor_away_mode_jitter(hass: HomeAssistant) -> None:
    """Regression (#2): Skip Next and Move Once stay valid until jittered fire time passes."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_stateful_devices(hass)
    _set_tunable_light(hass, "light.lounge", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    # Seed 'demo-away-2026' shifts id 'lounge' on 2026-12-07 by +24m (18:00 -> 18:24)
    await store.async_update_settings(
        {
            "away_mode": {
                "enabled": True,
                "randomize_enabled": True,
                "randomize_window_min": 30,
                "seed": "demo-away-2026",
            }
        }
    )
    await store.async_upsert_schedule(
        {
            "id": "lounge",
            "name": "Evening Lounge",
            "days": ["mon", "tue"],
            "trigger_type": "time",
            "time": "18:00",
            "action": "on",
            "fade_type": "fast",
            "entities": ["light.lounge"],
        }
    )
    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, FadeRescueManager(hass, store))
    )

    # 1. Click Skip Next at 18:10 (after base 18:00, BEFORE jittered 18:24) -> MUST skip today!
    skipped = await scheduler.async_skip_next("lounge", now=_utc(2026, 12, 7, 18, 10))
    assert skipped["skip_date"] == "2026-12-07"
    assert skipped["skip_mode"] == "cycle"

    # Tick through 18:11..18:30 -> skip MUST NOT clear early, light MUST NOT turn on!
    for m in range(11, 31):
        await scheduler.async_handle_tick(_utc(2026, 12, 7, 18, m))
    assert calls == []
    assert store.get_schedule("lounge")["skip_date"] == ""  # auto-cleared at 18:24

    # 2. Move Once earlier to 17:30 -> MUST NOT clear at 18:01 and MUST NOT double-fire at 18:24!
    await scheduler.async_override_next("lounge", start_time="17:30", now=_utc(2026, 12, 7, 17, 0))
    for minute in range(17 * 60 + 25, 18 * 60 + 35):
        await scheduler.async_handle_tick(_utc(2026, 12, 7, minute // 60, minute % 60))

    assert len(calls) == 1
    assert store.run_log[0]["overridden"] is True
    assert store.run_log[0]["timestamp"].startswith("2026-12-07T17:30")
    assert store.get_schedule("lounge")["next_override"] is None
