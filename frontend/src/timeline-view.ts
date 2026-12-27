import { html, nothing, type TemplateResult } from "lit";
import {
  buildTimelineBars,
  formatFadeDuration,
  formatHhmm,
  formatTargetSummary,
  getAwayActivityBands,
  getBarDragCapabilities,
  getEffectiveFadeDuration,
  getSunTimesForDate,
  kelvinToRgb,
  parseHhmm,
  upcomingWeekdayDates,
  type AwayActivityBand,
  type TimelineBar,
  type TimelineDragKind,
  type TimelineDragMode,
  type TimelineDragPreview,
} from "./helpers.ts";
import type { ScheduleItem, StudioState, SunDayTimes, WeekdayKey } from "./types.ts";

export type TimelineLayout = "cards" | "compact";

export interface TimelineActiveDrag {
  barKey: string;
  kind: TimelineDragKind;
  preview: TimelineDragPreview;
}

export interface TimelineViewUi {
  selectedDay: WeekdayKey;
  layout: TimelineLayout;
  dragMode: TimelineDragMode;
  activeDrag: TimelineActiveDrag | null;
  busy: boolean;
}

export interface TimelineViewCallbacks {
  onSelectDay: (day: WeekdayKey) => void;
  onSelectLayout: (layout: TimelineLayout) => void;
  onSelectDragMode: (mode: TimelineDragMode) => void;
  onEditSchedule: (schedule: ScheduleItem) => void;
  onClearOverride: (schedule: ScheduleItem) => void;
  onBarPointerDown: (
    e: PointerEvent,
    bar: TimelineBar,
    kind: TimelineDragKind,
    daySun: SunDayTimes,
  ) => void;
}

const RULER_HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24] as const;

function renderRuler(): TemplateResult {
  return html`
    <div class="tl-ruler-wrap" aria-hidden="true">
      ${RULER_HOURS.map((h) => {
        const pct = (h / 24) * 100;
        const posCls = h === 0 ? "start" : h === 24 ? "end" : "";
        const oddCls = h % 6 !== 0 ? "odd" : "";
        return html`
          <span class="tl-ruler-tick ${posCls} ${oddCls}" style="left:${pct}%">
            ${String(h).padStart(2, "0")}:00
          </span>
        `;
      })}
    </div>
  `;
}

function renderOverlay(
  sunrisePct: number | null,
  sunsetPct: number | null,
  nowPct: number | null,
  awayBands: readonly AwayActivityBand[],
  guidePct: number | null,
  extraClass: string,
): TemplateResult {
  return html`
    <div class="tl-overlay-layer ${extraClass}" aria-hidden="true">
      ${RULER_HOURS.slice(1, -1).map((h) => {
        const pct = (h / 24) * 100;
        const cls = h % 6 === 0 ? "major" : "odd";
        return html`<div class="tl-grid-line ${cls}" style="left:${pct}%"></div>`;
      })}
      ${awayBands.map(
        (band, idx) => html`
          <div
            class="tl-away-band"
            style="left:${band.leftPct}%; width:${band.widthPct}%"
          >
            ${idx === 0 && band.widthPct >= 6 ? html`<span class="tl-away-tag">Away</span>` : nothing}
          </div>
        `,
      )}
      ${sunrisePct !== null
        ? html`<div class="tl-marker sunrise" style="left:${sunrisePct}%"></div>`
        : nothing}
      ${sunsetPct !== null
        ? html`<div class="tl-marker sunset" style="left:${sunsetPct}%"></div>`
        : nothing}
      ${nowPct !== null
        ? html`<div class="tl-marker now" style="left:${nowPct}%"></div>`
        : nothing}
      ${guidePct !== null
        ? html`<div class="tl-guide-line" style="left:${guidePct}%"></div>`
        : nothing}
    </div>
  `;
}

