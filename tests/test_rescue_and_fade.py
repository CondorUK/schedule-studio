"""Tests for rescue.py (FadeRescueManager) and fade_engine.py (FadeEngine)."""

from __future__ import annotations

import asyncio
from datetime import timedelta
from typing import Any

from homeassistant.const import (
    EVENT_CALL_SERVICE,
    EVENT_STATE_CHANGED,
    STATE_OFF,
    STATE_ON,
    STATE_UNAVAILABLE,
)
from homeassistant.core import HomeAssistant, ServiceCall, State
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util

from custom_components.schedule_studio.const import EVENT_FADE_COMPLETED
from custom_components.schedule_studio.fade_engine import FadeEngine
from custom_components.schedule_studio.rescue import FadeRescueManager
from custom_components.schedule_studio.store import ScheduleStore


def _register_mock_services(hass: HomeAssistant) -> list[tuple[str, str, dict[str, Any]]]:
    calls: list[tuple[str, str, dict[str, Any]]] = []

    async def _light_on(call: ServiceCall) -> None:
        data = dict(call.data)
        calls.append(("light", "turn_on", data))
        eid = data["entity_id"]
        cur = hass.states.get(eid)
        attrs = dict(cur.attributes) if cur else {}
        if "brightness_pct" in data:
            attrs["brightness"] = round(data["brightness_pct"] * 255 / 100)
        if "color_temp_kelvin" in data:
            attrs["color_temp_kelvin"] = data["color_temp_kelvin"]
        hass.states.async_set(eid, STATE_ON, attrs)

    async def _light_off(call: ServiceCall) -> None:
        data = dict(call.data)
        calls.append(("light", "turn_off", data))
        eid = data["entity_id"]
        cur = hass.states.get(eid)
        attrs = dict(cur.attributes) if cur else {}
        attrs.pop("brightness", None)
        hass.states.async_set(eid, STATE_OFF, attrs)

    async def _sw_on(call: ServiceCall) -> None:
        data = dict(call.data)
        calls.append(("switch", "turn_on", data))
        hass.states.async_set(data["entity_id"], STATE_ON)

    async def _sw_off(call: ServiceCall) -> None:
        data = dict(call.data)
        calls.append(("switch", "turn_off", data))
        hass.states.async_set(data["entity_id"], STATE_OFF)

    hass.services.async_register("light", "turn_on", _light_on)
    hass.services.async_register("light", "turn_off", _light_off)
    hass.services.async_register("switch", "turn_on", _sw_on)
    hass.services.async_register("switch", "turn_off", _sw_off)
    return calls


async def test_rescue_dwell_guard_ignores_38ms_bounce_and_restores_after_dwell(
    hass: HomeAssistant,
) -> None:
    calls = _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    rescue.async_start()

    try:
        hass.states.async_set(
            "light.lifx",
            STATE_OFF,
            {
                "supported_color_modes": ["color_temp"],
                "min_color_temp_kelvin": 2500,
                "max_color_temp_kelvin": 5000,
            },
        )
        await rescue.async_record_snapshot(
            "light.lifx",
            {"brightness_pct": 80, "color_temp_kelvin": 2000},  # clamped to 2500 on restore
        )

        # 1. 38ms LIFX hardware bounce (< 5s dwell) MUST be ignored & preserve snapshot
        now = dt_util.utcnow()
        old_bounce = State("light.lifx", STATE_OFF, last_changed=now - timedelta(milliseconds=38))
        new_bounce = State("light.lifx", STATE_ON, last_changed=now)
        hass.bus.async_fire(
            EVENT_STATE_CHANGED,
            {"entity_id": "light.lifx", "old_state": old_bounce, "new_state": new_bounce},
        )
        await hass.async_block_till_done()
        assert calls == []
        assert "light.lifx" in store.rescue_lamps

        # 2. Genuine turn-on after 6s dwell (>= 5s) restores & clears one-shot
        old_real = State("light.lifx", STATE_OFF, last_changed=now - timedelta(seconds=6))
        new_real = State("light.lifx", STATE_ON, last_changed=now)
        hass.bus.async_fire(
            EVENT_STATE_CHANGED,
            {"entity_id": "light.lifx", "old_state": old_real, "new_state": new_real},
        )
        await hass.async_block_till_done()
        assert len(calls) == 1
        assert calls[0] == (
            "light",
            "turn_on",
            {
                "entity_id": "light.lifx",
                "transition": 1,
                "brightness_pct": 80,
                "color_temp_kelvin": 2500,
            },
        )
        assert "light.lifx" not in store.rescue_lamps
    finally:
        rescue.async_stop()


