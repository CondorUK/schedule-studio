"""Tests for scheduler.py minute ticks, Shadow Mode, skips, and One-Off lifecycle."""

from __future__ import annotations

from datetime import UTC, date, datetime
from typing import Any
from unittest.mock import patch

from homeassistant.const import STATE_OFF, STATE_ON
from homeassistant.core import HomeAssistant, ServiceCall

from custom_components.schedule_studio.const import EVENT_TRIGGERED
from custom_components.schedule_studio.fade_engine import FadeEngine
from custom_components.schedule_studio.rescue import FadeRescueManager
from custom_components.schedule_studio.scheduler import ScheduleStudioScheduler
from custom_components.schedule_studio.store import ScheduleStore


def _utc(y: int, m: int, d: int, hh: int, mm: int) -> datetime:
    return datetime(y, m, d, hh, mm, tzinfo=UTC)


def _register_services(hass: HomeAssistant) -> list[tuple[str, str, dict[str, Any]]]:
    calls: list[tuple[str, str, dict[str, Any]]] = []

    async def _handler(call: ServiceCall) -> None:
        calls.append((call.domain, call.service, dict(call.data)))
        eid = call.data["entity_id"]
        hass.states.async_set(eid, STATE_ON if call.service == "turn_on" else STATE_OFF)

    for dom in ("light", "switch"):
        for svc in ("turn_on", "turn_off"):
            hass.services.async_register(dom, svc, _handler)
    return calls


