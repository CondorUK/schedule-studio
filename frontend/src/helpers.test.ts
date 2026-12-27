import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  addMinutesHhmm,
  bucketSchedules,
  buildTimelineBars,
  buildTimelineEditSchedule,
  buildTimelineMoveOnceRequest,
  computeTimelineDrag,
  createEmptyDraft,
  defaultAwayMode,
  describeAwayModeSummary,
  describeSkipAction,
  findClampedDevices,
  formatFadeDuration,
  formatOverrideBadge,
  formatTargetSummary,
  getAwayActivityBands,
  getBarDragCapabilities,
  getEffectiveFadeDuration,
  getSunTimesForDate,
  isDraftDirty,
  isSettingsDirty,
  kelvinToRgb,
  parseHhmm,
  patchFadeDuration,
  resolveDraftEntities,
  resolveEffectiveKelvinRange,
  serializeScheduleForUpsert,
  validateDraft,
} from "./helpers.ts";
import type { ConflictItem, DeviceItem, ScheduleItem, StudioSettings } from "./types.ts";

const SETTINGS: StudioSettings = {
  buckets: { morning: "05:00", afternoon: "12:00", evening: "16:00", night: "21:00" },
  presets: { cosy: 2500, warm: 3000, neutral: 4000, daylight: 5000 },
  default_transition: 1,
  enable_sun_triggers: true,
  include_all_switches: false,
  hidden_entities: [],
  fade_rescue_enabled: true,
  fade_step_seconds: 6,
  fade_override_tolerance_pct: 15,
  rescue_off_dwell_seconds: 5,
};

function makeSched(overrides: Partial<ScheduleItem>): ScheduleItem {
  return {
    ...createEmptyDraft(SETTINGS, "2026-12-07"),
    id: "s1",
    name: "Test",
    days: ["mon"],
    time: "18:00",
    resolved_start_time: "18:00",
    resolved_off_time: null,
    entities: ["light.lamp"],
    ...overrides,
  };
}

test("kelvinToRgb maps warm amber to cool white", () => {
  const [wr, , wb] = kelvinToRgb(2000).split(",").map(Number);
  const [, , cb] = kelvinToRgb(6500).split(",").map(Number);
  assert.ok(wr > wb, `expected warm r(${wr}) > b(${wb})`);
  assert.ok(cb >= 200, `expected cool b(${cb}) >= 200`);
});

test("bucketSchedules groups into Morning, Afternoon, Evening, Bedtime sorted ascending", () => {
  const items = [
    makeSched({ id: "late", resolved_start_time: "22:30" }),
    makeSched({ id: "early_am", resolved_start_time: "01:00" }),
    makeSched({ id: "morn", resolved_start_time: "06:30" }),
    makeSched({ id: "aft", resolved_start_time: "13:00" }),
    makeSched({ id: "eve", resolved_start_time: "18:00" }),
  ];
  const grouped = bucketSchedules(items, SETTINGS.buckets);
  assert.deepEqual(
    grouped.map((g) => [g.key, g.items.map((i) => i.id)]),
    [
      ["morning", ["morn"]],
      ["afternoon", ["aft"]],
      ["evening", ["eve"]],
      ["night", ["early_am", "late"]],
    ],
  );
});

test("buildTimelineBars splits overnight paired schedules across days and excludes disabled", () => {
  const overnight = makeSched({
    id: "ov",
    days: ["mon"],
    time: "22:00",
    resolved_start_time: "22:00",
    has_off_time: true,
    off_time: "01:30",
    resolved_off_time: "01:30",
    fade_type: "slow",
    fade_duration: 15,
  });
  const disabled = makeSched({ id: "off_sched", enabled: false, days: ["mon"] });

  const monBars = buildTimelineBars([overnight, disabled], "mon", "2026-12-07", []);
  assert.equal(monBars.length, 1);
  assert.ok(Math.abs(monBars[0].leftPct - (22 / 24) * 100) < 0.1);
  assert.ok(Math.abs(monBars[0].widthPct - (2 / 24) * 100) < 0.1);

  const tueBars = buildTimelineBars([overnight, disabled], "tue", "2026-12-07", []);
  assert.equal(tueBars.length, 1);
  assert.equal(tueBars[0].leftPct, 0);
  assert.ok(Math.abs(tueBars[0].widthPct - (1.5 / 24) * 100) < 0.1);
  assert.equal(tueBars[0].isOvernightTail, true);
});