async def test_rescue_explicit_service_call_clears_off_lamp_via_group(
    hass: HomeAssistant,
) -> None:
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    rescue.async_start()

    try:
        hass.states.async_set("light.lamp1", STATE_OFF, {"supported_color_modes": ["brightness"]})
        hass.states.async_set("light.group_a", STATE_OFF, {"entity_id": ["light.lamp1"]})
        await rescue.async_record_snapshot("light.lamp1", {"brightness_pct": 75})

        # Plain turn_on without explicit brightness/color keeps rescue snapshot
        hass.bus.async_fire(
            EVENT_CALL_SERVICE,
            {
                "domain": "light",
                "service": "turn_on",
                "service_data": {"entity_id": "light.group_a"},
            },
        )
        await hass.async_block_till_done()
        assert "light.lamp1" in store.rescue_lamps

        # Explicit brightness_pct on light group clears rescued off member synchronously
        hass.bus.async_fire(
            EVENT_CALL_SERVICE,
            {
                "domain": "light",
                "service": "turn_on",
                "service_data": {"entity_id": "light.group_a", "brightness_pct": 40},
            },
        )
        await hass.async_block_till_done()
        assert "light.lamp1" not in store.rescue_lamps
    finally:
        rescue.async_stop()


async def test_fade_engine_capability_routing_and_fade_on_gamma_and_glide(
    hass: HomeAssistant,
) -> None:
    calls = _register_mock_services(hass)

    async def _instant_sleep(_sec: float) -> None:
        await asyncio.sleep(0)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_instant_sleep)

    hass.states.async_set("switch.plug", STATE_OFF)
    hass.states.async_set("light.onoff", STATE_OFF, {"supported_color_modes": ["onoff"]})
    hass.states.async_set("light.dimmer", STATE_OFF, {"supported_color_modes": ["brightness"]})
    hass.states.async_set(
        "light.ct_off",
        STATE_OFF,
        {
            "supported_color_modes": ["color_temp"],
            "min_color_temp_kelvin": 2700,
            "max_color_temp_kelvin": 5000,
        },
    )
    hass.states.async_set(
        "light.ct_on",
        STATE_ON,
        {
            "supported_color_modes": ["color_temp"],
            "brightness": round(20 * 255 / 100),
            "color_temp_kelvin": 2700,
            "min_color_temp_kelvin": 2700,
            "max_color_temp_kelvin": 5000,
        },
    )
    hass.states.async_set("light.offline", STATE_UNAVAILABLE)

    events: list[dict[str, Any]] = []
    hass.bus.async_listen(EVENT_FADE_COMPLETED, lambda ev: events.append(dict(ev.data)))

    # 1 min duration, 15s step -> 4 steps
    task = await engine.async_start_fade(
        entities=[
            "switch.plug",
            "light.onoff",
            "light.dimmer",
            "light.ct_off",
            "light.ct_on",
            "light.offline",
        ],
        direction="on",
        duration_minutes=1,
        target_brightness=80,
        target_kelvin=2200,  # clamped to 2700 for ct_off / ct_on
        include_already_on=True,
        schedule_id="s_on",
        settings={"fade_step_seconds": 15, "fade_override_tolerance_pct": 15},
    )
    assert task is not None
    await task
    await hass.async_block_till_done()

    # Unavailable skipped completely
    assert all(c[2].get("entity_id") != "light.offline" for c in calls)
    # Switch turned on instantly
    assert ("switch", "turn_on", {"entity_id": "switch.plug"}) in calls
    # Onoff light turned on with NO brightness_pct or color_temp_kelvin
    onoff_calls = [c[2] for c in calls if c[2].get("entity_id") == "light.onoff"]
    assert onoff_calls == [{"entity_id": "light.onoff"}]

    # Brightness-only dimmer never receives color_temp_kelvin, ignites at 1% then gamma 1.8
    dimmer_calls = [c[2] for c in calls if c[2].get("entity_id") == "light.dimmer"]
    assert all("color_temp_kelvin" not in d for d in dimmer_calls)
    assert dimmer_calls[0] == {"entity_id": "light.dimmer", "brightness_pct": 1, "transition": 2}
    # Step 1..4 gamma 1.8: round(1 + 79 * (i/4)**1.8) -> [8, 24, 48, 80]
    assert [d["brightness_pct"] for d in dimmer_calls[1:]] == [8, 24, 48, 80]

    # Color-temp off lamp clamps Kelvin to 2700
    ct_off_calls = [c[2] for c in calls if c[2].get("entity_id") == "light.ct_off"]
    assert all(d["color_temp_kelvin"] == 2700 for d in ct_off_calls)

    # Already-on lamp glides linearly from 20% -> 80% over 4 steps: [35, 50, 65, 80]
    ct_on_calls = [c[2] for c in calls if c[2].get("entity_id") == "light.ct_on"]
    assert [d["brightness_pct"] for d in ct_on_calls] == [35, 50, 65, 80]

    assert len(events) == 1
    assert events[0]["direction"] == "on"
    assert events[0]["cancelled"] is False


