import { html, nothing, type TemplateResult } from "lit";
import {
  bucketSchedules,
  formatFadeDuration,
  formatOverrideBadge,
  formatShortDate,
  formatTargetSummary,
  getEffectiveFadeDuration,
  kelvinToRgb,
} from "./helpers.ts";
import type { ScheduleItem, StudioState } from "./types.ts";

export interface SchedulesCallbacks {
  onNewSchedule: () => void;
  onEditSchedule: (schedule: ScheduleItem) => void;
  onToggleEnabled: (schedule: ScheduleItem) => void;
  onRequestSkip: (schedule: ScheduleItem) => void;
  onClearSkip: (schedule: ScheduleItem) => void;
  onClearOverride: (schedule: ScheduleItem) => void;
  onToggleDeletedDrawer: () => void;
  onToggleLogDrawer: () => void;
  onRestoreDeleted: (scheduleId: string) => void;
  onPurgeDeleted: (scheduleId?: string) => void;
}

function formatTriggerLabel(sched: ScheduleItem): string {
  const start = sched.resolved_start_time ?? sched.time;
  let prefix = start;
  if (sched.trigger_type === "sunrise" || sched.trigger_type === "sunset") {
    const label = sched.trigger_type === "sunrise" ? "Sunrise" : "Sunset";
    const off = sched.sun_offset === 0 ? "" : sched.sun_offset > 0 ? `+${sched.sun_offset}m` : `${sched.sun_offset}m`;
    prefix = `${label}${off} (${start})`;
  }
  if (sched.has_off_time && sched.action === "on" && sched.resolved_off_time) {
    return `${prefix} → ${sched.resolved_off_time}`;
  }
  return prefix;
}

function formatDaysShort(sched: ScheduleItem): string {
  if (sched.is_one_off) {
    return sched.one_off_date ? `One-Off · ${formatShortDate(sched.one_off_date)}` : "One-Off";
  }
  if (sched.days.length === 7) return "Every day";
  if (sched.days.length === 5 && !sched.days.includes("sat") && !sched.days.includes("sun")) {
    return "Weekdays";
  }
  if (sched.days.length === 2 && sched.days.includes("sat") && sched.days.includes("sun")) {
    return "Weekends";
  }
  if (sched.days.length === 0) return "No days";
  return sched.days.map((d) => d.charAt(0).toUpperCase() + d.slice(1)).join(" ");
}

function formatLogTime(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso.slice(0, 16);
  const hh = String(dt.getHours()).padStart(2, "0");
  const mm = String(dt.getMinutes()).padStart(2, "0");
  return `${dt.getDate()} ${dt.toLocaleString("en-GB", { month: "short" })} ${hh}:${mm}`;
}

