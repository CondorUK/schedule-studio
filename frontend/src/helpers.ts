import type {
  AwayModeSettings,
  ConflictItem,
  DeviceItem,
  KelvinRangeInfo,
  ScheduleItem,
  StudioSettings,
  SunDayTimes,
  SunTimesInfo,
  TriggerType,
  WeekdayKey,
} from "./types.ts";

export const WEEKDAYS: readonly { key: WeekdayKey; short: string; label: string }[] = [
  { key: "mon", short: "M", label: "Mon" },
  { key: "tue", short: "T", label: "Tue" },
  { key: "wed", short: "W", label: "Wed" },
  { key: "thu", short: "T", label: "Thu" },
  { key: "fri", short: "F", label: "Fri" },
  { key: "sat", short: "S", label: "Sat" },
  { key: "sun", short: "S", label: "Sun" },
];

const JS_DAY_TO_KEY: readonly WeekdayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function parseHhmm(value: string | null | undefined): number | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!/^\d{1,2}:\d{2}$/.test(trimmed)) return null;
  const [hs, ms] = trimmed.split(":");
  const h = Number(hs);
  const m = Number(ms);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

export function formatHhmm(minutes: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(minutes)));
  const h = String(Math.floor(clamped / 60)).padStart(2, "0");
  const m = String(clamped % 60).padStart(2, "0");
  return `${h}:${m}`;
}

export function getEffectiveFadeDuration(
  schedule: Pick<ScheduleItem, "fade_type" | "fade_duration">,
): number {
  return schedule.fade_type === "fast" || schedule.fade_duration <= 0 ? 0 : schedule.fade_duration;
}

export function patchFadeDuration(
  minutes: number,
): Pick<ScheduleItem, "fade_type" | "fade_duration"> {
  return minutes <= 0
    ? { fade_type: "fast", fade_duration: 0 }
    : { fade_type: "slow", fade_duration: minutes };
}

export function formatFadeDuration(minutes: number, defaultTransition?: number): string {
  if (minutes <= 0) {
    return defaultTransition != null ? `Instant (${defaultTransition}s)` : "Instant";
  }
  if (minutes < 1) {
    return `${Math.round(minutes * 60)}s`;
  }
  return `${minutes} min`;
}

export function kelvinToRgb(kelvin: number): string {
  const k = Math.max(1500, Math.min(9000, kelvin));
  if (k <= 6500) {
    const t = (k - 1500) / 5000;
    // 1500K deep amber -> 4000K warm white -> 6500K crisp daylight white
    const r = Math.round(255 - Math.max(0, t - 0.65) * 40);
    const g = Math.round(120 + Math.min(1, t * 1.35) * 125);
    const b = Math.round(35 + Math.pow(t, 1.35) * 220);
    return `${r}, ${g}, ${b}`;
  }
  // 6500K -> 9000K cool sky-blue tint
  const u = (k - 6500) / 2500;
  const r = Math.round(241 - u * 70);
  const g = Math.round(245 - u * 35);
  return `${r}, ${g}, 255`;
}

export function resolveEffectiveKelvinRange(
  settings: StudioSettings,
  detected?: KelvinRangeInfo,
): { min: number; max: number; isOverride: boolean } {
  if (
    settings.kelvin_range_override &&
    typeof settings.kelvin_min === "number" &&
    typeof settings.kelvin_max === "number" &&
    settings.kelvin_min < settings.kelvin_max
  ) {
    return {
      min: Math.max(1000, Math.min(9900, Math.round(settings.kelvin_min))),
      max: Math.max(1100, Math.min(10000, Math.round(settings.kelvin_max))),
      isOverride: true,
    };
  }
  if (detected && detected.workable_min < detected.workable_max) {
    return {
      min: detected.workable_min,
      max: detected.workable_max,
      isOverride: false,
    };
  }
  return { min: 2000, max: 6500, isOverride: false };
}

export function findClampedDevices(
  kelvin: number,
  entityIds: readonly string[],
  devices: readonly DeviceItem[],
): DeviceItem[] {
  const byId = new Map(devices.map((d) => [d.entity_id, d]));
  const clamped: DeviceItem[] = [];
  for (const eid of entityIds) {
    const dev = byId.get(eid);
    if (!dev || !(dev.has_kelvin_bounds ?? dev.supports_color_temp)) continue;
    if (kelvin < dev.min_color_temp_kelvin || kelvin > dev.max_color_temp_kelvin) {
      clamped.push(dev);
    }
  }
  return clamped;
}

export interface ScheduleBucket {
  key: "morning" | "afternoon" | "evening" | "night";
  label: string;
  icon: string;
  items: ScheduleItem[];
}

export function bucketSchedules(
  schedules: readonly ScheduleItem[],
  buckets: StudioSettings["buckets"],
): ScheduleBucket[] {
  const mStart = parseHhmm(buckets.morning) ?? 300;
  const aStart = parseHhmm(buckets.afternoon) ?? 720;
  const eStart = parseHhmm(buckets.evening) ?? 960;
  const nStart = parseHhmm(buckets.night) ?? 1260;

  const groups: Record<ScheduleBucket["key"], ScheduleBucket> = {
    morning: { key: "morning", label: "Morning", icon: "mdi:weather-sunset-up", items: [] },
    afternoon: { key: "afternoon", label: "Afternoon", icon: "mdi:weather-sunny", items: [] },
    evening: { key: "evening", label: "Evening", icon: "mdi:weather-sunset-down", items: [] },
    night: { key: "night", label: "Bedtime", icon: "mdi:weather-night", items: [] },
  };

  for (const sched of schedules) {
    const min = parseHhmm(sched.resolved_start_time ?? sched.time) ?? 0;
    let target: ScheduleBucket["key"] = "night";
    if (min >= mStart && min < aStart) target = "morning";
    else if (min >= aStart && min < eStart) target = "afternoon";
    else if (min >= eStart && min < nStart) target = "evening";
    groups[target].items.push(sched);
  }

  for (const grp of Object.values(groups)) {
    grp.items.sort(
      (a, b) =>
        (parseHhmm(a.resolved_start_time ?? a.time) ?? 0) -
        (parseHhmm(b.resolved_start_time ?? b.time) ?? 0),
    );
  }

  return [groups.morning, groups.afternoon, groups.evening, groups.night].filter(
    (g) => g.items.length > 0,
  );
}

function parseUtcDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

function toIsoDate(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatShortDate(iso: string): string {
  if (!iso || iso.length < 10) return "";
  const dt = parseUtcDate(iso);
  return `${dt.getUTCDate()} ${SHORT_MONTHS[dt.getUTCMonth()]}`;
}

export function addDaysIso(iso: string, delta: number): string {
  const dt = parseUtcDate(iso);
  dt.setUTCDate(dt.getUTCDate() + delta);
  return toIsoDate(dt);
}

export function weekdayFromIso(iso: string): WeekdayKey {
  return JS_DAY_TO_KEY[parseUtcDate(iso).getUTCDay()];
}

export function upcomingWeekdayDates(todayIso: string): {
  key: WeekdayKey;
  short: string;
  label: string;
  iso: string;
  isToday: boolean;
  shortDate: string;
}[] {
  const byKey = new Map<WeekdayKey, { iso: string; isToday: boolean }>();
  for (let offset = 0; offset < 7; offset += 1) {
    const iso = addDaysIso(todayIso, offset);
    byKey.set(weekdayFromIso(iso), { iso, isToday: offset === 0 });
  }
  return WEEKDAYS.map((w) => {
    const entry = byKey.get(w.key) ?? { iso: todayIso, isToday: false };
    return {
      ...w,
      iso: entry.iso,
      isToday: entry.isToday,
      shortDate: formatShortDate(entry.iso),
    };
  });
}

export interface TimelineBar {
  key: string;
  schedule: ScheduleItem;
  leftPct: number;
  widthPct: number;
  fadeInPct: number;
  fadeOutPct: number;
  isSpan: boolean;
  isOvernightHead: boolean;
  isOvernightTail: boolean;
  hasConflict: boolean;
  oneOffLabel: string;
  isOneTimeOverride?: boolean;
  timeRangeLabel: string;
  startMin: number;
  offMin: number | null;
  targetDateIso: string;
  viewDateIso: string;
  isSkippedDay: boolean;
  sunTriggerLabel: string;
  awayJitterMin: number;
}

export type TimelineDragMode = "edit" | "move_once";
export type TimelineDragKind = "start" | "end" | "move";

export interface TimelineDragCapabilities {
  canStart: boolean;
  canEnd: boolean;
  canMove: boolean;
  isMidCycleOffOnly: boolean;
  reason?: string;
}

export interface TimelineDragPreview {
  startMin: number;
  offMin: number | null;
  leftPct: number;
  widthPct: number;
  guidePct: number;
  tooltip: string;
  timeRangeLabel: string;
  clampedSunLimit: boolean;
  changed: boolean;
}

export interface AwayActivityBand {
  leftPct: number;
  widthPct: number;
  label: string;
}

export function getSunTimesForDate(
  sunTimes: SunTimesInfo,
  sunTimesByDate: Readonly<Record<string, SunDayTimes>> | undefined,
  isoDate: string,
): SunDayTimes {
  const entry = sunTimesByDate?.[isoDate];
  return entry ? { sunrise: entry.sunrise, sunset: entry.sunset } : { sunrise: sunTimes.sunrise, sunset: sunTimes.sunset };
}

function resolveLegMinutesForDay(
  triggerType: TriggerType,
  timeStr: string,
  sunOffset: number,
  hasEarliest: boolean,
  earliestStr: string,
  hasLatest: boolean,
  latestStr: string,
  fallbackResolved: string | null | undefined,
  daySun: SunDayTimes | undefined,
  allowJitteredFallback = true,
): number | null {
  if (triggerType === "time") {
    return parseHhmm(
      allowJitteredFallback ? (fallbackResolved ?? timeStr) : (timeStr || fallbackResolved),
    );
  }
  if (!daySun) {
    return parseHhmm(fallbackResolved ?? timeStr);
  }
  const base = parseHhmm(triggerType === "sunrise" ? daySun.sunrise : daySun.sunset);
  if (base === null) return parseHhmm(fallbackResolved ?? timeStr);
  const offset = Math.max(-180, Math.min(180, Math.round(sunOffset || 0)));
  let total = Math.max(0, Math.min(1439, base + offset));
  const earliest = hasEarliest ? parseHhmm(earliestStr) : null;
  const latest = hasLatest ? parseHhmm(latestStr) : null;
  if (!(earliest !== null && latest !== null && earliest > latest)) {
    if (earliest !== null && total < earliest) total = earliest;
    if (latest !== null && total > latest) total = latest;
  }
  return total;
}

export function buildTimelineBars(
  schedules: readonly ScheduleItem[],
  dayKey: WeekdayKey,
  todayIso: string,
  conflicts: readonly ConflictItem[],
  sunTimesByDate?: Readonly<Record<string, SunDayTimes>>,
): TimelineBar[] {
  const upcoming = upcomingWeekdayDates(todayIso);
  const selectedDay = upcoming.find((d) => d.key === dayKey);
  const targetIso = selectedDay?.iso ?? todayIso;
  const prevIso = addDaysIso(targetIso, -1);
  const prevKey = weekdayFromIso(prevIso);
  const targetSun = sunTimesByDate?.[targetIso];
  const prevSun = sunTimesByDate?.[prevIso] ?? targetSun;

  const conflictIds = new Set<string>();
  for (const c of conflicts) {
    if (c.days.includes(dayKey)) {
      conflictIds.add(c.schedule_a_id);
      conflictIds.add(c.schedule_b_id);
    }
  }

  const bars: TimelineBar[] = [];

  for (const sched of schedules) {
    if (!sched.enabled) continue;
    const useStartResolved = targetIso === todayIso || !sched.away_jitter_start_min;
    const useOffResolved = targetIso === todayIso || !sched.away_jitter_off_min;
    const startMin = resolveLegMinutesForDay(
      sched.trigger_type,
      sched.time,
      sched.sun_offset,
      sched.has_earliest,
      sched.earliest_time,
      sched.has_latest,
      sched.latest_time,
      sched.resolved_start_time,
      targetSun,
      useStartResolved,
    );
    if (startMin === null) continue;
    const offMin =
      sched.has_off_time && sched.action === "on"
        ? resolveLegMinutesForDay(
            sched.off_trigger_type,
            sched.off_time,
            sched.off_sun_offset,
            sched.off_has_earliest,
            sched.off_earliest_time,
            sched.off_has_latest,
            sched.off_latest_time,
            sched.resolved_off_time,
            targetSun,
            useOffResolved,
          )
        : null;
    const isOvernight = offMin !== null && offMin < startMin;
    const prevStartMin =
      offMin !== null
        ? resolveLegMinutesForDay(
            sched.trigger_type,
            sched.time,
            sched.sun_offset,
            sched.has_earliest,
            sched.earliest_time,
            sched.has_latest,
            sched.latest_time,
            sched.resolved_start_time,
            prevSun,
            !sched.away_jitter_start_min,
          )
        : null;
    const prevWasOvernight = offMin !== null && prevStartMin !== null && offMin < prevStartMin;
    const fadeMin = sched.fade_type === "slow" ? Math.max(0, sched.fade_duration) : 0;

    const startsOnDay = sched.is_one_off
      ? sched.one_off_date === targetIso
      : sched.days.includes(dayKey);
    const tailFromPrev =
      prevWasOvernight &&
      (sched.is_one_off ? sched.one_off_date === prevIso : sched.days.includes(prevKey));

    const oneOffLabel = sched.is_one_off ? formatShortDate(sched.one_off_date) : "";
    const hasConflict = conflictIds.has(sched.id);
    const ov = !sched.is_one_off ? (sched.next_override ?? null) : null;
    const sunTriggerLabel =
      sched.trigger_type === "sunrise" || sched.trigger_type === "sunset"
        ? `${sched.trigger_type === "sunrise" ? "Sunrise" : "Sunset"}${
            sched.sun_offset === 0
              ? ""
              : sched.sun_offset > 0
                ? ` +${sched.sun_offset}m`
                : ` ${sched.sun_offset}m`
          }`
        : "";
    const awayJitterMin = targetIso === todayIso ? (sched.away_jitter_start_min ?? 0) : 0;
    const isStartSkippedDay = Boolean(
      sched.skip_active && sched.skip_mode === "cycle" && sched.skip_date === targetIso,
    );
    const isTailSkippedDay = Boolean(
      sched.skip_active &&
        ((sched.skip_mode === "off_only" && sched.skip_date === targetIso) ||
          (sched.skip_mode === "cycle" && sched.skip_date === prevIso)),
    );

    const normalStartSuppressed = Boolean(ov && ov.mode === "cycle" && ov.for_date === targetIso);
    const normalTailSuppressed = Boolean(
      ov &&
        ((ov.mode === "cycle" && ov.for_date === prevIso) ||
          (ov.mode === "off_only" && ov.for_date === targetIso)),
    );
    const offReplacedToday = Boolean(
      ov && ov.mode === "off_only" && ov.for_date === targetIso && offMin !== null,
    );

    if (tailFromPrev && !normalTailSuppressed && offMin !== null && offMin > 0) {
      const widthPct = (offMin / 1440) * 100;
      const fadeOutPct = fadeMin > 0 ? Math.min(widthPct, (fadeMin / 1440) * 100) : 0;
      bars.push({
        key: `${sched.id}_tail`,
        schedule: sched,
        leftPct: 0,
        widthPct,
        fadeInPct: 0,
        fadeOutPct,
        isSpan: true,
        isOvernightHead: false,
        isOvernightTail: true,
        hasConflict,
        oneOffLabel,
        timeRangeLabel: `00:00 → ${formatHhmm(offMin)}`,
        startMin: prevStartMin ?? startMin,
        offMin,
        targetDateIso: prevIso,
        viewDateIso: targetIso,
        isSkippedDay: isTailSkippedDay,
        sunTriggerLabel: "",
        awayJitterMin: 0,
      });
    }

    if (startsOnDay && !normalStartSuppressed) {
      const leftPct = (startMin / 1440) * 100;
      let effOffMin = offMin;
      let effOvernight = isOvernight;
      let isMovedOff = false;
      if (offReplacedToday && ov) {
        const parsedOvOff = parseHhmm(ov.off_time);
        if (parsedOvOff !== null) {
          effOffMin = parsedOvOff;
          effOvernight = ov.off_date !== targetIso || parsedOvOff < startMin;
          isMovedOff = true;
        }
      }
      if (effOffMin !== null) {
        const endMin = effOvernight ? 1440 : Math.max(startMin + 15, effOffMin);
        const widthPct = Math.max(1.2, ((endMin - startMin) / 1440) * 100);
        const fadeInPct = fadeMin > 0 ? Math.min(widthPct, (fadeMin / 1440) * 100) : 0;
        const fadeOutPct =
          !effOvernight && fadeMin > 0 ? Math.min(widthPct, (fadeMin / 1440) * 100) : 0;
        bars.push({
          key: `${sched.id}_head`,
          schedule: sched,
          leftPct,
          widthPct: Math.min(100 - leftPct, widthPct),
          fadeInPct,
          fadeOutPct,
          isSpan: true,
          isOvernightHead: effOvernight,
          isOvernightTail: false,
          hasConflict,
          oneOffLabel,
          isOneTimeOverride: isMovedOff,
          timeRangeLabel: `${formatHhmm(startMin)} → ${formatHhmm(effOffMin)}${effOvernight ? " (+1d)" : ""}`,
          startMin,
          offMin: effOffMin,
          targetDateIso: targetIso,
          viewDateIso: targetIso,
          isSkippedDay:
            isStartSkippedDay ||
            Boolean(sched.skip_active && sched.skip_mode === "off_only" && sched.skip_date === targetIso),
          sunTriggerLabel,
          awayJitterMin,
        });
      } else {
        const spanMin = Math.max(20, fadeMin);
        const widthPct = Math.min(100 - leftPct, (spanMin / 1440) * 100);
        bars.push({
          key: `${sched.id}_pt`,
          schedule: sched,
          leftPct,
          widthPct,
          fadeInPct: sched.action === "on" && fadeMin > 0 ? widthPct : 0,
          fadeOutPct: sched.action === "off" && fadeMin > 0 ? widthPct : 0,
          isSpan: false,
          isOvernightHead: false,
          isOvernightTail: false,
          hasConflict,
          oneOffLabel,
          timeRangeLabel: `${formatHhmm(startMin)}${fadeMin > 0 ? ` (${formatFadeDuration(fadeMin)} fade)` : ""}`,
          startMin,
          offMin: null,
          targetDateIso: targetIso,
          viewDateIso: targetIso,
          isSkippedDay: isStartSkippedDay,
          sunTriggerLabel,
          awayJitterMin,
        });
      }
    }

    // Render moved one-time override bars on their target date(s)
    if (ov) {
      const ovStartMin = ov.mode === "cycle" ? parseHhmm(ov.start_time) : null;
      const ovOffMin = ov.off_time ? parseHhmm(ov.off_time) : null;

      if (ov.mode === "cycle" && ov.start_date === targetIso && ovStartMin !== null) {
        const leftPct = (ovStartMin / 1440) * 100;
        if (ovOffMin !== null && ov.off_date) {
          const ovOvernight = ov.off_date !== ov.start_date || ovOffMin < ovStartMin;
          const endMin = ovOvernight ? 1440 : Math.max(ovStartMin + 15, ovOffMin);
          const widthPct = Math.max(1.2, ((endMin - ovStartMin) / 1440) * 100);
          const fadeInPct = fadeMin > 0 ? Math.min(widthPct, (fadeMin / 1440) * 100) : 0;
          const fadeOutPct =
            !ovOvernight && fadeMin > 0 ? Math.min(widthPct, (fadeMin / 1440) * 100) : 0;
          bars.push({
            key: `${sched.id}_ov_head`,
            schedule: sched,
            leftPct,
            widthPct: Math.min(100 - leftPct, widthPct),
            fadeInPct,
            fadeOutPct,
            isSpan: true,
            isOvernightHead: ovOvernight,
            isOvernightTail: false,
            hasConflict: false,
            oneOffLabel: "",
            isOneTimeOverride: true,
            timeRangeLabel: `${formatHhmm(ovStartMin)} → ${formatHhmm(ovOffMin)}${ovOvernight ? " (+1d)" : ""}`,
            startMin: ovStartMin,
            offMin: ovOffMin,
            targetDateIso: ov.for_date,
            viewDateIso: targetIso,
            isSkippedDay: false,
            sunTriggerLabel: "",
            awayJitterMin: 0,
          });
        } else {
          const spanMin = Math.max(20, fadeMin);
          const widthPct = Math.min(100 - leftPct, (spanMin / 1440) * 100);
          bars.push({
            key: `${sched.id}_ov_pt`,
            schedule: sched,
            leftPct,
            widthPct,
            fadeInPct: sched.action === "on" && fadeMin > 0 ? widthPct : 0,
            fadeOutPct: sched.action === "off" && fadeMin > 0 ? widthPct : 0,
            isSpan: false,
            isOvernightHead: false,
            isOvernightTail: false,
            hasConflict: false,
            oneOffLabel: "",
            isOneTimeOverride: true,
            timeRangeLabel: `${formatHhmm(ovStartMin)}${fadeMin > 0 ? ` (${formatFadeDuration(fadeMin)} fade)` : ""}`,
            startMin: ovStartMin,
            offMin: null,
            targetDateIso: ov.for_date,
            viewDateIso: targetIso,
            isSkippedDay: false,
            sunTriggerLabel: "",
            awayJitterMin: 0,
          });
        }
      }

      // Overnight tail of a moved cycle OR an off_only push across midnight
      if (
        ovOffMin !== null &&
        ovOffMin > 0 &&
        ov.off_date === targetIso &&
        ((ov.mode === "cycle" && ov.off_date !== ov.start_date) ||
          (ov.mode === "off_only" && ov.off_date !== ov.for_date))
      ) {
        const widthPct = (ovOffMin / 1440) * 100;
        const fadeOutPct = fadeMin > 0 ? Math.min(widthPct, (fadeMin / 1440) * 100) : 0;
        bars.push({
          key: `${sched.id}_ov_tail`,
          schedule: sched,
          leftPct: 0,
          widthPct,
          fadeInPct: 0,
          fadeOutPct,
          isSpan: true,
          isOvernightHead: false,
          isOvernightTail: true,
          hasConflict: false,
          oneOffLabel: "",
          isOneTimeOverride: true,
          timeRangeLabel: `00:00 → ${formatHhmm(ovOffMin)}`,
          startMin: ovStartMin ?? prevStartMin ?? startMin,
          offMin: ovOffMin,
          targetDateIso: ov.for_date,
          viewDateIso: targetIso,
          isSkippedDay: false,
          sunTriggerLabel: "",
          awayJitterMin: 0,
        });
      }
    }
  }

  bars.sort((a, b) => a.leftPct - b.leftPct || a.schedule.name.localeCompare(b.schedule.name));
  return bars;
}

function clampNum(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function formatDurationShort(minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h === 0) return `${rem}m`;
  return rem === 0 ? `${h}h` : `${h}h ${rem}m`;
}

function clampSunMinute(
  triggerType: TriggerType,
  rawMin: number,
  mode: TimelineDragMode,
  daySun: SunDayTimes,
): { minutes: number; clamped: boolean; sunTag: string } {
  if (mode !== "edit" || (triggerType !== "sunrise" && triggerType !== "sunset")) {
    return { minutes: clampNum(rawMin, 0, 1435), clamped: false, sunTag: "" };
  }
  const base = parseHhmm(triggerType === "sunrise" ? daySun.sunrise : daySun.sunset);
  if (base === null) {
    return { minutes: clampNum(rawMin, 0, 1435), clamped: false, sunTag: "" };
  }
  const lo = Math.max(0, base - 180);
  const hi = Math.min(1435, base + 180);
  const clampedVal = clampNum(rawMin, lo, hi);
  const clamped = rawMin < base - 180 || rawMin > base + 180;
  const diff = Math.round(clampedVal - base);
  const name = triggerType === "sunrise" ? "Sunrise" : "Sunset";
  const offsetStr = diff === 0 ? "" : diff > 0 ? ` +${diff}m` : ` ${diff}m`;
  return {
    minutes: clampedVal,
    clamped,
    sunTag: `${name}${offsetStr}${clamped ? " (max)" : ""}`,
  };
}

export function getBarDragCapabilities(
  bar: TimelineBar,
  mode: TimelineDragMode,
  canEdit: boolean,
  todayIso: string,
): TimelineDragCapabilities {
  if (mode === "edit") {
    if (!canEdit) {
      return {
        canStart: false,
        canEnd: false,
        canMove: false,
        isMidCycleOffOnly: false,
        reason: "Switch to Move once to adjust times",
      };
    }
    if (bar.isOvernightTail) {
      return { canStart: false, canEnd: true, canMove: false, isMidCycleOffOnly: false };
    }
    if (bar.isOvernightHead) {
      return { canStart: true, canEnd: false, canMove: true, isMidCycleOffOnly: false };
    }
    if (bar.isSpan) {
      return { canStart: true, canEnd: true, canMove: true, isMidCycleOffOnly: false };
    }
    return { canStart: false, canEnd: false, canMove: true, isMidCycleOffOnly: false };
  }

  // Move once mode
  if (bar.schedule.is_one_off) {
    return {
      canStart: false,
      canEnd: false,
      canMove: false,
      isMidCycleOffOnly: false,
      reason: "One-Off schedule — switch to Edit schedule to move",
    };
  }
  const isMidCycle = Boolean(
    bar.schedule.next_run_leg === "off" &&
      bar.schedule.has_off_time &&
      bar.schedule.action === "on" &&
      (bar.viewDateIso === todayIso ||
        (bar.isOvernightTail && bar.targetDateIso === addDaysIso(todayIso, -1))),
  );
  if (isMidCycle) {
    if (bar.isOvernightHead) {
      return {
        canStart: false,
        canEnd: false,
        canMove: false,
        isMidCycleOffOnly: true,
        reason: "Mid-cycle — switch to tomorrow to drag Auto-Off",
      };
    }
    return { canStart: false, canEnd: true, canMove: false, isMidCycleOffOnly: true };
  }

  if (bar.isOvernightTail) {
    if (bar.targetDateIso < todayIso) {
      return {
        canStart: false,
        canEnd: false,
        canMove: false,
        isMidCycleOffOnly: false,
        reason: "Started yesterday — switch to Edit schedule",
      };
    }
    return { canStart: false, canEnd: true, canMove: false, isMidCycleOffOnly: false };
  }
  if (bar.isOvernightHead) {
    return { canStart: true, canEnd: false, canMove: true, isMidCycleOffOnly: false };
  }
  if (bar.isSpan) {
    return { canStart: true, canEnd: true, canMove: true, isMidCycleOffOnly: false };
  }
  return { canStart: false, canEnd: false, canMove: true, isMidCycleOffOnly: false };
}

export function computeTimelineDrag(
  bar: TimelineBar,
  kind: TimelineDragKind,
  deltaMinutes: number,
  mode: TimelineDragMode,
  daySun: SunDayTimes,
  snapMin = 5,
): TimelineDragPreview {
  const snap = (m: number) => Math.round(m / snapMin) * snapMin;
  const snappedDelta = snap(deltaMinutes);
  const sched = bar.schedule;
  const fadeMin = sched.fade_type === "slow" ? Math.max(0, sched.fade_duration) : 0;

  let nextStart = bar.startMin;
  let nextOff = bar.offMin;
  let clampedSunLimit = false;
  let sunTag = "";
  let guideMin = bar.startMin;

  if (bar.isOvernightTail && bar.offMin !== null) {
    const rawOff = snap(bar.offMin + deltaMinutes);
    const maxOff = Math.max(15, bar.startMin - 15);
    const offRes = clampSunMinute(
      sched.off_trigger_type,
      clampNum(rawOff, 5, Math.min(1435, maxOff)),
      mode,
      daySun,
    );
    nextOff = clampNum(offRes.minutes, 5, Math.min(1435, maxOff));
    clampedSunLimit = offRes.clamped;
    sunTag = offRes.sunTag;
    guideMin = nextOff;
  } else if (bar.isOvernightHead && bar.offMin !== null) {
    if (kind === "start") {
      const minStart = Math.min(1435, bar.offMin + 15);
      const rawStart = snap(bar.startMin + deltaMinutes);
      const startRes = clampSunMinute(
        sched.trigger_type,
        clampNum(rawStart, minStart, 1435),
        mode,
        daySun,
      );
      nextStart = clampNum(startRes.minutes, minStart, 1435);
      clampedSunLimit = startRes.clamped;
      sunTag = startRes.sunTag;
      guideMin = nextStart;
    } else {
      // Slide both start and overnight off together while keeping overnight structure valid
      const minDelta = Math.max(-bar.offMin + 5, -bar.startMin + bar.offMin + 15);
      const maxDelta = 1435 - bar.startMin;
      const effDelta = clampNum(snappedDelta, minDelta, maxDelta);
      const startRes = clampSunMinute(sched.trigger_type, bar.startMin + effDelta, mode, daySun);
      const appliedDelta = startRes.minutes - bar.startMin;
      nextStart = startRes.minutes;
      nextOff = clampNum(bar.offMin + appliedDelta, 5, nextStart - 15);
      clampedSunLimit = startRes.clamped;
      sunTag = startRes.sunTag;
      guideMin = nextStart;
    }
  } else if (bar.isSpan && bar.offMin !== null) {
    if (kind === "start") {
      const rawStart = snap(bar.startMin + deltaMinutes);
      const maxStart = Math.max(0, bar.offMin - 15);
      const startRes = clampSunMinute(
        sched.trigger_type,
        clampNum(rawStart, 0, maxStart),
        mode,
        daySun,
      );
      nextStart = clampNum(startRes.minutes, 0, maxStart);
      clampedSunLimit = startRes.clamped;
      sunTag = startRes.sunTag;
      guideMin = nextStart;
    } else if (kind === "end") {
      const rawOff = snap(bar.offMin + deltaMinutes);
      const minOff = Math.min(1435, bar.startMin + 15);
      const offRes = clampSunMinute(
        sched.off_trigger_type,
        clampNum(rawOff, minOff, 1435),
        mode,
        daySun,
      );
      nextOff = clampNum(offRes.minutes, minOff, 1435);
      clampedSunLimit = offRes.clamped;
      sunTag = offRes.sunTag;
      guideMin = nextOff;
    } else {
      const dur = Math.max(15, bar.offMin - bar.startMin);
      const rawStart = clampNum(snap(bar.startMin + deltaMinutes), 0, 1435 - dur);
      const startRes = clampSunMinute(sched.trigger_type, rawStart, mode, daySun);
      let effStart = clampNum(startRes.minutes, 0, 1435 - dur);
      let effOff = effStart + dur;
      clampedSunLimit = startRes.clamped;
      sunTag = startRes.sunTag;
      if (mode === "edit" && (sched.off_trigger_type === "sunrise" || sched.off_trigger_type === "sunset")) {
        const offRes = clampSunMinute(sched.off_trigger_type, effOff, mode, daySun);
        if (offRes.clamped) {
          effOff = offRes.minutes;
          effStart = clampNum(effOff - dur, 0, effOff - 15);
          clampedSunLimit = true;
        }
      }
      nextStart = effStart;
      nextOff = effOff;
      guideMin = nextStart;
    }
  } else {
    // Single-action point bar
    const rawStart = clampNum(snap(bar.startMin + deltaMinutes), 0, 1435);
    const startRes = clampSunMinute(sched.trigger_type, rawStart, mode, daySun);
    nextStart = startRes.minutes;
    clampedSunLimit = startRes.clamped;
    sunTag = startRes.sunTag;
    guideMin = nextStart;
  }

  let leftPct: number;
  let widthPct: number;
  let timeRangeLabel: string;
  let tooltip: string;

  if (bar.isOvernightTail && nextOff !== null) {
    leftPct = 0;
    widthPct = Math.max(1.2, (nextOff / 1440) * 100);
    timeRangeLabel = `00:00 → ${formatHhmm(nextOff)}`;
    tooltip = `${sunTag ? `${sunTag} · ` : ""}Auto-Off ${formatHhmm(nextOff)}`;
  } else if (bar.isOvernightHead && nextOff !== null) {
    leftPct = (nextStart / 1440) * 100;
    widthPct = Math.max(1.2, ((1440 - nextStart) / 1440) * 100);
    const dur = 1440 - nextStart + nextOff;
    timeRangeLabel = `${formatHhmm(nextStart)} → ${formatHhmm(nextOff)} (+1d)`;
    tooltip = `${sunTag ? `${sunTag} · ` : ""}${formatHhmm(nextStart)} → ${formatHhmm(nextOff)} (+1d · ${formatDurationShort(dur)})`;
  } else if (bar.isSpan && nextOff !== null) {
    leftPct = (nextStart / 1440) * 100;
    const endMin = Math.max(nextStart + 15, nextOff);
    widthPct = Math.min(100 - leftPct, Math.max(1.2, ((endMin - nextStart) / 1440) * 100));
    timeRangeLabel = `${formatHhmm(nextStart)} → ${formatHhmm(nextOff)}`;
    tooltip = `${sunTag ? `${sunTag} · ` : ""}${timeRangeLabel} (${formatDurationShort(nextOff - nextStart)})`;
  } else {
    leftPct = (nextStart / 1440) * 100;
    const spanMin = Math.max(20, fadeMin);
    widthPct = Math.min(100 - leftPct, (spanMin / 1440) * 100);
    timeRangeLabel = `${formatHhmm(nextStart)}${fadeMin > 0 ? ` (${formatFadeDuration(fadeMin)} fade)` : ""}`;
    tooltip = `${sunTag ? `${sunTag} · ` : ""}${timeRangeLabel}`;
  }

  return {
    startMin: nextStart,
    offMin: nextOff,
    leftPct,
    widthPct,
    guidePct: (guideMin / 1440) * 100,
    tooltip,
    timeRangeLabel,
    clampedSunLimit,
    changed: nextStart !== bar.startMin || nextOff !== bar.offMin,
  };
}

export function buildTimelineEditSchedule(
  bar: TimelineBar,
  preview: TimelineDragPreview,
  daySun: SunDayTimes,
): ScheduleItem {
  const next = structuredClone(bar.schedule);
  if (next.trigger_type === "sunrise" || next.trigger_type === "sunset") {
    const base = parseHhmm(next.trigger_type === "sunrise" ? daySun.sunrise : daySun.sunset);
    if (base !== null) {
      next.sun_offset = clampNum(Math.round(preview.startMin - base), -180, 180);
    }
  } else {
    next.time = formatHhmm(preview.startMin);
  }

  if (next.has_off_time && next.action === "on" && preview.offMin !== null) {
    if (next.off_trigger_type === "sunrise" || next.off_trigger_type === "sunset") {
      const offBase = parseHhmm(
        next.off_trigger_type === "sunrise" ? daySun.sunrise : daySun.sunset,
      );
      if (offBase !== null) {
        next.off_sun_offset = clampNum(Math.round(preview.offMin - offBase), -180, 180);
      }
    } else {
      next.off_time = formatHhmm(preview.offMin);
    }
  }
  return next;
}

export function buildTimelineMoveOnceRequest(
  bar: TimelineBar,
  preview: TimelineDragPreview,
  isMidCycleOffOnly: boolean,
): { schedule_id: string; for_date: string; start_time?: string; off_time?: string } {
  if (isMidCycleOffOnly && preview.offMin !== null) {
    return {
      schedule_id: bar.schedule.id,
      for_date: bar.viewDateIso,
      off_time: formatHhmm(preview.offMin),
    };
  }
  const req: { schedule_id: string; for_date: string; start_time?: string; off_time?: string } = {
    schedule_id: bar.schedule.id,
    for_date: bar.targetDateIso,
    start_time: formatHhmm(preview.startMin),
  };
  if (bar.schedule.has_off_time && bar.schedule.action === "on" && preview.offMin !== null) {
    req.off_time = formatHhmm(preview.offMin);
  }
  return req;
}

export function getAwayActivityBands(
  away: AwayModeSettings | undefined,
  daySun: SunDayTimes,
): AwayActivityBand[] {
  if (!away?.enabled || !away.activity_enabled || away.activity_entities.length === 0) {
    return [];
  }
  const startMin =
    away.activity_start_type === "sunset"
      ? parseHhmm(daySun.sunset)
      : parseHhmm(away.activity_start_time);
  const endMin = parseHhmm(away.activity_end_time);
  if (startMin === null || endMin === null || startMin === endMin) return [];
  const label = `${formatHhmm(startMin)}–${formatHhmm(endMin)}`;
  if (endMin > startMin) {
    return [
      {
        leftPct: (startMin / 1440) * 100,
        widthPct: ((endMin - startMin) / 1440) * 100,
        label,
      },
    ];
  }
  // Overnight Away activity window split into evening head + morning tail
  return [
    { leftPct: 0, widthPct: (endMin / 1440) * 100, label },
    { leftPct: (startMin / 1440) * 100, widthPct: ((1440 - startMin) / 1440) * 100, label },
  ];
}

export function createEmptyDraft(settings: StudioSettings, todayIso: string): ScheduleItem {
  return {
    id: "",
    name: "",
    enabled: true,
    is_one_off: false,
    one_off_date: todayIso,
    skip_date: "",
    skip_mode: "",
    next_override: null,
    trigger_type: "time",
    time: "18:00",
    sun_offset: 0,
    has_earliest: false,
    earliest_time: "16:00",
    has_latest: false,
    latest_time: "20:30",
    has_off_time: false,
    off_trigger_type: "time",
    off_time: "22:30",
    off_sun_offset: 0,
    off_has_earliest: false,
    off_earliest_time: "",
    off_has_latest: false,
    off_latest_time: "",
    days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
    action: "on",
    fade_type: "slow",
    fade_duration: 5,
    brightness: 75,
    color_preset: "warm",
    color_temp: settings.presets.warm ?? 3000,
    include_already_on: true,
    entities: [],
    floors: [],
    areas: [],
    exclude_entities: [],
  };
}

const COMPARED_FIELDS: (keyof ScheduleItem)[] = [
  "name",
  "enabled",
  "is_one_off",
  "one_off_date",
  "trigger_type",
  "time",
  "sun_offset",
  "has_earliest",
  "earliest_time",
  "has_latest",
  "latest_time",
  "has_off_time",
  "off_trigger_type",
  "off_time",
  "off_sun_offset",
  "off_has_earliest",
  "off_earliest_time",
  "off_has_latest",
  "off_latest_time",
  "days",
  "action",
  "fade_type",
  "fade_duration",
  "brightness",
  "color_preset",
  "color_temp",
  "include_already_on",
  "entities",
  "floors",
  "areas",
  "exclude_entities",
];

export function isDraftDirty(draft: ScheduleItem, saved: ScheduleItem | null): boolean {
  if (!saved) return true;
  for (const field of COMPARED_FIELDS) {
    if (JSON.stringify(draft[field]) !== JSON.stringify(saved[field])) {
      return true;
    }
  }
  return false;
}

export interface DraftValidationIssue {
  field: "name" | "days" | "entities";
  message: string;
}

export function resolveDraftEntities(
  sched: Pick<ScheduleItem, "entities" | "floors" | "areas" | "exclude_entities">,
  devices: readonly DeviceItem[],
): string[] {
  const excluded = new Set(sched.exclude_entities ?? []);
  const floors = new Set(sched.floors ?? []);
  const areas = new Set(sched.areas ?? []);
  const resolved: string[] = [];
  const seen = new Set<string>();
  for (const eid of sched.entities ?? []) {
    if (eid && !excluded.has(eid) && !seen.has(eid)) {
      seen.add(eid);
      resolved.push(eid);
    }
  }
  if (floors.size > 0 || areas.size > 0) {
    for (const dev of devices) {
      if (excluded.has(dev.entity_id) || seen.has(dev.entity_id)) continue;
      if (
        (dev.floor_id && floors.has(dev.floor_id)) ||
        (dev.area_id && areas.has(dev.area_id))
      ) {
        seen.add(dev.entity_id);
        resolved.push(dev.entity_id);
      }
    }
  }
  return resolved;
}

export function formatTargetSummary(
  sched: Pick<ScheduleItem, "entities" | "floors" | "areas" | "exclude_entities" | "resolved_entities">,
  devices: readonly DeviceItem[],
): string {
  const count = (sched.resolved_entities ?? resolveDraftEntities(sched, devices)).length;
  const countLabel = `${count} device${count === 1 ? "" : "s"}`;
  const floorNames = new Map<string, string>();
  const areaNames = new Map<string, string>();
  for (const d of devices) {
    if (d.floor_id && d.floor_name) floorNames.set(d.floor_id, d.floor_name);
    if (d.area_id && d.area_name) areaNames.set(d.area_id, d.area_name);
  }
  const labels: string[] = [
    ...(sched.floors ?? []).map((id) => floorNames.get(id) ?? id),
    ...(sched.areas ?? []).map((id) => areaNames.get(id) ?? id),
  ];
  if (labels.length === 0) return countLabel;
  const prefix =
    labels.length <= 2 ? labels.join(", ") : `${labels.slice(0, 2).join(", ")} +${labels.length - 2}`;
  return `${prefix} · ${countLabel}`;
}

export function validateDraft(draft: ScheduleItem): DraftValidationIssue[] {
  const issues: DraftValidationIssue[] = [];
  if (!draft.name.trim()) {
    issues.push({ field: "name", message: "Enter a schedule name" });
  }
  if (!draft.is_one_off && draft.days.length === 0) {
    issues.push({ field: "days", message: "Pick at least 1 day" });
  }
  const hasAnyTarget =
    draft.entities.length > 0 ||
    (draft.floors?.length ?? 0) > 0 ||
    (draft.areas?.length ?? 0) > 0;
  if (!hasAnyTarget) {
    issues.push({ field: "entities", message: "Select at least 1 device, room, or floor" });
  }
  return issues;
}

const COMPARED_SETTINGS_FIELDS: readonly (keyof StudioSettings)[] = [
  "buckets",
  "presets",
  "default_transition",
  "enable_sun_triggers",
  "include_all_switches",
  "fade_rescue_enabled",
  "fade_step_seconds",
  "fade_override_tolerance_pct",
  "rescue_off_dwell_seconds",
  "kelvin_range_override",
  "kelvin_min",
  "kelvin_max",
  "away_mode",
];

export function defaultAwayMode(): AwayModeSettings {
  return {
    enabled: false,
    randomize_enabled: true,
    randomize_window_min: 30,
    excluded_schedule_ids: [],
    activity_enabled: false,
    activity_start_type: "sunset",
    activity_start_time: "19:00",
    activity_end_time: "23:00",
    activity_stay_preset: "normal",
    activity_entities: [],
  };
}

export function describeAwayModeSummary(
  away: AwayModeSettings | undefined,
  activeSimCount: number,
  sunsetHhmm?: string,
): string {
  if (!away) return "";
  const parts: string[] = [];
  if (away.randomize_enabled) {
    parts.push(`±${away.randomize_window_min}m random times`);
  }
  if (away.activity_enabled && away.activity_entities.length > 0) {
    const startLbl =
      away.activity_start_type === "sunset"
        ? `Sunset${sunsetHhmm ? ` (${sunsetHhmm})` : ""}`
        : away.activity_start_time;
    const count = away.activity_entities.length;
    const activeNote = activeSimCount > 0 ? ` · ${activeSimCount} active now` : "";
    parts.push(
      `Activity ${startLbl} → ${away.activity_end_time} (${count} light${count === 1 ? "" : "s"}${activeNote})`,
    );
  }
  return parts.length > 0 ? parts.join(" · ") : "Enabled (no rules active yet)";
}

export function isSettingsDirty(draft: StudioSettings, saved: StudioSettings): boolean {
  for (const field of COMPARED_SETTINGS_FIELDS) {
    if (JSON.stringify(draft[field] ?? null) !== JSON.stringify(saved[field] ?? null)) {
      return true;
    }
  }
  return false;
}

export function serializeScheduleForUpsert(draft: ScheduleItem): Record<string, unknown> {
  const {
    skip_date: _skipDate,
    skip_mode: _skipMode,
    next_override: _nextOverride,
    resolved_start_time: _resolvedStart,
    resolved_off_time: _resolvedOff,
    resolved_entities: _resolvedEntities,
    away_jitter_start_min: _awayJitterStart,
    away_jitter_off_min: _awayJitterOff,
    clamp_warning: _clampWarning,
    next_run: _nextRun,
    next_run_leg: _nextRunLeg,
    skip_active: _skipActive,
    override_active: _overrideActive,
    ...rest
  } = draft;
  return {
    ...rest,
    floors: draft.floors ?? [],
    areas: draft.areas ?? [],
    exclude_entities: draft.exclude_entities ?? [],
    name: draft.name.trim() || "Untitled Schedule",
  };
}

export function addMinutesHhmm(hhmm: string, deltaMin: number): string {
  const parsed = parseHhmm(hhmm);
  if (parsed === null) return hhmm;
  const wrapped = (((parsed + deltaMin) % 1440) + 1440) % 1440;
  return formatHhmm(wrapped);
}

export function formatOverrideBadge(schedule: ScheduleItem, todayIso?: string): string {
  const ov = schedule.next_override;
  if (!ov) return "";
  const fmtDate = (iso: string) => {
    if (!iso) return "";
    if (todayIso && iso === todayIso) return "Today";
    if (todayIso && iso === addDaysIso(todayIso, 1)) return "Tomorrow";
    return formatShortDate(iso);
  };
  if (ov.mode === "off_only") {
    return `Off at ${ov.off_time} · ${fmtDate(ov.off_date)}`;
  }
  const range = ov.off_time ? `${ov.start_time} → ${ov.off_time}` : ov.start_time;
  return `Moved ${range} · ${fmtDate(ov.start_date)}`;
}

export function describeSkipAction(schedule: ScheduleItem): string {
  const startLabel = schedule.resolved_start_time ?? schedule.time;
  const offLabel = schedule.resolved_off_time ?? schedule.off_time;
  if (schedule.next_run_leg === "off") {
    return `This schedule is currently mid-cycle. Skipping will suppress only the upcoming Auto-Off${offLabel ? ` (${offLabel})` : ""}.`;
  }
  if (schedule.has_off_time && schedule.action === "on" && offLabel) {
    return `Skipping will suppress the next Start (${startLabel}) and its paired Auto-Off (${offLabel}).`;
  }
  return `Skipping will suppress the next scheduled run at ${startLabel}.`;
}