async def test_fade_off_lifx_no_transition_and_override_vs_manual_off(
    hass: HomeAssistant,
) -> None:
    calls = _register_mock_services(hass)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)

    for eid in ("light.a", "light.b", "light.c"):
        hass.states.async_set(
            eid,
            STATE_ON,
            {
                "supported_color_modes": ["color_temp"],
                "brightness": round(80 * 255 / 100),
                "color_temp_kelvin": 3000,
                "min_color_temp_kelvin": 2000,
                "max_color_temp_kelvin": 6500,
            },
        )

    step_num = 0

    async def _fake_sleep(_sec: float) -> None:
        nonlocal step_num
        step_num += 1
        if step_num == 1:
            # User manually brightens light.b to 100% -> must drop & clear rescue!
            hass.states.async_set(
                "light.b",
                STATE_ON,
                {
                    "supported_color_modes": ["color_temp"],
                    "brightness": 255,
                    "color_temp_kelvin": 3000,
                },
            )
            # User manually switches light.c OFF -> must drop & PRESERVE t=0 rescue!
            hass.states.async_set("light.c", STATE_OFF, {"supported_color_modes": ["color_temp"]})
        await asyncio.sleep(0)

    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_fake_sleep)

    # 1 min, 15s step -> 4 steps
    task = await engine.async_start_fade(
        entities=["light.a", "light.b", "light.c"],
        direction="off",
        duration_minutes=1,
        settings={"fade_step_seconds": 15, "fade_override_tolerance_pct": 15},
    )
    assert task is not None
    # t=0 rescue snapshots recorded BEFORE stepping down
    assert set(store.rescue_lamps.keys()) == {"light.a", "light.b", "light.c"}
    assert store.rescue_lamps["light.a"]["brightness_pct"] == 80
    assert store.rescue_lamps["light.a"]["color_temp_kelvin"] == 3000

    await task
    await hass.async_block_till_done()

    # light.a completed Fade OFF; CRITICAL LIFX INVARIANT: final light.turn_off has NO transition
    a_off = [
        c
        for c in calls
        if c[0] == "light" and c[1] == "turn_off" and c[2]["entity_id"] == "light.a"
    ]
    assert a_off == [("light", "turn_off", {"entity_id": "light.a"})]
    assert "transition" not in a_off[0][2]

    # light.b was manually brightened -> dropped AND rescue cleared
    assert "light.b" not in store.rescue_lamps
    assert not any(c[1] == "turn_off" and c[2]["entity_id"] == "light.b" for c in calls)

    # light.c was manually turned off mid-fade -> dropped AND original t=0 rescue preserved
    assert store.rescue_lamps["light.c"]["brightness_pct"] == 80
    assert store.rescue_lamps["light.c"]["color_temp_kelvin"] == 3000


async def test_per_lamp_handoff_prevents_fighting_fades(
    hass: HomeAssistant,
) -> None:
    _register_mock_services(hass)
    gate = asyncio.Event()

    async def _slow_sleep(_sec: float) -> None:
        await gate.wait()

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_slow_sleep)

    hass.states.async_set(
        "light.shared",
        STATE_ON,
        {"supported_color_modes": ["brightness"], "brightness": 128},
    )
    hass.states.async_set(
        "light.other",
        STATE_ON,
        {"supported_color_modes": ["brightness"], "brightness": 128},
    )

    task1 = await engine.async_start_fade(
        entities=["light.shared", "light.other"],
        direction="off",
        duration_minutes=1,
        settings={"fade_step_seconds": 15},
        fade_id="fade_1",
    )
    assert task1 is not None
    await asyncio.sleep(0)

    # New fade targeting light.shared hands it off from fade_1 without killing light.other
    task2 = await engine.async_start_fade(
        entities=["light.shared"],
        direction="on",
        duration_minutes=1,
        target_brightness=90,
        settings={"fade_step_seconds": 15},
        fade_id="fade_2",
    )
    assert task2 is not None
    assert "light.shared" not in engine._active_fades["fade_1"].active_lamps
    assert "light.other" in engine._active_fades["fade_1"].active_lamps

    gate.set()
    await engine.async_stop()