async def test_one_off_dispatches_synchronously_before_retiring(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.lamp", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    fade_engine = FadeEngine(hass, rescue)
    scheduler = ScheduleStudioScheduler(hass, store, fade_engine)

    order: list[str] = []
    orig_dispatch = scheduler._async_dispatch_leg
    orig_delete = store.async_soft_delete_schedule

    async def _wrapped_dispatch(*args: Any, **kwargs: Any) -> Any:
        res = await orig_dispatch(*args, **kwargs)
        order.append("dispatched")
        return res

    async def _wrapped_delete(*args: Any, **kwargs: Any) -> Any:
        order.append("retired")
        return await orig_delete(*args, **kwargs)

    scheduler._async_dispatch_leg = _wrapped_dispatch  # type: ignore[method-assign]
    store.async_soft_delete_schedule = _wrapped_delete  # type: ignore[method-assign]

    await store.async_upsert_schedule(
        {
            "id": "oneoff_1",
            "name": "Guest Light",
            "is_one_off": True,
            "one_off_date": "2026-12-04",
            "trigger_type": "time",
            "time": "19:00",
            "action": "on",
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )

    await scheduler.async_handle_tick(_utc(2026, 12, 4, 19, 0))

    assert order == ["dispatched", "retired"]
    assert calls == [("switch", "turn_on", {"entity_id": "switch.lamp"})]
    assert store.get_schedule("oneoff_1") is None
    deleted = store.get_deleted_schedule("oneoff_1")
    assert deleted is not None
    assert deleted["deleted_reason"] == "Completed 4 Dec 19:00"


async def test_paired_overnight_one_off_stays_active_until_off_leg_completes(
    hass: HomeAssistant,
) -> None:
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.porch", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    await store.async_upsert_schedule(
        {
            "id": "pair_1",
            "name": "Overnight Porch",
            "is_one_off": True,
            "one_off_date": "2026-12-04",
            "trigger_type": "time",
            "time": "22:00",
            "has_off_time": True,
            "off_trigger_type": "time",
            "off_time": "01:30",
            "action": "on",
            "fade_type": "fast",
            "entities": ["switch.porch"],
        }
    )

    # Start leg at 22:00 fires, schedule remains active waiting for Auto-Off
    await scheduler.async_handle_tick(_utc(2026, 12, 4, 22, 0))
    assert calls[-1] == ("switch", "turn_on", {"entity_id": "switch.porch"})
    assert store.get_schedule("pair_1") is not None

    # Auto-Off leg at next day 01:30 fires AND retires One-Off
    await scheduler.async_handle_tick(_utc(2026, 12, 5, 1, 30))
    assert calls[-1] == ("switch", "turn_off", {"entity_id": "switch.porch"})
    assert store.get_schedule("pair_1") is None
    deleted = store.get_deleted_schedule("pair_1")
    assert deleted is not None
    assert deleted["deleted_reason"] == "Completed 5 Dec 01:30"


async def test_shadow_mode_logs_without_controlling_and_force_preview_overrides(
    hass: HomeAssistant,
) -> None:
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.lamp", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, rescue), is_shadow_mode=lambda: True
    )

    events: list[dict[str, Any]] = []
    hass.bus.async_listen(EVENT_TRIGGERED, lambda ev: events.append(dict(ev.data)))

    await store.async_upsert_schedule(
        {
            "id": "rec_1",
            "name": "Shadow Test",
            "days": ["fri"],
            "time": "18:00",
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )

    await scheduler.async_handle_tick(_utc(2026, 12, 4, 18, 0))
    await hass.async_block_till_done()
    assert calls == []
    assert store.run_log[0]["shadow"] is True
    assert events[0]["shadow_mode"] is True

    # force_preview=True executes physical devices even in Shadow Mode
    await scheduler.async_run_schedule("rec_1", force_preview=True)
    await hass.async_block_till_done()
    assert calls == [("switch", "turn_on", {"entity_id": "switch.lamp"})]
    assert store.run_log[0]["shadow"] is False
    assert store.run_log[0]["force_preview"] is True


async def test_skip_next_suppresses_execution_and_auto_clears(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.lamp", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    await store.async_upsert_schedule(
        {
            "id": "s_skip",
            "name": "Skip Me",
            "days": ["fri"],
            "time": "18:00",
            "has_off_time": True,
            "off_time": "20:00",
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )

    skipped = await scheduler.async_skip_next("s_skip", now=_utc(2026, 12, 4, 15, 0))
    assert skipped["skip_date"] == "2026-12-04"
    assert skipped["skip_mode"] == "cycle"

    # Start leg skipped; skip remains active for paired Auto-Off
    await scheduler.async_handle_tick(_utc(2026, 12, 4, 18, 0))
    assert calls == []
    assert store.run_log[0]["skipped"] is True
    assert store.get_schedule("s_skip")["skip_mode"] == "cycle"  # type: ignore[index]

    # Auto-Off leg skipped AND skip auto-cleared
    await scheduler.async_handle_tick(_utc(2026, 12, 4, 20, 0))
    assert calls == []
    assert store.get_schedule("s_skip")["skip_mode"] == ""  # type: ignore[index]


async def test_expired_one_off_sweep_and_smart_restore(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    # Past simple One-Off (Dec 3) -> expires on Dec 4
    await store.async_upsert_schedule(
        {
            "id": "exp_simple",
            "name": "Old Simple",
            "is_one_off": True,
            "one_off_date": "2026-12-03",
            "time": "19:00",
        }
    )
    # Yesterday's overnight paired One-Off (Dec 3 22:00 -> Dec 4 02:00) -> NOT expired on Dec 4
    await store.async_upsert_schedule(
        {
            "id": "keep_overnight",
            "name": "Still Running Overnight",
            "is_one_off": True,
            "one_off_date": "2026-12-03",
            "time": "22:00",
            "has_off_time": True,
            "off_time": "02:00",
        }
    )
    # Two-days-old overnight paired One-Off (Dec 2) -> expires on Dec 4
    await store.async_upsert_schedule(
        {
            "id": "exp_overnight",
            "name": "Old Overnight",
            "is_one_off": True,
            "one_off_date": "2026-12-02",
            "time": "22:00",
            "has_off_time": True,
            "off_time": "02:00",
        }
    )

    retired = await scheduler.async_sweep_expired_one_offs(_utc(2026, 12, 4, 0, 1))
    assert set(retired) == {"exp_simple", "exp_overnight"}
    assert store.get_schedule("keep_overnight") is not None
    assert store.get_deleted_schedule("exp_simple")["deleted_reason"] == "Expired 4 Dec 00:01"  # type: ignore[index]

    # Smart restore of past One-Off (19:00):
    # At 15:00 -> start is still ahead today -> bumps to Today (2026-12-04) and enables
    restored_today = await scheduler.async_restore_schedule(
        "exp_simple", now=_utc(2026, 12, 4, 15, 0)
    )
    assert restored_today["one_off_date"] == "2026-12-04"
    assert restored_today["enabled"] is True

    # Soft-delete again and restore at 20:00 (after 19:00) -> bumps to Tomorrow (2026-12-05)
    await store.async_soft_delete_schedule("exp_simple")
    restored_tomorrow = await scheduler.async_restore_schedule(
        "exp_simple", now=_utc(2026, 12, 4, 20, 0)
    )
    assert restored_tomorrow["one_off_date"] == "2026-12-05"
    assert restored_tomorrow["enabled"] is True


async def test_next_run_computation_honors_skips(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    await store.async_upsert_schedule(
        {
            "id": "n1",
            "name": "Daily",
            "days": ["fri", "sat"],
            "time": "18:00",
        }
    )
    now = _utc(2026, 12, 4, 15, 0)  # Friday 15:00
    nxt = scheduler.get_global_next_run(now=now)
    assert nxt is not None
    assert nxt["schedule_id"] == "n1"
    assert nxt["time"].startswith("2026-12-04T18:00")

    # Skip Friday -> next run advances to Saturday 18:00
    await scheduler.async_skip_next("n1", now=now)
    nxt2 = scheduler.get_global_next_run(now=now)
    assert nxt2 is not None
    assert nxt2["time"].startswith("2026-12-05T18:00")


async def test_overnight_sun_boundary_shift_still_turns_off(hass: HomeAssistant) -> None:
    """Monday 07:00 -> sunrise (Mon 06:59 overnight, Tue 07:00 boundary) still turns off Tuesday 07:00."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.porch", STATE_ON)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    await store.async_upsert_schedule(
        {
            "id": "sun_shift",
            "name": "Sun Shift",
            "days": ["mon"],
            "trigger_type": "time",
            "time": "07:00",
            "has_off_time": True,
            "off_trigger_type": "sunrise",
            "action": "on",
            "fade_type": "fast",
            "entities": ["switch.porch"],
        }
    )

    def _fake_astral(_hass: HomeAssistant, event: str, target_date: date) -> datetime:
        if target_date == date(2026, 12, 7):  # Monday: sunrise 06:59 (overnight)
            return datetime(2026, 12, 7, 6, 59, tzinfo=UTC)
        return datetime(2026, 12, 8, 7, 0, tzinfo=UTC)  # Tuesday: sunrise shifted to 07:00

    with patch(
        "custom_components.schedule_studio.sun_utils.sun_helper.get_astral_event_date",
        side_effect=_fake_astral,
    ):
        await scheduler.async_handle_tick(_utc(2026, 12, 8, 7, 0))

    assert calls == [("switch", "turn_off", {"entity_id": "switch.porch"})]


async def test_scheduler_start_and_stop_lifecycle(hass: HomeAssistant) -> None:
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))
    await scheduler.async_start()
    assert scheduler._unsub_minute is not None
    assert scheduler._unsub_daily is not None
    scheduler.async_stop()
    assert scheduler._unsub_minute is None
    assert scheduler._unsub_daily is None


async def test_one_time_override_lie_in_early_move_and_mid_cycle_push(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.lamp", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    # 1. Lie-in on paired schedule: normal Sat 07:00 -> 08:30 moved to 08:30 -> 10:00
    await store.async_upsert_schedule(
        {
            "id": "wake",
            "name": "Wake",
            "days": ["sat", "sun"],
            "time": "07:00",
            "has_off_time": True,
            "off_time": "08:30",
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )
    await scheduler.async_override_next(
        "wake", start_time="08:30", off_time="10:00", now=_utc(2026, 12, 4, 22, 0)
    )
    nxt = scheduler.get_schedule_next_run(
        store.get_schedule("wake"),
        now=_utc(2026, 12, 4, 22, 0),  # type: ignore[arg-type]
    )
    assert nxt is not None and nxt[0] == _utc(2026, 12, 5, 8, 30) and nxt[1] == "start"

    # Normal 07:00 is silently suppressed (no service call, no fake 'skipped' log)
    await scheduler.async_handle_tick(_utc(2026, 12, 5, 7, 0))
    assert calls == []
    assert store.run_log == []

    # Moved 08:30 fires Start (and normal 08:30 Off is suppressed!)
    await scheduler.async_handle_tick(_utc(2026, 12, 5, 8, 30))
    assert calls == [("switch", "turn_on", {"entity_id": "switch.lamp"})]
    assert store.run_log[0]["overridden"] is True
    assert store.run_log[0]["leg"] == "start"
    calls.clear()

    # Moved 10:00 fires Auto-Off; 10:01 auto-clears override so Sunday runs normally at 07:00
    await scheduler.async_handle_tick(_utc(2026, 12, 5, 10, 0))
    assert calls == [("switch", "turn_off", {"entity_id": "switch.lamp"})]
    assert store.run_log[0]["overridden"] is True
    assert store.run_log[0]["leg"] == "off"
    calls.clear()

    await scheduler.async_handle_tick(_utc(2026, 12, 5, 10, 1))
    assert store.get_schedule("wake")["next_override"] is None  # type: ignore[index]

    await scheduler.async_handle_tick(_utc(2026, 12, 6, 7, 0))
    assert calls == [("switch", "turn_on", {"entity_id": "switch.lamp"})]
    assert store.run_log[0]["overridden"] is False
    calls.clear()

    # 2. Early move (unpaired Sun 18:00 moved earlier to 17:15) must NOT double-fire at 18:00
    await store.async_upsert_schedule(
        {
            "id": "early",
            "name": "Early",
            "days": ["sun"],
            "time": "18:00",
            "has_off_time": False,
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )
    await scheduler.async_override_next("early", start_time="17:15", now=_utc(2026, 12, 6, 16, 0))
    await scheduler.async_handle_tick(_utc(2026, 12, 6, 17, 15))
    assert len(calls) == 1
    assert store.get_schedule("early")["next_override"] is not None  # type: ignore[index]
    calls.clear()
    await scheduler.async_handle_tick(_utc(2026, 12, 6, 18, 0))
    assert calls == []
    await scheduler.async_handle_tick(_utc(2026, 12, 6, 18, 1))
    assert store.get_schedule("early")["next_override"] is None  # type: ignore[index]

    # 3. Mid-cycle Auto-Off push past midnight (Sun 19:00 -> 22:30, at 21:30 push to Mon 00:30)
    await store.async_upsert_schedule(
        {
            "id": "eve",
            "name": "Eve",
            "days": ["sun"],
            "time": "19:00",
            "has_off_time": True,
            "off_time": "22:30",
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )
    await scheduler.async_override_next("eve", off_time="00:30", now=_utc(2026, 12, 6, 21, 30))
    await scheduler.async_handle_tick(_utc(2026, 12, 6, 22, 30))
    assert calls == []
    await scheduler.async_handle_tick(_utc(2026, 12, 7, 0, 30))
    assert calls == [("switch", "turn_off", {"entity_id": "switch.lamp"})]
    await scheduler.async_handle_tick(_utc(2026, 12, 7, 0, 31))
    assert store.get_schedule("eve")["next_override"] is None  # type: ignore[index]


async def test_scheduler_dispatches_dynamic_area_and_auto_joins_new_bulb(
    hass: HomeAssistant,
) -> None:
    from homeassistant.helpers import area_registry as ar
    from homeassistant.helpers import entity_registry as er

    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)

    area_reg = ar.async_get(hass)
    ent_reg = er.async_get(hass)
    lounge = area_reg.async_create("Lounge")

    for oid in ("lounge_a", "lounge_b"):
        e = ent_reg.async_get_or_create("switch", "test", oid, suggested_object_id=oid)
        ent_reg.async_update_entity(e.entity_id, area_id=lounge.id)
        hass.states.async_set(
            e.entity_id, STATE_OFF, {"friendly_name": oid, "device_class": "outlet"}
        )

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    scheduler = ScheduleStudioScheduler(hass, store, FadeEngine(hass, rescue))

    await store.async_upsert_schedule(
        {
            "id": "dyn_lounge",
            "name": "Dynamic Lounge",
            "days": ["fri"],
            "time": "18:00",
            "fade_type": "fast",
            "areas": [lounge.id],
            "exclude_entities": ["switch.lounge_b"],
            "entities": [],
        }
    )

    # Add a 3rd plug to Lounge AFTER saving the schedule -> should auto-join at tick time!
    e3 = ent_reg.async_get_or_create("switch", "test", "lounge_c", suggested_object_id="lounge_c")
    ent_reg.async_update_entity(e3.entity_id, area_id=lounge.id)
    hass.states.async_set(
        e3.entity_id, STATE_OFF, {"friendly_name": "lounge_c", "device_class": "outlet"}
    )

    await scheduler.async_handle_tick(_utc(2026, 12, 4, 18, 0))
    fired_entities = {data["entity_id"] for _, _, data in calls}
    assert fired_entities == {"switch.lounge_a", "switch.lounge_c"}
    assert set(store.run_log[0]["entities"]) == {"switch.lounge_a", "switch.lounge_c"}


async def test_scheduler_skips_dst_fallback_repeated_hour(hass: HomeAssistant) -> None:
    """Regression (#4): Schedules in 01:00-01:59 fire once on DST fall-back night, not twice."""
    from zoneinfo import ZoneInfo

    await hass.config.async_set_time_zone("Europe/London")
    calls = _register_services(hass)
    hass.states.async_set("switch.porch", STATE_ON)

    store = ScheduleStore(hass)
    await store.async_load()
    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, FadeRescueManager(hass, store))
    )
    await store.async_upsert_schedule(
        {
            "id": "late_off",
            "name": "Late Off",
            "days": ["sun"],
            "time": "01:30",
            "action": "off",
            "fade_type": "fast",
            "entities": ["switch.porch"],
        }
    )

    london = ZoneInfo("Europe/London")
    # 2026-10-25 is UK DST fall-back: 01:30 occurs at fold=0 (BST, 00:30 UTC) and fold=1 (GMT, 01:30 UTC)
    first_pass = datetime(2026, 10, 25, 1, 30, tzinfo=london, fold=0)
    second_pass = datetime(2026, 10, 25, 1, 30, tzinfo=london, fold=1)

    await scheduler.async_handle_tick(first_pass)
    await scheduler.async_handle_tick(second_pass)

    assert len(calls) == 1
    assert calls[0] == ("switch", "turn_off", {"entity_id": "switch.porch"})


async def test_future_for_date_override_leaves_earlier_days_intact(hass: HomeAssistant) -> None:
    """Planning a future-day Move Once leaves intervening days running normally."""
    await hass.config.async_set_time_zone("UTC")
    calls = _register_services(hass)
    hass.states.async_set("switch.lamp", STATE_OFF)

    store = ScheduleStore(hass)
    await store.async_load()
    scheduler = ScheduleStudioScheduler(
        hass, store, FadeEngine(hass, FadeRescueManager(hass, store))
    )
    await store.async_upsert_schedule(
        {
            "id": "morn",
            "name": "Morning",
            "days": ["mon", "tue", "thu"],
            "time": "07:00",
            "has_off_time": True,
            "off_time": "08:00",
            "fade_type": "fast",
            "entities": ["switch.lamp"],
        }
    )

    # Monday 10:00 -> plan Thursday 2026-12-10 lie-in to 08:30 -> 09:30
    await scheduler.async_override_next(
        "morn",
        start_time="08:30",
        off_time="09:30",
        for_date="2026-12-10",
        now=_utc(2026, 12, 7, 10, 0),
    )

    # Tuesday 07:00 fires normally and keeps Thursday's override intact
    await scheduler.async_handle_tick(_utc(2026, 12, 8, 7, 0))
    assert len(calls) == 1
    assert calls[0][1] == "turn_on"
    assert store.get_schedule("morn")["next_override"]["for_date"] == "2026-12-10"

    # Thursday 07:00 normal start is suppressed
    await scheduler.async_handle_tick(_utc(2026, 12, 10, 7, 0))
    assert len(calls) == 1

    # Thursday 08:30 moved start fires and 09:30 moved off fires
    await scheduler.async_handle_tick(_utc(2026, 12, 10, 8, 30))
    assert len(calls) == 2
    assert calls[1][1] == "turn_on"
    await scheduler.async_handle_tick(_utc(2026, 12, 10, 9, 30))
    assert len(calls) == 3
    assert calls[2][1] == "turn_off"

    # Strictly after 09:30, override auto-clears
    await scheduler.async_handle_tick(_utc(2026, 12, 10, 9, 31))
    assert store.get_schedule("morn")["next_override"] is None
