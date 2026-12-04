import { html, nothing, type TemplateResult } from "lit";
import { bucketSchedules, formatShortDate, kelvinToRgb } from "./helpers.ts";
import type { ScheduleItem, StudioState } from "./types.ts";

export interface SchedulesCallbacks {
  onNewSchedule: () => void;
  onEditSchedule: (schedule: ScheduleItem) => void;
  onToggleEnabled: (schedule: ScheduleItem) => void;
  onRequestSkip: (schedule: ScheduleItem) => void;
  onClearSkip: (schedule: ScheduleItem) => void;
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
              <div class="sc-bucket-hdr">
                <ha-icon icon=${bucket.icon}></ha-icon>
                <span>${bucket.label}</span>
              </div>
              <div class="sc-list">
                ${bucket.items.map((sched) => {
                  const rgb =
                    sched.action === "off"
                      ? "144, 164, 174"
                      : kelvinToRgb(sched.color_temp || 3000);
                  const badgeStyle = sched.enabled
                    ? `background: rgba(${rgb}, 0.24); border-color: rgba(${rgb}, 0.65);`
                    : "";
                  const icon =
                    sched.action === "off"
                      ? "mdi:lightbulb-off-outline"
                      : sched.fade_type === "slow"
                        ? "mdi:brightness-6"
                        : "mdi:lightbulb-on-outline";
                  const canSkip = sched.enabled && !sched.is_one_off;
                  return html`
                    <div class="sc-row ${sched.enabled ? "" : "disabled"}">
                      <button
                        class="sc-icon-btn"
                        style=${badgeStyle}
                        title=${sched.enabled ? "Disable schedule" : "Enable schedule"}
                        aria-label=${`${sched.enabled ? "Disable" : "Enable"} ${sched.name}`}
                        @click=${(e: Event) => {
                          e.stopPropagation();
                          cb.onToggleEnabled(sched);
                        }}
                      >
                        <ha-icon icon=${icon}></ha-icon>
                      </button>

                      <button class="sc-row-body" @click=${() => cb.onEditSchedule(sched)}>
                        <div class="sc-row-name">${sched.name}</div>
                        <div class="sc-row-sub">
                          <span>${formatTriggerLabel(sched)}</span>
                          <span>· ${formatDaysShort(sched)}</span>
                          <span>· ${sched.entities.length} device${sched.entities.length === 1 ? "" : "s"}</span>
                          ${sched.skip_active
                            ? html`<span class="sc-pill amber">Skipped ${formatShortDate(sched.skip_date)}</span>`
                            : nothing}
                          ${sched.clamp_warning
                            ? html`<span class="sc-pill amber">Clamp warning</span>`
                            : nothing}
                        </div>
                      </button>

                      ${canSkip
                        ? html`
                            <button
                              class="sc-skip-btn ${sched.skip_active ? "active" : ""}"
                              title=${sched.skip_active ? "Clear skip" : "Skip next run"}
                              aria-label=${`${sched.skip_active ? "Clear skip for" : "Skip next run of"} ${sched.name}`}
                              @click=${() =>
                                sched.skip_active
                                  ? cb.onClearSkip(sched)
                                  : cb.onRequestSkip(sched)}
                            >
                              <ha-icon
                                icon=${sched.skip_active
                                  ? "mdi:calendar-check"
                                  : "mdi:skip-next-circle-outline"}
                              ></ha-icon>
                              <span>${sched.skip_active ? "Undo" : "Skip"}</span>
                            </button>
                          `
                        : nothing}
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