async def test_fade_on_manual_override_aborts_and_cancel_fade_works(
    hass: HomeAssistant,
) -> None:
    calls = _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)

    hass.states.async_set("light.ramp", STATE_OFF, {"supported_color_modes": ["brightness"]})
    hass.states.async_set(
        "light.glide",
        STATE_ON,
        {"supported_color_modes": ["brightness"], "brightness": round(30 * 255 / 100)},
    )
    hass.states.async_set(
        "light.skip_on",
        STATE_ON,
        {"supported_color_modes": ["brightness"], "brightness": 200},
    )

    step = 0

    async def _override_sleep(_sec: float) -> None:
        nonlocal step
        step += 1
        if step == 1:
            # Manually brighten ramp lamp far above curve (+15%) and turn off glide lamp
            hass.states.async_set(
                "light.ramp",
                STATE_ON,
                {"supported_color_modes": ["brightness"], "brightness": 255},
            )
            hass.states.async_set(
                "light.glide", STATE_OFF, {"supported_color_modes": ["brightness"]}
            )
        await asyncio.sleep(0)

    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_override_sleep)
    task = await engine.async_start_fade(
        entities=["light.ramp", "light.glide"],
        direction="on",
        duration_minutes=1,
        target_brightness=80,
        include_already_on=True,
        settings={"fade_step_seconds": 15, "fade_override_tolerance_pct": 15},
    )
    assert task is not None
    await task
    # Both lamps dropped on step 2 -> aborted early after step 1 (ignition + 1 step for ramp, 1 step for glide)
    ramp_calls = [c for c in calls if c[2].get("entity_id") == "light.ramp"]
    glide_calls = [c for c in calls if c[2].get("entity_id") == "light.glide"]
    assert len(ramp_calls) == 2  # ignition + step 1 only
    assert len(glide_calls) == 1  # step 1 only

    # include_already_on=False skips already-on lamp in instant execution
    calls.clear()
    await engine.async_execute_instant(
        entities=["light.skip_on"],
        action="on",
        brightness=50,
        include_already_on=False,
    )
    assert calls == []

    # cancel_fade removes a single entity or cancels a whole fade_id & updates active_fades
    gate = asyncio.Event()

    async def _blocked_sleep(_sec: float) -> None:
        await gate.wait()

    engine2 = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_blocked_sleep)
    hass.states.async_set(
        "light.c1", STATE_ON, {"supported_color_modes": ["brightness"], "brightness": 200}
    )
    hass.states.async_set(
        "light.c2", STATE_ON, {"supported_color_modes": ["brightness"], "brightness": 200}
    )
    t_cancel = await engine2.async_start_fade(
        entities=["light.c1", "light.c2"],
        direction="off",
        duration_minutes=1,
        settings={"fade_step_seconds": 15},
        fade_id="cancel_me",
    )
    assert t_cancel is not None
    await asyncio.sleep(0)
    assert engine2.active_fades[0]["entities"] == ["light.c1", "light.c2"]
    assert engine2.cancel_fade(fade_id="cancel_me", entity_id="light.c1") == 1
    assert engine2.active_fades[0]["entities"] == ["light.c2"]
    assert engine2.cancel_fade(fade_id="cancel_me") == 1
    gate.set()
    await engine2.async_stop()