test("buildTimelineBars matches One-Offs strictly by upcoming date (today..+6) and yesterday overnight tail", () => {
  // 2026-12-07 is Monday
  const wedOneOff = makeSched({
    id: "o_wed",
    is_one_off: true,
    one_off_date: "2026-12-09", // Wed (+2d)
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], // stale days MUST be ignored
    resolved_start_time: "19:00",
  });
  const farOneOff = makeSched({
    id: "o_far",
    is_one_off: true,
    one_off_date: "2026-12-17", // +10d out of range
    days: ["thu"],
    resolved_start_time: "19:00",
  });
  const yestOvernight = makeSched({
    id: "o_yest",
    is_one_off: true,
    one_off_date: "2026-12-06", // Sun (yesterday)
    resolved_start_time: "23:00",
    has_off_time: true,
    resolved_off_time: "01:00",
  });

  // Monday should NOT show wedOneOff despite stale days, SHOULD show yestOvernight tail
  const monBars = buildTimelineBars([wedOneOff, farOneOff, yestOvernight], "mon", "2026-12-07", []);
  assert.deepEqual(monBars.map((b) => b.schedule.id), ["o_yest"]);
  assert.equal(monBars[0].isOvernightTail, true);

  // Wednesday SHOULD show wedOneOff with short date label
  const wedBars = buildTimelineBars([wedOneOff, farOneOff, yestOvernight], "wed", "2026-12-07", []);
  assert.deepEqual(wedBars.map((b) => b.schedule.id), ["o_wed"]);
  assert.ok(wedBars[0].oneOffLabel.includes("9"));

  // Thursday SHOULD NOT show farOneOff (10 days away)
  const thuBars = buildTimelineBars([wedOneOff, farOneOff, yestOvernight], "thu", "2026-12-07", []);
  assert.equal(thuBars.length, 0);
});

test("buildTimelineBars flags conflicting bars and isDraftDirty detects edits", () => {
  const s1 = makeSched({ id: "c1", days: ["mon"], resolved_start_time: "18:00" });
  const conflict: ConflictItem = {
    schedule_a_id: "c1",
    schedule_a_name: "Test",
    leg_a: "start",
    schedule_b_id: "c2",
    schedule_b_name: "Other",
    leg_b: "start",
    is_self_conflict: false,
    shared_entities: ["light.lamp"],
    days: ["mon"],
    message: "Overlap",
  };
  const bars = buildTimelineBars([s1], "mon", "2026-12-07", [conflict]);
  assert.equal(bars[0].hasConflict, true);

  const clone = structuredClone(s1);
  assert.equal(isDraftDirty(clone, s1), false);
  clone.name = "Changed";
  assert.equal(isDraftDirty(clone, s1), true);
  assert.ok(describeSkipAction({ ...s1, next_run_leg: "off", off_time: "22:30" }).includes("Auto-Off"));
  assert.ok(!describeSkipAction({ ...s1, has_off_time: true, off_time: "", resolved_off_time: null }).includes("()"));
});

test("parseHhmm rejects malformed strings and serializeScheduleForUpsert strips skip/meta fields", () => {
  assert.equal(parseHhmm(":"), null);
  assert.equal(parseHhmm("18:"), null);
  assert.equal(parseHhmm("25:00"), null);
  assert.equal(parseHhmm("07:30"), 450);

  const s = makeSched({
    name: "  ",
    skip_date: "2026-12-08",
    skip_mode: "both",
    skip_active: true,
    next_run: "2026-12-09T18:00:00Z",
    next_run_leg: "start",
  });
  const payload = serializeScheduleForUpsert(s);
  assert.equal(payload.name, "Untitled Schedule");
  assert.equal("skip_date" in payload, false);
  assert.equal("skip_mode" in payload, false);
  assert.equal("resolved_start_time" in payload, false);
  assert.equal("next_run" in payload, false);
});