function renderBarTrack(
  bar: TimelineBar,
  rgb: string,
  daySun: SunDayTimes,
  effectiveDragMode: TimelineDragMode,
  canEdit: boolean,
  todayIso: string,
  activeDrag: TimelineActiveDrag | null,
  busy: boolean,
  cb: TimelineViewCallbacks,
  trackOverlay?: TemplateResult,
): TemplateResult {
  const isDragging = activeDrag?.barKey === bar.key;
  const preview = isDragging ? activeDrag.preview : null;
  const caps = getBarDragCapabilities(bar, effectiveDragMode, canEdit, todayIso);
  const leftPct = preview ? preview.leftPct : bar.leftPct;
  const widthPct = preview ? preview.widthPct : bar.widthPct;
  const sched = bar.schedule;
  const fadeMin = sched.fade_type === "slow" ? Math.max(0, sched.fade_duration) : 0;

  const fadeInPct =
    fadeMin > 0 && sched.action === "on" && !bar.isOvernightTail
      ? Math.min(widthPct, (fadeMin / 1440) * 100)
      : 0;
  const fadeOutPct =
    fadeMin > 0 && (sched.action === "off" || (bar.isSpan && !bar.isOvernightHead))
      ? Math.min(widthPct, (fadeMin / 1440) * 100)
      : 0;

  const barTitle = caps.reason
    ? `${sched.name}: ${bar.timeRangeLabel} — ${caps.reason}`
    : caps.canMove || caps.canStart || caps.canEnd
      ? `${sched.name}: ${preview ? preview.timeRangeLabel : bar.timeRangeLabel} — drag to adjust`
      : `${sched.name}: ${bar.timeRangeLabel}`;

  const tooltipAlign = leftPct < 14 ? "align-left" : leftPct + widthPct > 86 ? "align-right" : "";
  const canInteractBody = !busy && caps.canMove;
  const canDragStart = !busy && caps.canStart;
  const canDragEnd = !busy && caps.canEnd;

  return html`
    <div class="tl-track" data-tl-track>
      <div class="tl-track-inner">${trackOverlay ?? nothing}</div>
      <div
        class="tl-bar ${sched.action === "off" ? "is-off-action" : ""} ${bar.hasConflict
          ? "conflict"
          : ""} ${bar.isOneTimeOverride ? "is-override" : ""} ${canInteractBody
          ? "can-move"
          : !canDragStart && !canDragEnd
            ? "non-draggable"
            : ""} ${isDragging ? "is-dragging" : ""}"
        style="--row-rgb: ${rgb}; left:${leftPct}%; width:${widthPct}%;"
        role="button"
        tabindex="0"
        aria-label=${barTitle}
        title=${barTitle}
        @pointerdown=${(e: PointerEvent) => {
          if (canInteractBody) {
            cb.onBarPointerDown(e, bar, "move", daySun);
          }
        }}
        @click=${(e: MouseEvent) => {
          // Non-drag clicks open the Editor only when user didn't drag and can edit
          if ((e.currentTarget as HTMLElement).dataset.justDragged === "1") {
            delete (e.currentTarget as HTMLElement).dataset.justDragged;
            return;
          }
          if (!canInteractBody && !canDragStart && !canDragEnd && canEdit) {
            cb.onEditSchedule(sched);
          }
        }}
        @keydown=${(e: KeyboardEvent) => {
          if ((e.key === "Enter" || e.key === " ") && canEdit) {
            e.preventDefault();
            cb.onEditSchedule(sched);
          }
        }}
      >
        <div class="tl-bar-fill">
          ${fadeInPct > 0
            ? html`<span
                class="tl-fade-cap"
                style="left:0; width:${Math.min(100, (fadeInPct / Math.max(widthPct, 0.1)) * 100)}%; background:linear-gradient(90deg, rgba(${rgb}, 0.06), rgba(${rgb}, 0.5));"
              ></span>`
            : nothing}
          ${fadeOutPct > 0
            ? html`<span
                class="tl-fade-cap"
                style="right:0; width:${Math.min(100, (fadeOutPct / Math.max(widthPct, 0.1)) * 100)}%; background:linear-gradient(90deg, rgba(${rgb}, 0.5), rgba(${rgb}, 0.06));"
              ></span>`
            : nothing}
          ${!bar.isSpan ? html`<span class="tl-point-dot"></span>` : nothing}
        </div>

        ${canDragStart
          ? html`
              <div
                class="tl-handle tl-handle-left"
                title="Drag start time"
                aria-label="Drag start time for ${sched.name}"
                @pointerdown=${(e: PointerEvent) => {
                  e.stopPropagation();
                  cb.onBarPointerDown(e, bar, "start", daySun);
                }}
              >
                <span class="tl-handle-pill"></span>
              </div>
            `
          : nothing}
        ${canDragEnd
          ? html`
              <div
                class="tl-handle tl-handle-right"
                title="Drag stop time"
                aria-label="Drag stop time for ${sched.name}"
                @pointerdown=${(e: PointerEvent) => {
                  e.stopPropagation();
                  cb.onBarPointerDown(e, bar, "end", daySun);
                }}
              >
                <span class="tl-handle-pill"></span>
              </div>
            `
          : nothing}

        ${preview
          ? html`
              <div class="tl-drag-tooltip ${tooltipAlign} ${preview.clampedSunLimit ? "clamped" : ""}">
                ${preview.tooltip}
              </div>
            `
          : nothing}
      </div>
    </div>
  `;
}