async def test_staggered_multi_bulb_ignition_and_service_error_resilience(
    hass: HomeAssistant,
) -> None:
    calls: list[tuple[str, str, dict[str, Any]]] = []

    async def _light_on(call: ServiceCall) -> None:
        data = dict(call.data)
        eid = data["entity_id"]
        calls.append(("light", "turn_on", data))
        if eid == "light.flaky":
            raise HomeAssistantError("UDP timeout")
        # light.fast reports ON immediately; light.slow stays OFF on ignition, reports ON on step 1
        if eid == "light.fast" or data.get("transition") != 2:
            hass.states.async_set(
                eid,
                STATE_ON,
                {
                    "supported_color_modes": ["brightness"],
                    "brightness": round(data["brightness_pct"] * 255 / 100),
                },
            )

    async def _light_off(call: ServiceCall) -> None:
        data = dict(call.data)
        calls.append(("light", "turn_off", data))
        if data["entity_id"] == "light.flaky":
            raise HomeAssistantError("UDP timeout")
        hass.states.async_set(
            data["entity_id"], STATE_OFF, {"supported_color_modes": ["brightness"]}
        )

    hass.services.async_register("light", "turn_on", _light_on)
    hass.services.async_register("light", "turn_off", _light_off)

    async def _instant_sleep(_sec: float) -> None:
        await asyncio.sleep(0)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_instant_sleep)

    for eid in ("light.flaky", "light.fast", "light.slow"):
        hass.states.async_set(eid, STATE_OFF, {"supported_color_modes": ["brightness"]})

    # Staggered Fade ON: light.flaky errors, light.slow wakes up late — light.fast & light.slow both reach 80%
    task_on = await engine.async_start_fade(
        entities=["light.flaky", "light.fast", "light.slow"],
        direction="on",
        duration_minutes=1,
        target_brightness=80,
        settings={"fade_step_seconds": 15},
    )
    assert task_on is not None
    await task_on

    slow_pcts = [
        c[2]["brightness_pct"]
        for c in calls
        if c[1] == "turn_on" and c[2]["entity_id"] == "light.slow"
    ]
    assert slow_pcts == [1, 8, 24, 48, 80]

    # Instant OFF with flaky bulb first does NOT abort turning off light.fast
    calls.clear()
    await engine.async_execute_instant(entities=["light.flaky", "light.fast"], action="off")
    assert hass.states.get("light.fast").state == STATE_OFF  # type: ignore[union-attr]


async def test_rescue_restores_hs_color_when_no_color_temp(hass: HomeAssistant) -> None:
    calls = _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    rescue.async_start()
    try:
        hass.states.async_set("light.rgb", STATE_OFF, {"supported_color_modes": ["hs"]})
        await rescue.async_record_snapshot(
            "light.rgb", {"brightness_pct": 60, "hs_color": [120.0, 80.0]}
        )
        now = dt_util.utcnow()
        hass.bus.async_fire(
            EVENT_STATE_CHANGED,
            {
                "entity_id": "light.rgb",
                "old_state": State("light.rgb", STATE_OFF, last_changed=now - timedelta(seconds=6)),
                "new_state": State("light.rgb", STATE_ON, last_changed=now),
            },
        )
        await hass.async_block_till_done()
        assert calls == [
            (
                "light",
                "turn_on",
                {
                    "entity_id": "light.rgb",
                    "transition": 1,
                    "brightness_pct": 60,
                    "hs_color": [120.0, 80.0],
                },
            )
        ]
    finally:
        rescue.async_stop()


async def test_color_only_kelvin_no_transition_flag_and_lossless_color_mode_rescue(
    hass: HomeAssistant,
) -> None:
    calls = _register_mock_services(hass)

    async def _instant_sleep(_sec: float) -> None:
        await asyncio.sleep(0)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    rescue.async_start()
    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_instant_sleep)

    try:
        # 1. RGBWW light (no color_temp mode) + no TRANSITION feature (supported_features=0)
        hass.states.async_set(
            "light.rgbww_strip",
            STATE_OFF,
            {
                "supported_color_modes": ["rgbww"],
                "supported_features": 0,
                "min_color_temp_kelvin": 2000,
                "max_color_temp_kelvin": 6500,
            },
        )
        await engine.async_execute_instant(
            entities=["light.rgbww_strip"],
            action="on",
            brightness=70,
            color_temp=2500,
            default_transition=2,
        )
        assert calls == [
            (
                "light",
                "turn_on",
                {
                    "entity_id": "light.rgbww_strip",
                    "brightness_pct": 70,
                    "color_temp_kelvin": 2500,
                },
            )
        ]
        # transition MUST be omitted because supported_features=0
        assert "transition" not in calls[0][2]

        # 2. Lossless color_mode rescue: RGBW in rgbw mode + RGB+W in white mode + Hue in xy mode
        calls.clear()
        hass.states.async_set(
            "light.shelly_rgbw",
            STATE_ON,
            {
                "supported_color_modes": ["rgbw"],
                "supported_features": 32,
                "color_mode": "rgbw",
                "brightness": 204,
                "rgbw_color": [0, 0, 0, 255],
            },
        )
        hass.states.async_set(
            "light.white_bulb",
            STATE_ON,
            {
                "supported_color_modes": ["hs", "white"],
                "supported_features": 0,
                "color_mode": "white",
                "brightness": 153,
            },
        )
        task = await engine.async_start_fade(
            entities=["light.shelly_rgbw", "light.white_bulb"],
            direction="off",
            duration_minutes=1,
            settings={"fade_step_seconds": 30},
        )
        assert task is not None
        await task
        await hass.async_block_till_done()

        assert store.rescue_lamps["light.shelly_rgbw"]["rgbw_color"] == [0, 0, 0, 255]
        assert store.rescue_lamps["light.white_bulb"]["white"] is True

        # Trigger off -> on after 6s dwell for both rescued lamps
        calls.clear()
        now = dt_util.utcnow()
        for eid in ("light.shelly_rgbw", "light.white_bulb"):
            hass.bus.async_fire(
                EVENT_STATE_CHANGED,
                {
                    "entity_id": eid,
                    "old_state": State(eid, STATE_OFF, last_changed=now - timedelta(seconds=6)),
                    "new_state": State(eid, STATE_ON, last_changed=now),
                },
            )
        await hass.async_block_till_done()

        by_eid = {c[2]["entity_id"]: c[2] for c in calls}
        assert by_eid["light.shelly_rgbw"] == {
            "entity_id": "light.shelly_rgbw",
            "transition": 1,
            "brightness_pct": 80,
            "rgbw_color": [0, 0, 0, 255],
        }
        assert by_eid["light.white_bulb"] == {
            "entity_id": "light.white_bulb",
            "brightness_pct": 60,
            "white": True,
        }
        assert "transition" not in by_eid["light.white_bulb"]
    finally:
        rescue.async_stop()