test("resolveEffectiveKelvinRange uses workable auto range by default and honors override, and findClampedDevices detects narrower bulbs", () => {
  const detected = {
    detected: true,
    workable_min: 2200,
    workable_max: 4000,
    full_min: 1500,
    full_max: 9000,
    has_disjoint_ranges: false,
    light_count: 2,
  };
  assert.deepEqual(resolveEffectiveKelvinRange(SETTINGS, detected), {
    min: 2200,
    max: 4000,
    isOverride: false,
  });
  assert.deepEqual(
    resolveEffectiveKelvinRange(
      { ...SETTINGS, kelvin_range_override: true, kelvin_min: 1500, kelvin_max: 9000 },
      detected,
    ),
    { min: 1500, max: 9000, isOverride: true },
  );

  const devices: DeviceItem[] = [
    {
      entity_id: "light.tradfri",
      name: "Tradfri",
      domain: "light",
      state: "on",
      available: true,
      area_id: null,
      area_name: null,
      floor_id: null,
      floor_name: null,
      floor_level: null,
      is_dimmable: true,
      supports_color_temp: true,
      has_kelvin_bounds: true,
      min_color_temp_kelvin: 2200,
      max_color_temp_kelvin: 4000,
      hidden: false,
    },
    {
      entity_id: "light.lifx",
      name: "LIFX",
      domain: "light",
      state: "on",
      available: true,
      area_id: null,
      area_name: null,
      floor_id: null,
      floor_name: null,
      floor_level: null,
      is_dimmable: true,
      supports_color_temp: true,
      has_kelvin_bounds: true,
      min_color_temp_kelvin: 1500,
      max_color_temp_kelvin: 9000,
      hidden: false,
    },
  ];
  assert.deepEqual(
    findClampedDevices(1800, ["light.tradfri", "light.lifx"], devices).map((d) => d.entity_id),
    ["light.tradfri"],
  );
  assert.deepEqual(findClampedDevices(3000, ["light.tradfri", "light.lifx"], devices), []);
});

test("getSunTimesForDate and buildTimelineBars vary sunrise/sunset markers and sun-triggered bars per day", () => {
  // 2026-03-28 is Saturday (before UK BST shift); 2026-03-30 is Monday (after BST shift)
  const sunToday = { date: "2026-03-28", sunrise: "05:50", sunset: "18:26", source: "astral" };
  const sunByDate = {
    "2026-03-27": { sunrise: "05:52", sunset: "18:24" },
    "2026-03-28": { sunrise: "05:50", sunset: "18:26" },
    "2026-03-29": { sunrise: "06:47", sunset: "19:28" },
    "2026-03-30": { sunrise: "06:45", sunset: "19:30" },
  };

  assert.deepEqual(getSunTimesForDate(sunToday, sunByDate, "2026-03-28"), {
    sunrise: "05:50",
    sunset: "18:26",
  });
  assert.deepEqual(getSunTimesForDate(sunToday, sunByDate, "2026-03-30"), {
    sunrise: "06:45",
    sunset: "19:30",
  });
  assert.deepEqual(getSunTimesForDate(sunToday, undefined, "2026-03-30"), {
    sunrise: "05:50",
    sunset: "18:26",
  });

  const sunsetToSunrise = makeSched({
    id: "sun_pair",
    days: ["sat", "sun", "mon"],
    trigger_type: "sunset",
    sun_offset: -15,
    has_earliest: true,
    earliest_time: "18:15",
    resolved_start_time: "18:15", // today (Sat): 18:26 - 15 = 18:11 -> clamped to 18:15
    has_off_time: true,
    off_trigger_type: "sunrise",
    off_sun_offset: 0,
    resolved_off_time: "05:50",
  });

  const satBars = buildTimelineBars([sunsetToSunrise], "sat", "2026-03-28", [], sunByDate);
  const satHead = satBars.find((b) => !b.isOvernightTail)!;
  assert.equal(satHead.timeRangeLabel, "18:15 → 05:50 (+1d)");

  // On Monday (after BST shift): start = 19:30 - 15 = 19:15 (no clamp), off = 06:45
  const monBars = buildTimelineBars([sunsetToSunrise], "mon", "2026-03-28", [], sunByDate);
  const monTail = monBars.find((b) => b.isOvernightTail)!;
  const monHead = monBars.find((b) => !b.isOvernightTail)!;
  assert.equal(monTail.timeRangeLabel, "00:00 → 06:45");
  assert.equal(monHead.timeRangeLabel, "19:15 → 06:45 (+1d)");
});