export function renderSchedulesView(
  state: StudioState,
  ui: { deletedOpen: boolean; logOpen: boolean },
  cb: SchedulesCallbacks,
): TemplateResult {
  const buckets = bucketSchedules(state.schedules, state.settings.buckets);
  const activeCount = state.schedules.filter((s) => s.enabled).length;
  const activeFadeIds = new Set(
    state.active_fades.map((f) => f.schedule_id).filter((id): id is string => Boolean(id)),
  );
  const nextRunId = state.next_run?.schedule_id ?? null;

  return html`
    <div class="sc-toolbar">
      <div class="sc-meta">
        ${activeCount} active · ${state.schedules.length} total
        ${state.next_run
          ? html` · Next: <strong>${state.next_run.schedule_name}</strong>`
          : nothing}
      </div>
      ${state.permissions.can_edit
        ? html`
            <button class="ss-btn primary" @click=${cb.onNewSchedule}>
              <ha-icon icon="mdi:plus"></ha-icon>
              <span>New Schedule</span>
            </button>
          `
        : nothing}
    </div>

    ${buckets.length === 0
      ? html`
          <div class="ss-empty">
            No schedules yet.
            ${state.permissions.can_edit
              ? html`Tap <strong>New Schedule</strong> to create your first lighting or plug schedule.`
              : nothing}
          </div>
        `
      : buckets.map(
          (bucket) => html`
            <div class="sc-bucket">
              <div class="sc-bucket-hdr ${bucket.key}">
                <ha-icon icon=${bucket.icon}></ha-icon>
                <span>${bucket.label}</span>
              </div>
              <div class="sc-list">
                ${bucket.items.map((sched) => {
                  const rgb =
                    sched.action === "off"
                      ? "129, 140, 248"
                      : kelvinToRgb(sched.color_temp || 3000);
                  const rowStyle = sched.enabled ? `--row-rgb: ${rgb};` : "";
                  const icon =
                    sched.action === "off"
                      ? "mdi:lightbulb-off-outline"
                      : sched.fade_type === "slow"
                        ? "mdi:brightness-6"
                        : "mdi:lightbulb-on-outline";
                  const canSkip = sched.enabled && !sched.is_one_off;
                  const isFading = sched.enabled && activeFadeIds.has(sched.id);
                  const isNext = sched.enabled && nextRunId === sched.id;
                  const effectiveFade = getEffectiveFadeDuration(sched);
                  const fadeLabel =
                    effectiveFade <= 0
                      ? "Instant"
                      : `${formatFadeDuration(effectiveFade, state.settings.default_transition)} fade`;
                  const lightSpec =
                    sched.action === "off"
                      ? "Turn Off"
                      : `${sched.brightness}% · ${sched.color_temp}K`;
                  return html`
                    <div class="sc-row ${sched.enabled ? "enabled" : "disabled"}" style=${rowStyle}>
                      <button class="sc-row-body" @click=${() => cb.onEditSchedule(sched)}>
                        <span class="sc-icon-badge" aria-hidden="true">
                          <ha-icon icon=${icon}></ha-icon>
                        </span>

                        <div class="sc-row-text">
                          <div class="sc-row-title-line">
                            <span class="sc-row-name">${sched.name}</span>
                            ${isFading
                              ? html`<span class="sc-pill"><span class="sc-live-dot"></span>Fading</span>`
                              : isNext
                                ? html`<span class="sc-pill green">Next up</span>`
                                : nothing}
                          </div>
                          <div class="sc-row-sub">
                            <span class="sc-row-time">${formatTriggerLabel(sched)}</span>
                            <span>· ${formatDaysShort(sched)}</span>
                            <span>· ${formatTargetSummary(sched, state.devices.devices)}</span>
                            ${sched.skip_active
                              ? html`<span class="sc-pill amber">Skipped ${formatShortDate(sched.skip_date)}</span>`
                              : nothing}
                            ${sched.override_active && sched.next_override
                              ? html`<span class="sc-pill">${formatOverrideBadge(sched, state.sun_times.date)}</span>`
                              : nothing}
                            ${!sched.skip_active &&
                            !sched.override_active &&
                            state.settings.away_mode?.enabled &&
                            sched.away_jitter_start_min
                              ? html`<span class="sc-pill indigo">
                                  Away ${sched.away_jitter_start_min > 0 ? `+${sched.away_jitter_start_min}` : sched.away_jitter_start_min}m
                                </span>`
                              : nothing}
                            ${sched.clamp_warning
                              ? html`<span class="sc-pill amber">Clamp warning</span>`
                              : nothing}
                          </div>
                        </div>

                        <div class="sc-specs" aria-hidden="true">
                          <span class="sc-spec-pill">${lightSpec}</span>
                          <span class="sc-spec-pill muted">${fadeLabel}</span>
                        </div>
                      </button>

                      <div class="sc-row-controls">
                        ${canSkip
                          ? html`
                              <button
                                class="sc-skip-btn ${sched.skip_active
                                  ? "active"
                                  : sched.override_active
                                    ? "override-active"
                                    : ""}"
                                title=${sched.skip_active
                                  ? "Clear skip"
                                  : sched.override_active
                                    ? "Revert one-time move"
                                    : "Skip or move next run"}
                                aria-label=${sched.skip_active
                                  ? `Clear skip for ${sched.name}`
                                  : sched.override_active
                                    ? `Revert one-time override for ${sched.name}`
                                    : `Skip or move next run of ${sched.name}`}
                                @click=${(e: Event) => {
                                  e.stopPropagation();
                                  if (sched.skip_active) cb.onClearSkip(sched);
                                  else if (sched.override_active) cb.onClearOverride(sched);
                                  else cb.onRequestSkip(sched);
                                }}
                              >
                                <ha-icon
                                  icon=${sched.skip_active
                                    ? "mdi:calendar-check"
                                    : sched.override_active
                                      ? "mdi:clock-check-outline"
                                      : "mdi:clock-edit-outline"}
                                ></ha-icon>
                                ${sched.skip_active || sched.override_active
                                  ? html`<span>Undo</span>`
                                  : nothing}
                              </button>
                            `
                          : nothing}

                        <input
                          type="checkbox"
                          class="ss-switch"
                          .checked=${sched.enabled}
                          title=${sched.enabled ? "Disable schedule" : "Enable schedule"}
                          aria-label=${`${sched.enabled ? "Disable" : "Enable"} ${sched.name}`}
                          @click=${(e: Event) => e.stopPropagation()}
                          @change=${() => cb.onToggleEnabled(sched)}
                        />
                      </div>
                    </div>
                  `;
                })}
              </div>
            </div>
          `,
        )}

    ${state.deleted_schedules.length > 0
      ? html`
          <div class="sc-drawer">
            <button
              class="sc-drawer-hdr"
              aria-expanded=${ui.deletedOpen}
              @click=${cb.onToggleDeletedDrawer}
            >
              <span>Deleted Automations (${state.deleted_schedules.length})</span>
              <ha-icon icon=${ui.deletedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
            ${ui.deletedOpen
              ? html`
                  <div class="sc-drawer-body">
                    ${state.permissions.can_admin_actions
                      ? html`
                          <div style="display:flex; justify-content:flex-end;">
                            <button
                              class="ss-btn danger sm"
                              @click=${() => cb.onPurgeDeleted()}
                            >
                              <ha-icon icon="mdi:delete-sweep"></ha-icon>
                              <span>Purge All</span>
                            </button>
                          </div>
                        `
                      : nothing}
                    ${state.deleted_schedules.map(
                      (del) => html`
                        <div class="sc-drawer-row">
                          <div>
                            <strong>${del.name}</strong>
                            <div class="sc-meta">${del.deleted_reason || "Deleted"}</div>
                          </div>
                          <div style="display:flex; gap:6px;">
                            ${state.permissions.can_edit
                              ? html`
                                  <button
                                    class="ss-btn primary sm"
                                    @click=${() => cb.onRestoreDeleted(del.id)}
                                  >
                                    Restore
                                  </button>
                                `
                              : nothing}
                            ${state.permissions.can_admin_actions
                              ? html`
                                  <button
                                    class="ss-btn danger sm"
                                    @click=${() => cb.onPurgeDeleted(del.id)}
                                  >
                                    Purge
                                  </button>
                                `
                              : nothing}
                          </div>
                        </div>
                      `,
                    )}
                  </div>
                `
              : nothing}
          </div>
        `
      : nothing}

    <div class="sc-drawer">
      <button class="sc-drawer-hdr" aria-expanded=${ui.logOpen} @click=${cb.onToggleLogDrawer}>
        <span>Recent Run Log (${state.run_log.length})</span>
        <ha-icon icon=${ui.logOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${ui.logOpen
        ? html`
            <div class="sc-drawer-body">
              ${state.run_log.length === 0
                ? html`<div class="sc-meta">No runs logged yet.</div>`
                : state.run_log.slice(0, 20).map(
                    (entry) => html`
                      <div class="sc-drawer-row">
                        <div>
                          <strong>${entry.schedule_name}</strong>
                          <span class="sc-meta"> · ${entry.leg}/${entry.action}</span>
                          ${entry.shadow ? html`<span class="sc-pill amber">Shadow</span>` : nothing}
                          ${entry.skipped ? html`<span class="sc-pill">Skipped</span>` : nothing}
                          ${entry.overridden ? html`<span class="sc-pill">One-time</span>` : nothing}
                          ${entry.away_sim ? html`<span class="sc-pill indigo">Away Sim</span>` : nothing}
                          ${entry.away_jitter_min
                            ? html`<span class="sc-pill indigo">
                                Away ${entry.away_jitter_min > 0 ? `+${entry.away_jitter_min}` : entry.away_jitter_min}m
                              </span>`
                            : nothing}
                        </div>
                        <span class="sc-meta">${formatLogTime(entry.timestamp)}</span>
                      </div>
                    `,
                  )}
            </div>
          `
        : nothing}
    </div>
  `;
}