async def test_fade_on_off_lamp_manual_dim_down_override_aborts(hass: HomeAssistant) -> None:
    calls = _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)

    hass.states.async_set("light.dimdown", STATE_OFF, {"supported_color_modes": ["brightness"]})
    step = 0

    async def _sleep(_sec: float) -> None:
        nonlocal step
        step += 1
        # At step 7 of 10 (lamp is ~53% on gamma 1.8), user manually dims lamp down to 10%
        if step == 7:
            hass.states.async_set(
                "light.dimdown",
                STATE_ON,
                {"supported_color_modes": ["brightness"], "brightness": round(10 * 255 / 100)},
            )
        await asyncio.sleep(0)

    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_sleep)
    task = await engine.async_start_fade(
        entities=["light.dimdown"],
        direction="on",
        duration_minutes=1,
        target_brightness=100,
        settings={"fade_step_seconds": 6, "fade_override_tolerance_pct": 15},
    )
    assert task is not None
    await task

    dim_calls = [c for c in calls if c[2].get("entity_id") == "light.dimdown"]
    # Ignition + 7 steps only (dropped on step 8, MUST NOT execute steps 8..10)
    assert len(dim_calls) == 8


async def test_fade_manual_color_and_kelvin_override_aborts_on_and_off(hass: HomeAssistant) -> None:
    calls = _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)

    # 1. Fade ON: +/-40K rounding jitter stays active; >250K shift or HS colour switch aborts
    hass.states.async_set(
        "light.k_shift",
        STATE_OFF,
        {
            "supported_color_modes": ["color_temp", "hs"],
            "min_color_temp_kelvin": 2000,
            "max_color_temp_kelvin": 6500,
        },
    )
    hass.states.async_set(
        "light.rgb_switch",
        STATE_OFF,
        {
            "supported_color_modes": ["color_temp", "hs"],
            "min_color_temp_kelvin": 2000,
            "max_color_temp_kelvin": 6500,
        },
    )
    step = 0

    async def _on_sleep(_sec: float) -> None:
        nonlocal step
        step += 1
        if step == 1:
            # Small 40K rounding jitter must NOT false-abort either bulb
            for eid in ("light.k_shift", "light.rgb_switch"):
                st = hass.states.get(eid)
                assert st is not None
                hass.states.async_set(
                    eid,
                    STATE_ON,
                    {**st.attributes, "color_mode": "color_temp", "color_temp_kelvin": 2740},
                )
        elif step == 2:
            # User changes k_shift to 5000K and switches rgb_switch to red (hs mode)
            st1 = hass.states.get("light.k_shift")
            st2 = hass.states.get("light.rgb_switch")
            assert st1 is not None and st2 is not None
            hass.states.async_set(
                "light.k_shift",
                STATE_ON,
                {**st1.attributes, "color_mode": "color_temp", "color_temp_kelvin": 5000},
            )
            hass.states.async_set(
                "light.rgb_switch",
                STATE_ON,
                {**st2.attributes, "color_mode": "hs", "hs_color": (0.0, 100.0)},
            )
        await asyncio.sleep(0)

    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_on_sleep)
    task = await engine.async_start_fade(
        entities=["light.k_shift", "light.rgb_switch"],
        direction="on",
        duration_minutes=1,
        target_brightness=80,
        target_kelvin=2700,
        settings={"fade_step_seconds": 12, "fade_override_tolerance_pct": 15},
    )
    assert task is not None
    await task
    # 5 steps total: survived step 1 jitter, executed step 2, both dropped on step 3
    k_calls = [c for c in calls if c[2].get("entity_id") == "light.k_shift"]
    rgb_calls = [c for c in calls if c[2].get("entity_id") == "light.rgb_switch"]
    assert len(k_calls) == 3  # ignition + step 1 + step 2
    assert len(rgb_calls) == 3

    # 2. Fade OFF: manual colour/Kelvin change aborts Fade OFF and clears rescue snapshot
    calls.clear()
    hass.states.async_set(
        "light.off_color",
        STATE_ON,
        {
            "supported_color_modes": ["color_temp", "hs"],
            "color_mode": "color_temp",
            "brightness": 200,
            "color_temp_kelvin": 3000,
        },
    )
    off_step = 0

    async def _off_sleep(_sec: float) -> None:
        nonlocal off_step
        off_step += 1
        if off_step == 1:
            st = hass.states.get("light.off_color")
            assert st is not None
            hass.states.async_set(
                "light.off_color",
                STATE_ON,
                {**st.attributes, "color_mode": "color_temp", "color_temp_kelvin": 5000},
            )
        await asyncio.sleep(0)

    engine_off = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_off_sleep)
    t_off = await engine_off.async_start_fade(
        entities=["light.off_color"],
        direction="off",
        duration_minutes=1,
        settings={"fade_step_seconds": 15, "fade_override_tolerance_pct": 15},
    )
    assert t_off is not None
    await t_off
    off_calls = [c for c in calls if c[2].get("entity_id") == "light.off_color"]
    assert len(off_calls) == 1  # step 1 only, no turn_off
    assert "light.off_color" not in store.rescue_lamps