test("formatFadeDuration formats sub-minute seconds and minute durations cleanly", () => {
  assert.equal(formatFadeDuration(0), "Instant");
  assert.equal(formatFadeDuration(0, 0), "Instant (0s)");
  assert.equal(formatFadeDuration(0, 1), "Instant (1s)");
  assert.equal(formatFadeDuration(0.25), "15s");
  assert.equal(formatFadeDuration(0.5), "30s");
  assert.equal(formatFadeDuration(1), "1 min");
  assert.equal(formatFadeDuration(60), "60 min");

  assert.equal(getEffectiveFadeDuration({ fade_type: "fast", fade_duration: 5 }), 0);
  assert.equal(getEffectiveFadeDuration({ fade_type: "slow", fade_duration: 0.5 }), 0.5);
  assert.deepEqual(patchFadeDuration(0), { fade_type: "fast", fade_duration: 0 });
  assert.deepEqual(patchFadeDuration(0.25), { fade_type: "slow", fade_duration: 0.25 });

  const quick = makeSched({
    id: "q30",
    days: ["mon"],
    time: "21:00",
    resolved_start_time: "21:00",
    fade_type: "slow",
    fade_duration: 0.5,
  });
  const bars = buildTimelineBars([quick], "mon", "2026-12-07", []);
  assert.equal(bars[0].timeRangeLabel, "21:00 (30s fade)");
});

test("validateDraft catches missing name, days, and devices and isSettingsDirty ignores hidden_entities", () => {
  const empty = makeSched({ id: "", name: "  ", days: [], entities: [] });
  const issues = validateDraft(empty);
  assert.deepEqual(
    issues.map((i) => i.field),
    ["name", "days", "entities"],
  );

  // One-Off schedules do not require recurring days
  const oneOff = makeSched({ id: "", name: "Movie", is_one_off: true, days: [], entities: ["light.a"] });
  assert.deepEqual(validateDraft(oneOff), []);

  assert.equal(
    isSettingsDirty({ ...SETTINGS, hidden_entities: ["light.x"] }, SETTINGS),
    false,
  );
  assert.equal(
    isSettingsDirty({ ...SETTINGS, default_transition: 2 }, SETTINGS),
    true,
  );
  assert.equal(
    isSettingsDirty(
      { ...SETTINGS, presets: { ...SETTINGS.presets, cosy: 2200 } },
      SETTINGS,
    ),
    true,
  );

  const withAway: StudioSettings = { ...SETTINGS, away_mode: defaultAwayMode() };
  assert.equal(isSettingsDirty(structuredClone(withAway), withAway), false);
  assert.equal(
    isSettingsDirty(
      { ...withAway, away_mode: { ...defaultAwayMode(), enabled: true, randomize_window_min: 45 } },
      withAway,
    ),
    true,
  );

  assert.equal(
    describeAwayModeSummary(
      {
        ...defaultAwayMode(),
        enabled: true,
        randomize_enabled: true,
        randomize_window_min: 30,
        activity_enabled: true,
        activity_start_type: "sunset",
        activity_end_time: "23:00",
        activity_entities: ["light.a", "light.b"],
      },
      1,
      "18:42",
    ),
    "±30m random times · Activity Sunset (18:42) → 23:00 (2 lights · 1 active now)",
  );
  assert.equal(
    describeAwayModeSummary(
      { ...defaultAwayMode(), enabled: true, randomize_enabled: false, activity_enabled: false },
      0,
    ),
    "Enabled (no rules active yet)",
  );

  // Timeline shows today's jittered time on Today, and base time on future days (#6)
  const jittered = makeSched({
    id: "j1",
    days: ["mon", "tue"],
    time: "18:00",
    resolved_start_time: "18:24",
    away_jitter_start_min: 24,
    has_off_time: true,
    off_time: "22:00",
    resolved_off_time: "21:45",
    away_jitter_off_min: -15,
  });
  const monBars = buildTimelineBars([jittered], "mon", "2026-12-07", []);
  const tueBars = buildTimelineBars([jittered], "tue", "2026-12-07", []);
  assert.equal(monBars[0].timeRangeLabel, "18:24 → 21:45");
  assert.equal(tueBars[0].timeRangeLabel, "18:00 → 22:00");
});