export function renderTimelineView(
  state: StudioState,
  ui: TimelineViewUi,
  cb: TimelineViewCallbacks,
): TemplateResult {
  const days = upcomingWeekdayDates(state.sun_times.date);
  const currentDayInfo = days.find((d) => d.key === ui.selectedDay);
  const targetIso = currentDayInfo?.iso ?? state.sun_times.date;
  const daySun = getSunTimesForDate(state.sun_times, state.sun_times_by_date, targetIso);
  const bars = buildTimelineBars(
    state.schedules,
    ui.selectedDay,
    state.sun_times.date,
    state.conflicts,
    state.sun_times_by_date,
  );

  const canEdit = state.permissions.can_edit;
  const effectiveDragMode: TimelineDragMode = canEdit ? ui.dragMode : "move_once";

  const sunriseMin = parseHhmm(daySun.sunrise);
  const sunsetMin = parseHhmm(daySun.sunset);
  const sunrisePct = sunriseMin !== null ? (sunriseMin / 1440) * 100 : null;
  const sunsetPct = sunsetMin !== null ? (sunsetMin / 1440) * 100 : null;

  const skyRise = sunrisePct ?? 29;
  const skySet = sunsetPct ?? 75;
  const skyRibbonStyle = `background: linear-gradient(90deg, #1e1b4b 0%, #312e81 ${Math.max(0, skyRise - 6).toFixed(1)}%, #fb923c ${skyRise.toFixed(1)}%, #38bdf8 ${Math.min(skySet - 4, skyRise + 9).toFixed(1)}%, #38bdf8 ${Math.max(skyRise + 4, skySet - 9).toFixed(1)}%, #f97316 ${skySet.toFixed(1)}%, #312e81 ${Math.min(100, skySet + 6).toFixed(1)}%, #1e1b4b 100%);`;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowPct = currentDayInfo?.isToday ? (nowMinutes / 1440) * 100 : null;
  const awayBands = getAwayActivityBands(state.settings.away_mode, daySun);
  const guidePct = ui.activeDrag ? ui.activeDrag.preview.guidePct : null;
  const dayCaption = currentDayInfo
    ? currentDayInfo.isToday
      ? "today"
      : `${currentDayInfo.label} ${currentDayInfo.shortDate}`
    : ui.selectedDay;

  return html`
    <div class="tl-days">
      ${days.map(
        (d) => html`
          <button
            type="button"
            class="tl-day-btn ${d.key === ui.selectedDay ? "active" : ""}"
            @click=${() => cb.onSelectDay(d.key)}
          >
            <span>${d.label}</span>
            <small>${d.isToday ? "Today" : d.shortDate}</small>
          </button>
        `,
      )}
    </div>

    <div class="tl-toolbar">
      <div class="tl-toolbar-group">
        <div class="tl-seg" role="group" aria-label="Timeline layout">
          <button
            type="button"
            class="tl-seg-btn ${ui.layout === "cards" ? "active" : ""}"
            aria-pressed=${ui.layout === "cards"}
            @click=${() => cb.onSelectLayout("cards")}
          >
            <ha-icon icon="mdi:view-agenda-outline"></ha-icon>
            <span>Cards</span>
          </button>
          <button
            type="button"
            class="tl-seg-btn ${ui.layout === "compact" ? "active" : ""}"
            aria-pressed=${ui.layout === "compact"}
            @click=${() => cb.onSelectLayout("compact")}
          >
            <ha-icon icon="mdi:chart-gantt"></ha-icon>
            <span>Compact</span>
          </button>
        </div>

        ${canEdit
          ? html`
              <div class="tl-seg" role="group" aria-label="Timeline drag mode">
                <button
                  type="button"
                  class="tl-seg-btn ${effectiveDragMode === "edit" ? "active" : ""}"
                  aria-pressed=${effectiveDragMode === "edit"}
                  @click=${() => cb.onSelectDragMode("edit")}
                >
                  <ha-icon icon="mdi:pencil-outline"></ha-icon>
                  <span>Edit schedule</span>
                </button>
                <button
                  type="button"
                  class="tl-seg-btn mode-once ${effectiveDragMode === "move_once" ? "active" : ""}"
                  aria-pressed=${effectiveDragMode === "move_once"}
                  @click=${() => cb.onSelectDragMode("move_once")}
                >
                  <ha-icon icon="mdi:clock-edit-outline"></ha-icon>
                  <span>Move once</span>
                </button>
              </div>
            `
          : html`<span class="sc-pill">Move once mode</span>`}
      </div>

      <span class="tl-hint">
        ${effectiveDragMode === "edit"
          ? "Drag edges or bars to edit times (5m snap)"
          : `Drag bars to move ${dayCaption}'s run once`}
      </span>
    </div>

    <div class="tl-board">
      <div class="tl-sky-header">
        <div class="tl-status-row">
          <div class="tl-status-pills">
            <span class="tl-stat-pill sunrise">
              <ha-icon icon="mdi:weather-sunset-up"></ha-icon>
              <span>Sunrise ${daySun.sunrise}</span>
            </span>
            <span class="tl-stat-pill sunset">
              <ha-icon icon="mdi:weather-sunset-down"></ha-icon>
              <span>Sunset ${daySun.sunset}</span>
            </span>
            ${nowPct !== null
              ? html`
                  <span class="tl-stat-pill now">
                    <ha-icon icon="mdi:clock-outline"></ha-icon>
                    <span>Now ${formatHhmm(nowMinutes)}</span>
                  </span>
                `
              : nothing}
            ${awayBands.length > 0
              ? html`
                  <span class="tl-stat-pill away">
                    <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                    <span>Away ${awayBands[0].label}</span>
                  </span>
                `
              : nothing}
          </div>
          <span class="sc-meta">${bars.length} schedule${bars.length === 1 ? "" : "s"}</span>
        </div>

        ${ui.layout === "cards"
          ? html`
              <div class="tl-cards-sky-inset">
                <div class="tl-sky-ribbon" style=${skyRibbonStyle} aria-hidden="true"></div>
                ${renderRuler()}
              </div>
            `
          : html`<div class="tl-sky-ribbon" style=${skyRibbonStyle} aria-hidden="true"></div>`}
      </div>

      ${bars.length === 0
        ? html`<div class="ss-empty">No enabled schedules on ${currentDayInfo?.label ?? ui.selectedDay}.</div>`
        : ui.layout === "cards"
          ? html`
              <div class="tl-cards-body ${awayBands.length > 0 ? "has-away" : ""}">
                ${renderOverlay(
                  sunrisePct,
                  sunsetPct,
                  nowPct,
                  awayBands,
                  guidePct,
                  "tl-cards-overlay",
                )}
                ${bars.map((bar) => {
                  const sched = bar.schedule;
                  const rgb =
                    sched.action === "off"
                      ? "129, 140, 248"
                      : kelvinToRgb(sched.color_temp || 3000);
                  const isDragging = ui.activeDrag?.barKey === bar.key;
                  const displayTime = isDragging
                    ? ui.activeDrag!.preview.timeRangeLabel
                    : bar.timeRangeLabel;
                  const icon =
                    sched.action === "off"
                      ? "mdi:lightbulb-off-outline"
                      : sched.fade_type === "slow"
                        ? "mdi:brightness-6"
                        : "mdi:lightbulb-on-outline";
                  const effFade = getEffectiveFadeDuration(sched);
                  const spec =
                    sched.action === "off"
                      ? effFade > 0
                        ? `Fade off · ${formatFadeDuration(effFade)}`
                        : "Turn Off"
                      : `${sched.brightness}% · ${sched.color_temp}K${effFade > 0 ? ` · ${formatFadeDuration(effFade)} fade` : ""}`;
                  const targetSummary = formatTargetSummary(sched, state.devices.devices);

                  return html`
                    <div
                      class="tl-card ${isDragging ? "is-dragging" : ""} ${bar.isSkippedDay
                        ? "is-skipped"
                        : ""}"
                      style="--row-rgb: ${rgb};"
                    >
                      <div class="tl-card-hdr">
                        <div class="tl-card-id">
                          <span class="tl-icon-badge" aria-hidden="true">
                            <ha-icon icon=${icon}></ha-icon>
                          </span>
                          <div class="tl-card-text">
                            <div class="tl-card-title">
                              <span class="tl-card-name">${sched.name}</span>
                              ${bar.sunTriggerLabel && !bar.isOneTimeOverride
                                ? html`<span class="sc-pill amber">${bar.sunTriggerLabel}</span>`
                                : nothing}
                              ${bar.oneOffLabel
                                ? html`<span class="sc-pill">${bar.oneOffLabel}</span>`
                                : nothing}
                              ${bar.isOneTimeOverride
                                ? html`<span class="sc-pill">Moved once</span>`
                                : nothing}
                              ${bar.isOvernightTail
                                ? html`<span class="sc-meta">(overnight)</span>`
                                : nothing}
                              ${bar.isSkippedDay
                                ? html`<span class="sc-pill amber">Skipped</span>`
                                : nothing}
                              ${bar.awayJitterMin && !bar.isOneTimeOverride && !bar.isSkippedDay
                                ? html`
                                    <span class="sc-pill indigo">
                                      Away ${bar.awayJitterMin > 0 ? `+${bar.awayJitterMin}` : bar.awayJitterMin}m
                                    </span>
                                  `
                                : nothing}
                              ${bar.hasConflict
                                ? html`<span class="sc-pill amber">Conflict</span>`
                                : nothing}
                            </div>
                            <div class="tl-card-sub">${targetSummary} · ${spec}</div>
                          </div>
                        </div>

                        <div class="tl-card-actions">
                          <span class="tl-time-chip">${displayTime}</span>
                          ${bar.isOneTimeOverride
                            ? html`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Revert one-time move"
                                  aria-label="Revert one-time move for ${sched.name}"
                                  ?disabled=${ui.busy}
                                  @click=${() => cb.onClearOverride(sched)}
                                >
                                  <ha-icon icon="mdi:undo"></ha-icon>
                                </button>
                              `
                            : nothing}
                          ${canEdit
                            ? html`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Edit ${sched.name}"
                                  aria-label="Edit ${sched.name}"
                                  @click=${() => cb.onEditSchedule(sched)}
                                >
                                  <ha-icon icon="mdi:pencil-outline"></ha-icon>
                                </button>
                              `
                            : nothing}
                        </div>
                      </div>

                      ${renderBarTrack(
                        bar,
                        rgb,
                        daySun,
                        effectiveDragMode,
                        canEdit,
                        state.sun_times.date,
                        ui.activeDrag,
                        ui.busy,
                        cb,
                        renderOverlay(sunrisePct, sunsetPct, nowPct, [], guidePct, ""),
                      )}
                    </div>
                  `;
                })}
              </div>
            `
          : html`
              <div class="tl-compact-hdr">
                <div class="tl-compact-hdr-label">Schedule</div>
                <div class="tl-compact-hdr-ruler">${renderRuler()}</div>
              </div>
              <div class="tl-compact-body">
                ${renderOverlay(
                  sunrisePct,
                  sunsetPct,
                  nowPct,
                  awayBands,
                  guidePct,
                  "tl-compact-overlay",
                )}
                ${bars.map((bar) => {
                  const sched = bar.schedule;
                  const rgb =
                    sched.action === "off"
                      ? "129, 140, 248"
                      : kelvinToRgb(sched.color_temp || 3000);
                  const isDragging = ui.activeDrag?.barKey === bar.key;
                  const displayTime = isDragging
                    ? ui.activeDrag!.preview.timeRangeLabel
                    : bar.timeRangeLabel;

                  return html`
                    <div
                      class="tl-compact-row ${isDragging ? "is-dragging" : ""} ${bar.isSkippedDay
                        ? "is-skipped"
                        : ""}"
                      style="--row-rgb: ${rgb};"
                    >
                      <div class="tl-compact-meta">
                        <div class="tl-compact-meta-main">
                          <div class="tl-compact-name-line">
                            <span class="tl-color-dot" aria-hidden="true"></span>
                            <span class="tl-compact-name" title=${sched.name}>${sched.name}</span>
                            ${bar.hasConflict
                              ? html`<span class="sc-pill amber">!</span>`
                              : nothing}
                          </div>
                          <div class="tl-compact-time">
                            <span>${displayTime}</span>
                            ${bar.sunTriggerLabel && !bar.isOneTimeOverride
                              ? html`<span class="sc-pill amber">${bar.sunTriggerLabel}</span>`
                              : nothing}
                            ${bar.isOneTimeOverride
                              ? html`<span class="sc-pill">Once</span>`
                              : nothing}
                            ${bar.isSkippedDay
                              ? html`<span class="sc-pill amber">Skipped</span>`
                              : nothing}
                          </div>
                        </div>

                        <div class="tl-card-actions">
                          ${bar.isOneTimeOverride
                            ? html`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Revert one-time move"
                                  aria-label="Revert one-time move for ${sched.name}"
                                  ?disabled=${ui.busy}
                                  @click=${() => cb.onClearOverride(sched)}
                                >
                                  <ha-icon icon="mdi:undo"></ha-icon>
                                </button>
                              `
                            : nothing}
                          ${canEdit
                            ? html`
                                <button
                                  type="button"
                                  class="tl-icon-btn"
                                  title="Edit ${sched.name}"
                                  aria-label="Edit ${sched.name}"
                                  @click=${() => cb.onEditSchedule(sched)}
                                >
                                  <ha-icon icon="mdi:pencil-outline"></ha-icon>
                                </button>
                              `
                            : nothing}
                        </div>
                      </div>

                      <div class="tl-compact-track-cell">
                        ${renderBarTrack(
                          bar,
                          rgb,
                          daySun,
                          effectiveDragMode,
                          canEdit,
                          state.sun_times.date,
                          ui.activeDrag,
                          ui.busy,
                          cb,
                        )}
                      </div>
                    </div>
                  `;
                })}
              </div>
            `}
    </div>
  `;
}
