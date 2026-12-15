import { html, nothing, type TemplateResult } from "lit";
import {
  buildTimelineBars,
  getSunTimesForDate,
  kelvinToRgb,
  parseHhmm,
  upcomingWeekdayDates,
} from "./helpers.ts";
import type { ScheduleItem, StudioState, WeekdayKey } from "./types.ts";

export function renderTimelineView(
  state: StudioState,
  selectedDay: WeekdayKey,
  onSelectDay: (day: WeekdayKey) => void,
  onEditSchedule: (schedule: ScheduleItem) => void,
): TemplateResult {
  const days = upcomingWeekdayDates(state.sun_times.date);
  const currentDayInfo = days.find((d) => d.key === selectedDay);
  const targetIso = currentDayInfo?.iso ?? state.sun_times.date;
  const daySun = getSunTimesForDate(state.sun_times, state.sun_times_by_date, targetIso);
  const bars = buildTimelineBars(
    state.schedules,
    selectedDay,
    state.sun_times.date,
    state.conflicts,
    state.sun_times_by_date,
  );

  const sunriseMin = parseHhmm(daySun.sunrise);
  const sunsetMin = parseHhmm(daySun.sunset);
  const sunrisePct = sunriseMin !== null ? (sunriseMin / 1440) * 100 : null;
  const sunsetPct = sunsetMin !== null ? (sunsetMin / 1440) * 100 : null;

  const now = new Date();
  const nowPct = currentDayInfo?.isToday
    ? ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100
    : null;

  return html`
    <div class="tl-days">
      ${days.map(
        (d) => html`
          <button
            class="tl-day-btn ${d.key === selectedDay ? "active" : ""}"
            @click=${() => onSelectDay(d.key)}
          >
            <span>${d.label}</span>
            <small>${d.isToday ? "Today" : d.shortDate}</small>
          </button>
        `,
      )}
    </div>

    <div class="tl-legend">
      <span>Sunrise ${daySun.sunrise}</span>
      <span>Sunset ${daySun.sunset}</span>
      ${nowPct !== null ? html`<span>Red line = Now</span>` : nothing}
    </div>

    <div class="tl-board">
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${sunrisePct !== null
        ? html`<div class="tl-marker" style="left:${sunrisePct}%" title="Sunrise ${daySun.sunrise}"></div>`
        : nothing}
      ${sunsetPct !== null
        ? html`<div class="tl-marker" style="left:${sunsetPct}%" title="Sunset ${daySun.sunset}"></div>`
        : nothing}
      ${nowPct !== null
        ? html`<div class="tl-marker now" style="left:${nowPct}%" title="Now"></div>`
        : nothing}

      ${bars.length === 0
        ? html`<div class="ss-empty">No enabled schedules on ${currentDayInfo?.label ?? selectedDay}.</div>`
        : html`
            <div class="tl-lanes">
              ${bars.map((bar) => {
                const rgb =
                  bar.schedule.action === "off"
                    ? "144, 164, 174"
                    : kelvinToRgb(bar.schedule.color_temp || 3000);
                const barStyle = `left:${bar.leftPct}%; width:${bar.widthPct}%; background:rgba(${rgb}, 0.28); border-color:rgba(${rgb}, 0.72);`;
                return html`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${bar.schedule.name}</strong>
                        ${bar.oneOffLabel
                          ? html` <span class="sc-pill">${bar.oneOffLabel}</span>`
                          : nothing}
                        ${bar.isOvernightTail
                          ? html` <span class="sc-meta">(overnight)</span>`
                          : nothing}
                        ${bar.hasConflict
                          ? html` <span class="sc-pill amber">Conflict</span>`
                          : nothing}
                      </span>
                      <span class="sc-meta">${bar.timeRangeLabel}</span>
                    </div>
                    <div class="tl-track">
                      <button
                        class="tl-bar ${bar.hasConflict ? "conflict" : ""}"
                        style=${barStyle}
                        title="${bar.schedule.name}: ${bar.timeRangeLabel} — tap to edit"
                        @click=${() => onEditSchedule(bar.schedule)}
                      >
                        ${bar.fadeInPct > 0
                          ? html`<span
                              class="tl-fade-cap"
                              style="left:0; width:${Math.min(100, (bar.fadeInPct / Math.max(bar.widthPct, 0.1)) * 100)}%; background:linear-gradient(90deg, rgba(${rgb}, 0.05), rgba(${rgb}, 0.55));"
                            ></span>`
                          : nothing}
                        ${bar.fadeOutPct > 0
                          ? html`<span
                              class="tl-fade-cap"
                              style="right:0; width:${Math.min(100, (bar.fadeOutPct / Math.max(bar.widthPct, 0.1)) * 100)}%; background:linear-gradient(90deg, rgba(${rgb}, 0.55), rgba(${rgb}, 0.05));"
                            ></span>`
                          : nothing}
                      </button>
                    </div>
                  </div>
                `;
              })}
            </div>
          `}
    </div>
  `;
}