test("addMinutesHhmm, formatOverrideBadge, and buildTimelineBars honor one-time overrides", () => {
  assert.equal(addMinutesHhmm("07:00", 90), "08:30");
  assert.equal(addMinutesHhmm("23:30", 60), "00:30");
  assert.equal(addMinutesHhmm("00:15", -30), "23:45");

  const movedMorning = makeSched({
    id: "m1",
    days: ["mon", "tue"],
    time: "07:00",
    resolved_start_time: "07:00",
    has_off_time: true,
    off_time: "08:30",
    resolved_off_time: "08:30",
    next_override: {
      for_date: "2026-12-07",
      mode: "cycle",
      start_date: "2026-12-07",
      start_time: "08:30",
      off_date: "2026-12-07",
      off_time: "10:00",
    },
    override_active: true,
  });

  assert.equal(formatOverrideBadge(movedMorning, "2026-12-07"), "Moved 08:30 → 10:00 · Today");
  assert.equal(formatOverrideBadge(movedMorning, "2026-12-06"), "Moved 08:30 → 10:00 · Tomorrow");

  // On Monday 2026-12-07 (overridden): normal 07:00->08:30 is replaced by 08:30->10:00 One-time
  const monBars = buildTimelineBars([movedMorning], "mon", "2026-12-07", []);
  assert.equal(monBars.length, 1);
  assert.equal(monBars[0].timeRangeLabel, "08:30 → 10:00");
  assert.equal(monBars[0].isOneTimeOverride, true);

  // On Tuesday 2026-12-08 (normal): unaffected
  const tueBars = buildTimelineBars([movedMorning], "tue", "2026-12-07", []);
  assert.equal(tueBars.length, 1);
  assert.equal(tueBars[0].timeRangeLabel, "07:00 → 08:30");
  assert.equal(Boolean(tueBars[0].isOneTimeOverride), false);

  // Mid-cycle off_only push across midnight shows head (+1d) on Mon and overnight tail on Tue
  const lateEve = makeSched({
    id: "e1",
    days: ["mon"],
    time: "17:30",
    resolved_start_time: "17:30",
    has_off_time: true,
    off_time: "22:30",
    resolved_off_time: "22:30",
    next_override: {
      for_date: "2026-12-07",
      mode: "off_only",
      start_date: "",
      start_time: "",
      off_date: "2026-12-08",
      off_time: "00:30",
    },
    override_active: true,
  });
  assert.equal(formatOverrideBadge(lateEve, "2026-12-07"), "Off at 00:30 · Tomorrow");
  const eveMon = buildTimelineBars([lateEve], "mon", "2026-12-07", []);
  assert.equal(eveMon[0].timeRangeLabel, "17:30 → 00:30 (+1d)");
  assert.equal(eveMon[0].isOneTimeOverride, true);
  const eveTue = buildTimelineBars([lateEve], "tue", "2026-12-07", []);
  assert.equal(eveTue.length, 1);
  assert.equal(eveTue[0].isOvernightTail, true);
  assert.equal(eveTue[0].timeRangeLabel, "00:00 → 00:30");
});