async def test_fade_supports_sub_minute_and_long_durations(hass: HomeAssistant) -> None:
    calls = _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)

    slept: list[float] = []

    async def _record_sleep(sec: float) -> None:
        slept.append(sec)
        await asyncio.sleep(0)

    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_record_sleep)

    # 15 seconds (0.25 min) with 6s step -> 3 steps of 5s each (not clamped to 60s)
    hass.states.async_set(
        "light.fast_dim",
        STATE_ON,
        {"supported_color_modes": ["brightness"], "brightness": 200},
    )
    t_short = await engine.async_start_fade(
        entities=["light.fast_dim"],
        direction="off",
        duration_minutes=0.25,
        settings={"fade_step_seconds": 6},
    )
    assert t_short is not None
    await t_short
    short_calls = [c for c in calls if c[2].get("entity_id") == "light.fast_dim"]
    assert len(short_calls) == 3  # 2 dim steps + final turn_off
    assert short_calls[-1][1] == "turn_off"

    # 60 minutes with 600s (10m) step -> 6 steps (not clamped to 30m)
    calls.clear()
    hass.states.async_set(
        "light.sunrise_long",
        STATE_OFF,
        {"supported_color_modes": ["brightness"]},
    )
    t_long = await engine.async_start_fade(
        entities=["light.sunrise_long"],
        direction="on",
        duration_minutes=60,
        target_brightness=100,
        settings={"fade_step_seconds": 600},
    )
    assert t_long is not None
    await t_long
    long_calls = [c for c in calls if c[2].get("entity_id") == "light.sunrise_long"]
    assert len(long_calls) == 7  # ignition + 6 steps (would be 4 if clamped to 30m)


async def test_parallel_fades_in_same_millisecond_get_unique_ids(hass: HomeAssistant) -> None:
    """Regression (#5): Two fades started in the same millisecond never overwrite each other."""
    from unittest.mock import patch

    _register_mock_services(hass)
    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    gate = asyncio.Event()

    async def _hold(_sec: float) -> None:
        await gate.wait()

    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_hold)
    for eid in ("light.room_a", "light.room_b"):
        hass.states.async_set(
            eid, STATE_ON, {"supported_color_modes": ["brightness"], "brightness": 200}
        )

    with patch(
        "custom_components.schedule_studio.fade_engine.time.monotonic", return_value=123.456
    ):
        t1 = await engine.async_start_fade(
            entities=["light.room_a"], direction="off", duration_minutes=2
        )
        t2 = await engine.async_start_fade(
            entities=["light.room_b"], direction="off", duration_minutes=2
        )

    assert t1 is not None and t2 is not None
    active = engine.active_fades
    assert len(active) == 2
    assert active[0]["fade_id"] != active[1]["fade_id"]

    # Cancelling fade 1 leaves fade 2 intact
    import contextlib

    assert engine.cancel_fade(fade_id=active[0]["fade_id"]) == 1
    with contextlib.suppress(asyncio.CancelledError):
        await t1
    assert len(engine.active_fades) == 1
    assert engine.active_fades[0]["entities"] == ["light.room_b"]

    gate.set()
    await engine.async_stop()


