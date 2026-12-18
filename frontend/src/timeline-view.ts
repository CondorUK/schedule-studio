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

  const skyRise = sunrisePct ?? 29;
  const skySet = sunsetPct ?? 75;
  const skyRibbonStyle = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, skyRise - 6).toFixed(1)}%, #fb923c ${skyRise.toFixed(1)}%, #38bdf8 ${Math.min(skySet - 4, skyRise + 9).toFixed(1)}%, #38bdf8 ${Math.max(skyRise + 4, skySet - 9).toFixed(1)}%, #f97316 ${skySet.toFixed(1)}%, #312e81 ${Math.min(100, skySet + 6).toFixed(1)}%, #1e1b4b 100%);`;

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
      <span class="tl-legend-item"><i class="tl-dot sunrise"></i>Sunrise ${daySun.sunrise}</span>
      <span class="tl-legend-item"><i class="tl-dot sunset"></i>Sunset ${daySun.sunset}</span>
      ${nowPct !== null
        ? html`<span class="tl-legend-item"><i class="tl-dot now"></i>Now</span>`
        : nothing}
    </div>

    <div class="tl-board">
      <div class="tl-sky-ribbon" style=${skyRibbonStyle} aria-hidden="true"></div>
      <div class="tl-ruler">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      ${sunrisePct !== null
        ? html`<div class="tl-marker sunrise" style="left:${sunrisePct}%" title="Sunrise ${daySun.sunrise}"></div>`
        : nothing}
      ${sunsetPct !== null
        ? html`<div class="tl-marker sunset" style="left:${sunsetPct}%" title="Sunset ${daySun.sunset}"></div>`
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
                    ? "129, 140, 248"
                    : kelvinToRgb(bar.schedule.color_temp || 3000);
                const barStyle = `left:${bar.leftPct}%; width:${bar.widthPct}%; background:rgba(${rgb}, 0.36); border-color:rgba(${rgb}, 0.85); box-shadow: 0 0 8px rgba(${rgb}, 0.22);`;
                return html`
                  <div class="tl-lane">
                    <div class="tl-lane-hdr">
                      <span>
                        <strong>${bar.schedule.name}</strong>
                        ${bar.oneOffLabel
                          ? html` <span class="sc-pill">${bar.oneOffLabel}</span>`
                          : nothing}
                        ${bar.isOneTimeOverride
                          ? html` <span class="sc-pill">One-time</span>`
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