test("resolveDraftEntities, formatTargetSummary, and validateDraft handle dynamic floors and areas", () => {
  const devs: DeviceItem[] = [
    {
      entity_id: "light.lounge_a",
      name: "Lounge A",
      domain: "light",
      state: "off",
      available: true,
      area_id: "lounge",
      area_name: "Lounge",
      floor_id: "ground",
      floor_name: "Downstairs",
      floor_level: 0,
      is_dimmable: true,
      supports_color_temp: true,
      min_color_temp_kelvin: 2000,
      max_color_temp_kelvin: 6500,
      hidden: false,
    },
    {
      entity_id: "light.kitchen_a",
      name: "Kitchen A",
      domain: "light",
      state: "off",
      available: true,
      area_id: "kitchen",
      area_name: "Kitchen",
      floor_id: "ground",
      floor_name: "Downstairs",
      floor_level: 0,
      is_dimmable: true,
      supports_color_temp: true,
      min_color_temp_kelvin: 2000,
      max_color_temp_kelvin: 6500,
      hidden: false,
    },
    {
      entity_id: "light.bed_a",
      name: "Bed A",
      domain: "light",
      state: "off",
      available: true,
      area_id: "bedroom",
      area_name: "Bedroom",
      floor_id: "upstairs",
      floor_name: "Upstairs",
      floor_level: 1,
      is_dimmable: true,
      supports_color_temp: true,
      min_color_temp_kelvin: 2000,
      max_color_temp_kelvin: 6500,
      hidden: false,
    },
  ];

  const dyn = makeSched({
    id: "d1",
    name: "Evening Downstairs",
    entities: ["light.bed_a"],
    floors: ["ground"],
    areas: [],
    exclude_entities: ["light.kitchen_a"],
  });
  assert.deepEqual(resolveDraftEntities(dyn, devs), ["light.bed_a", "light.lounge_a"]);
  assert.equal(formatTargetSummary(dyn, devs), "Downstairs · 2 devices");
  assert.deepEqual(validateDraft({ ...dyn, entities: [] }), []);
});