async def test_slow_reporting_mqtt_bulb_survives_step2_ignition_grace_and_manual_off_still_drops(
    hass: HomeAssistant,
) -> None:
    """Slow MQTT/cloud bulbs taking 7-12s to report ON must not drop at Step 2 while stuck at 1%."""
    calls: list[tuple[str, str, dict[str, Any]]] = []
    slow_call_count = 0
    manual_off_count = 0

    async def _light_on(call: ServiceCall) -> None:
        nonlocal slow_call_count, manual_off_count
        data = dict(call.data)
        eid = data["entity_id"]
        calls.append(("light", "turn_on", data))
        if eid == "light.fast_zigbee":
            hass.states.async_set(
                eid,
                STATE_ON,
                {
                    "supported_color_modes": ["color_temp"],
                    "brightness": round(data["brightness_pct"] * 255 / 100),
                    "color_temp_kelvin": data.get("color_temp_kelvin", 2500),
                },
            )
        elif eid == "light.slow_mqtt":
            slow_call_count += 1
            # Stays OFF through Step 0 (ignition) + Step 1 + Step 2 (~12s lag), reports ON on Step 3!
            if slow_call_count >= 4:
                hass.states.async_set(
                    eid,
                    STATE_ON,
                    {
                        "supported_color_modes": ["color_temp"],
                        "brightness": round(data["brightness_pct"] * 255 / 100),
                        "color_temp_kelvin": data.get("color_temp_kelvin", 2500),
                    },
                )
        elif eid == "light.manual_off_early":
            manual_off_count += 1
            if manual_off_count == 1:
                # Wakes immediately on Step 0, then user switches it OFF before Step 2
                hass.states.async_set(
                    eid,
                    STATE_ON,
                    {
                        "supported_color_modes": ["color_temp"],
                        "brightness": 3,
                        "color_temp_kelvin": 2500,
                    },
                )
            elif manual_off_count == 2:
                # Simulate user turning it OFF right after Step 1
                hass.states.async_set(eid, STATE_OFF, {"supported_color_modes": ["color_temp"]})
        # light.unresponsive never reports ON

    hass.services.async_register("light", "turn_on", _light_on)

    async def _instant_sleep(_sec: float) -> None:
        await asyncio.sleep(0)

    store = ScheduleStore(hass)
    await store.async_load()
    rescue = FadeRescueManager(hass, store)
    engine = FadeEngine(hass, rescue, ignition_timeout=0.1, sleep_fn=_instant_sleep)

    for eid in (
        "light.fast_zigbee",
        "light.slow_mqtt",
        "light.manual_off_early",
        "light.unresponsive",
    ):
        hass.states.async_set(eid, STATE_OFF, {"supported_color_modes": ["color_temp"]})

    # 1-minute fade with 6s steps -> 10 steps total (grace window 15s covers Steps 1, 2, 3)
    task = await engine.async_start_fade(
        entities=[
            "light.fast_zigbee",
            "light.slow_mqtt",
            "light.manual_off_early",
            "light.unresponsive",
        ],
        direction="on",
        duration_minutes=1,
        target_brightness=50,
        target_kelvin=2500,
        settings={"fade_step_seconds": 6},
    )
    assert task is not None
    await task

    slow_pcts = [c[2]["brightness_pct"] for c in calls if c[2]["entity_id"] == "light.slow_mqtt"]
    fast_pcts = [c[2]["brightness_pct"] for c in calls if c[2]["entity_id"] == "light.fast_zigbee"]
    manual_pcts = [
        c[2]["brightness_pct"] for c in calls if c[2]["entity_id"] == "light.manual_off_early"
    ]
    dead_pcts = [c[2]["brightness_pct"] for c in calls if c[2]["entity_id"] == "light.unresponsive"]

    # Slow MQTT bulb must NOT be dropped at Step 2 — must complete the full fade to 50%!
    assert slow_pcts == fast_pcts
    assert slow_pcts[-1] == 50
    # Bulb that already woke ON and was then manually turned OFF drops immediately at Step 2
    assert len(manual_pcts) == 2
    # Truly dead bulb that never reports ON is dropped after the 15s grace window (Step 4)
    assert len(dead_pcts) == 4  # Step 0 ignition + Steps 1, 2, 3 (elapsed 0s, 6s, 12s < 15s)