test("computeTimelineDrag snaps to 5m, clamps 15m min gap, preserves sun_offset within +-180m, and handles overnight + single-action bars", () => {
  const daySun = { sunrise: "08:00", sunset: "16:00" };
  const paired = makeSched({
    id: "p1",
    days: ["mon"],
    time: "07:00",
    resolved_start_time: "07:00",
    has_off_time: true,
    off_time: "09:00",
    resolved_off_time: "09:00",
  });
  const [pBar] = buildTimelineBars([paired], "mon", "2026-12-07", []);

  // Drag start +22m -> snaps to +20m (07:20)
  const startDrag = computeTimelineDrag(pBar, "start", 22, "edit", daySun);
  assert.equal(startDrag.startMin, 440);
  assert.equal(startDrag.offMin, 540);
  assert.equal(startDrag.changed, true);

  // Drag start past off - 15m -> clamped to 08:45 (525)
  const clampedStart = computeTimelineDrag(pBar, "start", 200, "edit", daySun);
  assert.equal(clampedStart.startMin, 525);

  // Drag whole bar +33m -> snaps to +35m (07:35 -> 09:35, preserves 2h duration)
  const moveDrag = computeTimelineDrag(pBar, "move", 33, "edit", daySun);
  assert.equal(moveDrag.startMin, 455);
  assert.equal(moveDrag.offMin, 575);

  // Sun-triggered bar in edit mode preserves trigger_type and clamps sun_offset at +-180m
  const sunsetSched = makeSched({
    id: "sun1",
    days: ["mon"],
    trigger_type: "sunset",
    sun_offset: -15,
    time: "15:45",
    resolved_start_time: "15:45",
    has_off_time: true,
    off_trigger_type: "time",
    off_time: "22:30",
    resolved_off_time: "22:30",
  });
  const [sunBar] = buildTimelineBars([sunsetSched], "mon", "2026-12-07", [], {
    "2026-12-07": daySun,
  });
  const sunOverDrag = computeTimelineDrag(sunBar, "start", -300, "edit", daySun);
  assert.equal(sunOverDrag.startMin, 16 * 60 - 180); // 13:00 (Sunset -180m)
  assert.equal(sunOverDrag.clampedSunLimit, true);
  const editedSun = buildTimelineEditSchedule(sunBar, sunOverDrag, daySun);
  assert.equal(editedSun.trigger_type, "sunset");
  assert.equal(editedSun.sun_offset, -180);
  assert.equal(editedSun.off_time, "22:30");

  // Overnight head & tail dragging
  const overnight = makeSched({
    id: "ov1",
    days: ["mon"],
    time: "22:00",
    resolved_start_time: "22:00",
    has_off_time: true,
    off_time: "01:30",
    resolved_off_time: "01:30",
  });
  const [headBar] = buildTimelineBars([overnight], "mon", "2026-12-07", []);
  const [tailBar] = buildTimelineBars([overnight], "tue", "2026-12-07", []);
  assert.equal(headBar.isOvernightHead, true);
  assert.equal(tailBar.isOvernightTail, true);

  const headMove = computeTimelineDrag(headBar, "move", 30, "edit", daySun);
  assert.equal(headMove.startMin, 22 * 60 + 30);
  assert.equal(headMove.offMin, 120); // 02:00

  const tailEnd = computeTimelineDrag(tailBar, "end", 45, "edit", daySun);
  assert.equal(tailEnd.startMin, 22 * 60);
  assert.equal(tailEnd.offMin, 135); // 02:15

  // Single-action schedule slides startMin on move
  const single = makeSched({
    id: "bed",
    days: ["mon"],
    action: "off",
    time: "23:00",
    resolved_start_time: "23:00",
    has_off_time: false,
  });
  const [bedBar] = buildTimelineBars([single], "mon", "2026-12-07", []);
  const bedMove = computeTimelineDrag(bedBar, "move", -30, "edit", daySun);
  assert.equal(bedMove.startMin, 22 * 60 + 30);
  assert.equal(bedMove.offMin, null);
});

test("getBarDragCapabilities and buildTimelineMoveOnceRequest enforce permissions, One-Offs, mid-cycle off_only, and future for_date", () => {
  const daySun = { sunrise: "08:00", sunset: "16:00" };
  const recurring = makeSched({
    id: "rec1",
    days: ["mon", "thu"],
    time: "07:00",
    resolved_start_time: "07:00",
    has_off_time: true,
    off_time: "09:00",
    resolved_off_time: "09:00",
  });
  const [thuBar] = buildTimelineBars([recurring], "thu", "2026-12-07", []);
  assert.equal(thuBar.targetDateIso, "2026-12-10");

  // Non-admin (canEdit=false) blocked in edit mode, allowed in move_once mode
  const nonAdminEdit = getBarDragCapabilities(thuBar, "edit", false, "2026-12-07");
  assert.equal(nonAdminEdit.canMove, false);
  const nonAdminMove = getBarDragCapabilities(thuBar, "move_once", false, "2026-12-07");
  assert.equal(nonAdminMove.canStart, true);
  assert.equal(nonAdminMove.canEnd, true);
  assert.equal(nonAdminMove.canMove, true);

  const thuMove = computeTimelineDrag(thuBar, "move", 60, "move_once", daySun);
  assert.deepEqual(buildTimelineMoveOnceRequest(thuBar, thuMove, false), {
    schedule_id: "rec1",
    for_date: "2026-12-10",
    start_time: "08:00",
    off_time: "10:00",
  });

  // Mid-cycle today locks start/move and emits off_only payload (no start_time)
  const midCycle = makeSched({ ...recurring, next_run_leg: "off" });
  const [monBar] = buildTimelineBars([midCycle], "mon", "2026-12-07", []);
  const midCaps = getBarDragCapabilities(monBar, "move_once", true, "2026-12-07");
  assert.equal(midCaps.isMidCycleOffOnly, true);
  assert.equal(midCaps.canStart, false);
  assert.equal(midCaps.canMove, false);
  assert.equal(midCaps.canEnd, true);

  const midEnd = computeTimelineDrag(monBar, "end", 30, "move_once", daySun);
  assert.deepEqual(buildTimelineMoveOnceRequest(monBar, midEnd, true), {
    schedule_id: "rec1",
    for_date: "2026-12-07",
    off_time: "09:30",
  });

  // One-Off is not eligible for Move once
  const oneOff = makeSched({ id: "oo1", is_one_off: true, one_off_date: "2026-12-07" });
  const [ooBar] = buildTimelineBars([oneOff], "mon", "2026-12-07", []);
  const ooCaps = getBarDragCapabilities(ooBar, "move_once", true, "2026-12-07");
  assert.equal(ooCaps.canMove, false);

  // Away activity band computation (same-day and overnight)
  const awayBands = getAwayActivityBands(
    {
      ...defaultAwayMode(),
      enabled: true,
      activity_enabled: true,
      activity_start_type: "sunset",
      activity_end_time: "23:00",
      activity_entities: ["light.lamp"],
    },
    daySun,
  );
  assert.equal(awayBands.length, 1);
  assert.ok(Math.abs(awayBands[0].leftPct - (16 / 24) * 100) < 0.1);
  assert.ok(Math.abs(awayBands[0].widthPct - (7 / 24) * 100) < 0.1);
});

test("THIRD_PARTY_LICENSES.md credits every bundled runtime dependency and manifest requirement", () => {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
  const noticesPath = resolve(repoRoot, "THIRD_PARTY_LICENSES.md");
  assert.ok(existsSync(noticesPath), "THIRD_PARTY_LICENSES.md must exist at repo root");
  const notices = readFileSync(noticesPath, "utf8");

  // Collect direct + transitive runtime frontend dependencies bundled into schedule-studio-card.js
  const frontendPkg = JSON.parse(
    readFileSync(resolve(repoRoot, "frontend/package.json"), "utf8"),
  ) as { dependencies?: Record<string, string> };
  const visited = new Map<string, string>();
  const queue = Object.keys(frontendPkg.dependencies ?? {});
  while (queue.length > 0) {
    const pkgName = queue.shift()!;
    if (visited.has(pkgName) || pkgName.startsWith("@types/")) continue;
    const pkgPath = resolve(repoRoot, "frontend/node_modules", pkgName, "package.json");
    const pkgJson = JSON.parse(readFileSync(pkgPath, "utf8")) as {
      license?: string;
      dependencies?: Record<string, string>;
    };
    visited.set(pkgName, pkgJson.license ?? "");
    for (const dep of Object.keys(pkgJson.dependencies ?? {})) {
      if (!visited.has(dep)) queue.push(dep);
    }
  }

  for (const [pkgName, license] of visited) {
    assert.ok(
      notices.includes(pkgName),
      `THIRD_PARTY_LICENSES.md is missing bundled dependency '${pkgName}'`,
    );
    if (license) {
      assert.ok(
        notices.includes(license),
        `THIRD_PARTY_LICENSES.md is missing license '${license}' for '${pkgName}'`,
      );
    }
  }

  // Also ensure any Python manifest.json requirements are documented
  const manifest = JSON.parse(
    readFileSync(resolve(repoRoot, "custom_components/schedule_studio/manifest.json"), "utf8"),
  ) as { requirements?: string[] };
  for (const req of manifest.requirements ?? []) {
    const pkgName = req.split(/[=<>!~[\s]/)[0];
    assert.ok(
      notices.toLowerCase().includes(pkgName.toLowerCase()),
      `THIRD_PARTY_LICENSES.md is missing Python requirement '${pkgName}'`,
    );
  }
});
