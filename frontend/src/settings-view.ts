import { html, nothing, type TemplateResult } from "lit";
import {
  defaultAwayMode,
  describeAwayModeSummary,
  isSettingsDirty,
  kelvinToRgb,
  resolveEffectiveKelvinRange,
} from "./helpers.ts";
import type {
  AwayModeSettings,
  RescueLampSnapshot,
  StudioSettings,
  StudioState,
} from "./types.ts";

export interface SettingsCallbacks {
  onPatchSettings: (patch: Partial<StudioSettings>) => void;
  onPatchAwayMode: (patch: Partial<AwayModeSettings>) => void;
  onToggleAwayMode: (enabled: boolean) => void;
  onToggleAwayConfig: () => void;
  onToggleKelvinRange: () => void;
  onToggleHiddenDevices: () => void;
  onToggleAdvanced: () => void;
  onPatchBucket: (key: keyof StudioSettings["buckets"], val: string) => void;
  onPatchPreset: (key: keyof StudioSettings["presets"], val: number) => void;
  onSaveSettings: () => void;
  onResetSettings: () => void;
  onHideEntity: (entityId: string) => void;
  onUnhideEntity: (entityId: string) => void;
  onClearRescue: (entityId?: string) => void;
  onExportJson: () => void;
  onImportJson: (backup: Record<string, unknown>) => void;
  onError: (msg: string) => void;
}

const BUCKET_FIELDS: readonly { key: keyof StudioSettings["buckets"]; label: string }[] = [
  { key: "morning", label: "Morning" },
  { key: "afternoon", label: "Afternoon" },
  { key: "evening", label: "Evening" },
  { key: "night", label: "Bedtime" },
];

const INSTANT_TRANSITION_OPTIONS: readonly { val: number; label: string }[] = [
  { val: 0, label: "0s Immediate" },
  { val: 1, label: "1s Soft" },
  { val: 2, label: "2s Gentle" },
];

const PRESET_FIELDS: readonly { key: keyof StudioSettings["presets"]; label: string }[] = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" },
];

const AWAY_WINDOWS = [15, 30, 45, 60] as const;
const AWAY_STAY_OPTIONS: readonly { key: AwayModeSettings["activity_stay_preset"]; label: string }[] = [
  { key: "short", label: "15–30m" },
  { key: "normal", label: "20–45m" },
  { key: "long", label: "30–60m" },
];

function describeRescueColor(snap: RescueLampSnapshot): string {
  if (snap.color_temp_kelvin) return ` · ${snap.color_temp_kelvin} K`;
  if (snap.white) return " · White";
  if (snap.rgbww_color || snap.rgbw_color || snap.rgb_color || snap.xy_color || snap.hs_color) {
    return " · Color";
  }
  return "";
}

function formatLogTime(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso.slice(0, 16);
  const hh = String(dt.getHours()).padStart(2, "0");
  const mm = String(dt.getMinutes()).padStart(2, "0");
  return `${dt.getDate()} ${dt.toLocaleString("en-GB", { month: "short" })} ${hh}:${mm}`;
}

export function renderSettingsView(
  state: StudioState,
  draft: StudioSettings,
  cb: SettingsCallbacks,
  ui: {
    busy?: boolean;
    awayConfigOpen?: boolean;
    kelvinRangeOpen?: boolean;
    hiddenDevicesOpen?: boolean;
    advancedOpen?: boolean;
  } = {},
): TemplateResult {
  const readonly = !state.permissions.can_admin_actions;
  const busy = Boolean(ui.busy);
  const dirty = isSettingsDirty(draft, state.settings);
  const rescueEntries = Object.entries(state.rescue_lamps);
  const away = draft.away_mode ?? defaultAwayMode();
  const savedAwayEnabled = Boolean(state.settings.away_mode?.enabled);
  const showAwayConfig = savedAwayEnabled || Boolean(ui.awayConfigOpen);
  const awaySummary = describeAwayModeSummary(away, 0, state.sun_times.sunset);
  const activeSimSet = new Set(state.away_sim_active_entities ?? []);
  const excludedSet = new Set(away.excluded_schedule_ids);
  const activityEntitySet = new Set(away.activity_entities);
  const knownDeviceIds = new Set(state.devices.devices.map((d) => d.entity_id));
  const orphanActivityIds = away.activity_entities.filter((eid) => !knownDeviceIds.has(eid));

  const toggleExcludedSchedule = (schedId: string) => {
    const next = excludedSet.has(schedId)
      ? away.excluded_schedule_ids.filter((id) => id !== schedId)
      : [...away.excluded_schedule_ids, schedId];
    cb.onPatchAwayMode({ excluded_schedule_ids: next });
  };

  const toggleActivityEntity = (entityId: string) => {
    const next = activityEntitySet.has(entityId)
      ? away.activity_entities.filter((id) => id !== entityId)
      : [...away.activity_entities, entityId];
    cb.onPatchAwayMode({ activity_entities: next });
  };

  const handleFileImport = (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    file
      .text()
      .then((text) => {
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.schedules)) {
          cb.onError("Invalid Schedule Studio backup JSON (missing schedules list).");
          return;
        }
        cb.onImportJson(parsed as Record<string, unknown>);
      })
      .catch(() => cb.onError("Could not parse JSON backup file."));
  };

  return html`
    <div class="st-grid">
      ${readonly
        ? html`
            <div class="ss-banner amber">
              <div class="ss-banner-main">
                <ha-icon icon="mdi:shield-lock-outline"></ha-icon>
                <span>Global settings, rescue clearing, and JSON backup/restore are Admin-only.</span>
              </div>
            </div>
          `
        : nothing}

      <!-- Away Mode -->
      <div class="ed-card" id="ss-away-mode-card">
        <div class="ed-inline">
          <div class="ed-card-title">
            <ha-icon icon="mdi:shield-home-outline"></ha-icon>
            <span>Away Mode</span>
            ${savedAwayEnabled
              ? html`<span class="sc-pill indigo">Active</span>`
              : html`<span class="sc-pill muted">Off</span>`}
          </div>
          <input
            type="checkbox"
            class="ss-switch"
            aria-label="Enable Away Mode"
            .checked=${savedAwayEnabled}
            ?disabled=${busy}
            @change=${(e: Event) => {
              const checked = (e.target as HTMLInputElement).checked;
              cb.onToggleAwayMode(checked);
            }}
          />
        </div>
        <div class="sc-meta">
          Randomise daily schedule times and simulate natural room activity while away. Toggles
          immediately and stays synced with <code>switch.schedule_studio_away_mode</code>.
        </div>

        ${!showAwayConfig
          ? html`
              <div class="st-away-summary">
                <span><strong>When enabled:</strong> ${awaySummary}</span>
                <button type="button" class="ss-btn sm" @click=${cb.onToggleAwayConfig}>
                  <span>Configure</span>
                  <ha-icon icon="mdi:chevron-down"></ha-icon>
                </button>
              </div>
            `
          : html`
              <div class="st-away-panel ${savedAwayEnabled ? "active" : "paused"}">
                <div class="st-away-panel-hdr">
                  <div class="st-away-panel-hdr-left">
                    <span>When Away Mode is active</span>
                    ${!savedAwayEnabled
                      ? html`<span class="sc-pill muted">Paused until turned on</span>`
                      : nothing}
                  </div>
                  ${!savedAwayEnabled
                    ? html`
                        <button type="button" class="ss-btn ghost sm" @click=${cb.onToggleAwayConfig}>
                          <span>Hide</span>
                          <ha-icon icon="mdi:chevron-up"></ha-icon>
                        </button>
                      `
                    : nothing}
                </div>

                <label class="st-toggle-row">
                  <span class="ed-row-label">Randomise schedule times</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${away.randomize_enabled}
                    ?disabled=${readonly}
                    @change=${(e: Event) =>
                      cb.onPatchAwayMode({
                        randomize_enabled: (e.target as HTMLInputElement).checked,
                      })}
                  />
                </label>

                ${away.randomize_enabled
                  ? html`
                      <div class="ed-field">
                        <label>Daily Random Window (each schedule gets its own offset)</label>
                        <div class="ss-seg equal">
                          ${AWAY_WINDOWS.map(
                            (mins) => html`
                              <button
                                type="button"
                                class="ss-seg-btn ${away.randomize_window_min === mins ? "active" : ""}"
                                ?disabled=${readonly}
                                @click=${() => cb.onPatchAwayMode({ randomize_window_min: mins })}
                              >
                                ±${mins}m
                              </button>
                            `,
                          )}
                        </div>
                      </div>

                      ${state.schedules.length > 0
                        ? html`
                            <div class="ed-field">
                              <label>Keep Exact (exclude from randomising)</label>
                              <div class="dp-grid">
                                ${state.schedules.map((s) => {
                                  const isExcluded = excludedSet.has(s.id);
                                  return html`
                                    <button
                                      type="button"
                                      class="dp-chip ${isExcluded ? "selected" : ""}"
                                      ?disabled=${readonly}
                                      @click=${() => toggleExcludedSchedule(s.id)}
                                    >
                                      <span>${s.name}</span>
                                      ${isExcluded
                                        ? html`<span class="dp-chip-tag">Exact</span>`
                                        : nothing}
                                    </button>
                                  `;
                                })}
                              </div>
                            </div>
                          `
                        : nothing}
                    `
                  : nothing}

                <label class="st-toggle-row">
                  <span class="ed-row-label">Simulate room activity</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${away.activity_enabled}
                    ?disabled=${readonly}
                    @change=${(e: Event) =>
                      cb.onPatchAwayMode({
                        activity_enabled: (e.target as HTMLInputElement).checked,
                      })}
                  />
                </label>

                ${away.activity_enabled
                  ? html`
                      <div class="ed-two-col">
                        <div class="ed-field">
                          <label>Window Starts</label>
                          <div class="ss-seg equal">
                            <button
                              type="button"
                              class="ss-seg-btn ${away.activity_start_type === "sunset" ? "active" : ""}"
                              ?disabled=${readonly}
                              @click=${() => cb.onPatchAwayMode({ activity_start_type: "sunset" })}
                            >
                              Sunset (${state.sun_times.sunset})
                            </button>
                            <button
                              type="button"
                              class="ss-seg-btn ${away.activity_start_type === "time" ? "active" : ""}"
                              ?disabled=${readonly}
                              @click=${() => cb.onPatchAwayMode({ activity_start_type: "time" })}
                            >
                              Fixed Time
                            </button>
                          </div>
                          ${away.activity_start_type === "time"
                            ? html`
                                <input
                                  class="ed-input"
                                  type="time"
                                  .value=${away.activity_start_time}
                                  ?disabled=${readonly}
                                  @change=${(e: Event) =>
                                    cb.onPatchAwayMode({
                                      activity_start_time: (e.target as HTMLInputElement).value,
                                    })}
                                />
                              `
                            : nothing}
                        </div>
                        <div class="ed-field">
                          <label>Window Ends</label>
                          <input
                            class="ed-input"
                            type="time"
                            .value=${away.activity_end_time}
                            ?disabled=${readonly}
                            @change=${(e: Event) =>
                              cb.onPatchAwayMode({
                                activity_end_time: (e.target as HTMLInputElement).value,
                              })}
                          />
                          <span class="sc-meta">Overnight end times (e.g. 00:30) supported.</span>
                        </div>
                      </div>

                      <div class="ed-field">
                        <label>Stay Duration (natural room visits)</label>
                        <div class="ss-seg equal">
                          ${AWAY_STAY_OPTIONS.map(
                            (opt) => html`
                              <button
                                type="button"
                                class="ss-seg-btn ${away.activity_stay_preset === opt.key ? "active" : ""}"
                                ?disabled=${readonly}
                                @click=${() =>
                                  cb.onPatchAwayMode({ activity_stay_preset: opt.key })}
                              >
                                ${opt.label}
                              </button>
                            `,
                          )}
                        </div>
                      </div>

                      <div class="ed-field">
                        <label>Lights to Simulate (${away.activity_entities.length} selected)</label>
                        ${state.devices.devices.length === 0 && orphanActivityIds.length === 0
                          ? html`<div class="sc-meta">No lights discovered yet.</div>`
                          : html`
                              <div class="dp-grid">
                                ${state.devices.devices.map((d) => {
                                  const selected = activityEntitySet.has(d.entity_id);
                                  const activeNow = activeSimSet.has(d.entity_id);
                                  return html`
                                    <button
                                      type="button"
                                      class="dp-chip ${selected ? "selected" : ""} ${!d.available ? "offline" : ""}"
                                      ?disabled=${readonly}
                                      @click=${() => toggleActivityEntity(d.entity_id)}
                                    >
                                      <span>${d.name}</span>
                                      ${activeNow
                                        ? html`<span class="dp-chip-tag">Active</span>`
                                        : !d.available
                                          ? html`<span class="dp-chip-tag">Offline</span>`
                                          : nothing}
                                    </button>
                                  `;
                                })}
                                ${orphanActivityIds.map(
                                  (eid) => html`
                                    <button
                                      type="button"
                                      class="dp-chip selected offline"
                                      ?disabled=${readonly}
                                      @click=${() => toggleActivityEntity(eid)}
                                    >
                                      <span>${eid}</span>
                                      <span class="dp-chip-tag">Missing</span>
                                    </button>
                                  `,
                                )}
                              </div>
                            `}
                        <span class="sc-meta">
                          Lights pause simulation if a real schedule fires on them and always
                          restore to their true state when the window ends or Away Mode turns off.
                        </span>
                      </div>
                    `
                  : nothing}
              </div>
            `}
      </div>

      <!-- Presets & Time of Day -->
      ${(() => {
        const krInfo = state.devices.kelvin_range;
        const kr = resolveEffectiveKelvinRange(draft, krInfo);
        const overrideOn = Boolean(draft.kelvin_range_override);
        const fullMin = krInfo?.full_min ?? 2000;
        const fullMax = krInfo?.full_max ?? 6500;
        const workableMin = krInfo?.workable_min ?? 2000;
        const workableMax = krInfo?.workable_max ?? 6500;
        const hasWiderSpan = fullMin < workableMin || fullMax > workableMax;
        const rangeLabel = overrideOn
          ? `Custom ${kr.min}–${kr.max} K`
          : `${kr.min}–${kr.max} K`;

        return html`
          <div class="ed-card">
            <div class="ed-inline">
              <div class="ed-card-title">
                <ha-icon icon="mdi:palette-outline"></ha-icon>
                <span>Presets &amp; Time of Day</span>
              </div>
              <button
                type="button"
                class="ss-btn ghost sm"
                aria-expanded=${Boolean(ui.kelvinRangeOpen)}
                @click=${cb.onToggleKelvinRange}
              >
                <span>Range: ${rangeLabel}</span>
                <ha-icon icon=${ui.kelvinRangeOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
              </button>
            </div>

            ${ui.kelvinRangeOpen
              ? html`
                  <div class="st-subpanel">
                    <div class="sc-meta">
                      ${krInfo?.detected
                        ? krInfo.has_disjoint_ranges
                          ? html`Detected across ${krInfo.light_count} light${krInfo.light_count === 1 ? "" : "s"}:
                              installed lights have non-overlapping Kelvin bounds, so the full
                              <strong>${fullMin}–${fullMax} K</strong> span is shown and each bulb
                              clamps safely to its own limits.`
                          : html`Detected across ${krInfo.light_count} light${krInfo.light_count === 1 ? "" : "s"}:
                              workable range <strong>${workableMin}–${workableMax} K</strong>
                              (supported natively by all)${hasWiderSpan
                                ? html` · full hardware span <strong>${fullMin}–${fullMax} K</strong>`
                                : nothing}.`
                        : html`No tunable-white lights detected yet — using default
                            <strong>2000–6500 K</strong>.`}
                    </div>

                    <label class="st-toggle-row">
                      <span class="ed-row-label">Override Kelvin range</span>
                      <input
                        type="checkbox"
                        class="ss-switch"
                        .checked=${overrideOn}
                        ?disabled=${readonly}
                        @change=${(e: Event) => {
                          const checked = (e.target as HTMLInputElement).checked;
                          cb.onPatchSettings({
                            kelvin_range_override: checked,
                            ...(checked
                              ? {
                                  kelvin_min: draft.kelvin_min ?? fullMin,
                                  kelvin_max: draft.kelvin_max ?? fullMax,
                                }
                              : {}),
                          });
                        }}
                      />
                    </label>

                    ${overrideOn
                      ? html`
                          <div class="ed-two-col">
                            <div class="ed-field">
                              <label>Min Kelvin (K)</label>
                              <input
                                class="ed-input"
                                type="number"
                                min="1000"
                                max="9900"
                                step="1"
                                .value=${String(draft.kelvin_min ?? fullMin)}
                                ?disabled=${readonly}
                                @change=${(e: Event) =>
                                  cb.onPatchSettings({
                                    kelvin_min: Number((e.target as HTMLInputElement).value),
                                  })}
                              />
                            </div>
                            <div class="ed-field">
                              <label>Max Kelvin (K)</label>
                              <input
                                class="ed-input"
                                type="number"
                                min="1100"
                                max="10000"
                                step="1"
                                .value=${String(draft.kelvin_max ?? fullMax)}
                                ?disabled=${readonly}
                                @change=${(e: Event) =>
                                  cb.onPatchSettings({
                                    kelvin_max: Number((e.target as HTMLInputElement).value),
                                  })}
                              />
                            </div>
                          </div>
                          <div class="sc-meta">
                            Overriding unlocks wider ranges (e.g. LIFX 1500–9000 K). Bulbs with a
                            narrower native range clamp automatically at runtime.
                          </div>
                        `
                      : nothing}
                  </div>
                `
              : nothing}

            <div class="st-preset-grid">
              ${PRESET_FIELDS.map((p) => {
                const val = draft.presets[p.key];
                const sMin = Math.min(kr.min, val);
                const sMax = Math.max(kr.max, val);
                return html`
                  <div class="ed-field">
                    <div class="ed-inline">
                      <label>${p.label}</label>
                      <strong class="ss-tabular">
                        <span
                          class="ss-k-dot"
                          style="background:rgb(${kelvinToRgb(val)});box-shadow:0 0 8px rgba(${kelvinToRgb(val)}, 0.55);"
                        ></span
                        >${val} K
                      </strong>
                    </div>
                    <input
                      class="ss-kelvin-slider"
                      type="range"
                      min=${String(sMin)}
                      max=${String(sMax)}
                      step="50"
                      .value=${String(val)}
                      ?disabled=${readonly}
                      @input=${(e: Event) =>
                        cb.onPatchPreset(p.key, Number((e.target as HTMLInputElement).value))}
                    />
                  </div>
                `;
              })}
            </div>

            <div class="st-divider"></div>

            <div class="ed-field">
              <label>Time-of-Day Buckets</label>
              <div class="st-four-col">
                ${BUCKET_FIELDS.map(
                  (b) => html`
                    <div class="ed-field">
                      <label>${b.label}</label>
                      <input
                        class="ed-input"
                        type="time"
                        .value=${draft.buckets[b.key]}
                        ?disabled=${readonly}
                        @change=${(e: Event) =>
                          cb.onPatchBucket(b.key, (e.target as HTMLInputElement).value)}
                      />
                    </div>
                  `,
                )}
              </div>
            </div>
          </div>
        `;
      })()}

      <!-- Lighting & Devices -->
      ${(() => {
        const knownHiddenIds = new Set(state.devices.hidden_devices.map((d) => d.entity_id));
        const orphanHiddenIds = state.settings.hidden_entities.filter(
          (eid) => !knownHiddenIds.has(eid),
        );
        const totalHidden = state.devices.hidden_devices.length + orphanHiddenIds.length;
        const currentTr = Math.max(0, Math.min(2, draft.default_transition));

        return html`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:tune-variant"></ha-icon>
              <span>Lighting &amp; Devices</span>
            </div>

            <div class="ed-field">
              <label>Instant Transition</label>
              <div class="ss-seg equal">
                ${INSTANT_TRANSITION_OPTIONS.map(
                  (opt) => html`
                    <button
                      type="button"
                      class="ss-seg-btn ${currentTr === opt.val ? "active" : ""}"
                      ?disabled=${readonly}
                      @click=${() => cb.onPatchSettings({ default_transition: opt.val })}
                    >
                      ${opt.label}
                    </button>
                  `,
                )}
              </div>
            </div>

            <label class="st-toggle-row">
              <span class="ed-row-label">Enable Sunrise / Sunset triggers in Editor</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${draft.enable_sun_triggers}
                ?disabled=${readonly}
                @change=${(e: Event) =>
                  cb.onPatchSettings({
                    enable_sun_triggers: (e.target as HTMLInputElement).checked,
                  })}
              />
            </label>
            <label class="st-toggle-row">
              <span class="ed-row-label">Include all switches (not only outlet smart plugs)</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${draft.include_all_switches}
                ?disabled=${readonly}
                @change=${(e: Event) =>
                  cb.onPatchSettings({
                    include_all_switches: (e.target as HTMLInputElement).checked,
                  })}
              />
            </label>

            <div class="st-divider"></div>

            <div class="ed-inline">
              <span class="ed-row-label">
                Hidden Devices
                <span class="sc-meta">(${totalHidden} hidden)</span>
              </span>
              <button
                type="button"
                class="ss-btn ghost sm"
                aria-expanded=${Boolean(ui.hiddenDevicesOpen)}
                @click=${cb.onToggleHiddenDevices}
              >
                <span>${ui.hiddenDevicesOpen ? "Hide" : "Manage"}</span>
                <ha-icon
                  icon=${ui.hiddenDevicesOpen ? "mdi:chevron-up" : "mdi:chevron-down"}
                ></ha-icon>
              </button>
            </div>

            ${ui.hiddenDevicesOpen || totalHidden > 0
              ? html`
                  <div class="st-subpanel">
                    ${ui.hiddenDevicesOpen && !readonly && state.devices.devices.length > 0
                      ? html`
                          <div class="ed-field">
                            <label>Hide a device from the Device Picker</label>
                            <select
                              class="ed-select"
                              @change=${(e: Event) => {
                                const sel = e.target as HTMLSelectElement;
                                if (sel.value) {
                                  cb.onHideEntity(sel.value);
                                  sel.value = "";
                                }
                              }}
                            >
                              <option value="">Select a device to hide…</option>
                              ${state.devices.devices.map(
                                (d) =>
                                  html`<option value=${d.entity_id}>${d.name} (${d.entity_id})</option>`,
                              )}
                            </select>
                          </div>
                        `
                      : nothing}

                    ${totalHidden === 0
                      ? html`<div class="sc-meta">No hidden devices.</div>`
                      : html`
                          <div class="dp-grid">
                            ${state.devices.hidden_devices.map(
                              (d) => html`
                                <button
                                  type="button"
                                  class="dp-chip"
                                  ?disabled=${readonly}
                                  @click=${() => cb.onUnhideEntity(d.entity_id)}
                                  title="Click to restore to Device Picker"
                                >
                                  <span>${d.name}</span>
                                  <span class="dp-chip-tag">Unhide</span>
                                </button>
                              `,
                            )}
                            ${orphanHiddenIds.map(
                              (eid) => html`
                                <button
                                  type="button"
                                  class="dp-chip offline"
                                  ?disabled=${readonly}
                                  @click=${() => cb.onUnhideEntity(eid)}
                                  title="Click to remove from hidden list"
                                >
                                  <span>${eid}</span>
                                  <span class="dp-chip-tag">Unhide</span>
                                </button>
                              `,
                            )}
                          </div>
                        `}
                  </div>
                `
              : nothing}
          </div>
        `;
      })()}

      <!-- Advanced & Diagnostics (Collapsed Drawer) -->
      <div class="sc-drawer" style="margin-top:0;">
        <button
          type="button"
          class="sc-drawer-hdr"
          aria-expanded=${Boolean(ui.advancedOpen)}
          @click=${cb.onToggleAdvanced}
        >
          <span class="st-drawer-title">
            <ha-icon icon="mdi:wrench-outline"></ha-icon>
            <span>Advanced &amp; Diagnostics</span>
            ${rescueEntries.length > 0
              ? html`<span class="sc-pill amber">${rescueEntries.length} rescue</span>`
              : nothing}
            <span class="sc-pill muted">${state.run_log.length} log${state.run_log.length === 1 ? "" : "s"}</span>
          </span>
          <ha-icon icon=${ui.advancedOpen ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
        </button>

        ${ui.advancedOpen
          ? html`
              <div class="sc-drawer-body">
                <!-- Fade Engine Tuning -->
                <div class="st-adv-section">
                  <span class="st-sublabel">Fade Engine &amp; Rescue</span>
                  <div class="st-three-col">
                    <div class="ed-field">
                      <label>Fade Step Interval (s)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1"
                        max="60"
                        .value=${String(draft.fade_step_seconds)}
                        ?disabled=${readonly}
                        @change=${(e: Event) =>
                          cb.onPatchSettings({
                            fade_step_seconds: Number((e.target as HTMLInputElement).value),
                          })}
                      />
                    </div>
                    <div class="ed-field">
                      <label>Override Tolerance (%)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="1"
                        max="100"
                        .value=${String(draft.fade_override_tolerance_pct)}
                        ?disabled=${readonly}
                        @change=${(e: Event) =>
                          cb.onPatchSettings({
                            fade_override_tolerance_pct: Number(
                              (e.target as HTMLInputElement).value,
                            ),
                          })}
                      />
                    </div>
                    <div class="ed-field">
                      <label>Rescue Off-Dwell (s)</label>
                      <input
                        class="ed-input"
                        type="number"
                        min="0"
                        max="60"
                        .value=${String(draft.rescue_off_dwell_seconds)}
                        ?disabled=${readonly}
                        @change=${(e: Event) =>
                          cb.onPatchSettings({
                            rescue_off_dwell_seconds: Number((e.target as HTMLInputElement).value),
                          })}
                      />
                    </div>
                  </div>
                  <label class="st-toggle-row">
                    <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
                    <input
                      type="checkbox"
                      class="ss-switch"
                      .checked=${draft.fade_rescue_enabled}
                      ?disabled=${readonly}
                      @change=${(e: Event) =>
                        cb.onPatchSettings({
                          fade_rescue_enabled: (e.target as HTMLInputElement).checked,
                        })}
                    />
                  </label>
                </div>

                <div class="st-divider"></div>

                <!-- Fade-Out Rescue Lamps -->
                <div class="st-adv-section">
                  <div class="ed-inline">
                    <span class="st-sublabel">Fade-Out Rescue Lamps (${rescueEntries.length})</span>
                    ${!readonly && rescueEntries.length > 0
                      ? html`
                          <button
                            type="button"
                            class="ss-btn danger sm"
                            @click=${() => cb.onClearRescue()}
                          >
                            Clear All
                          </button>
                        `
                      : nothing}
                  </div>
                  ${rescueEntries.length === 0
                    ? html`<div class="sc-meta">No lamps currently waiting for brightness rescue.</div>`
                    : rescueEntries.map(
                        ([eid, snap]) => html`
                          <div class="sc-drawer-row">
                            <div>
                              <strong>${eid}</strong>
                              <span class="sc-meta">
                                · ${snap.brightness_pct}%${describeRescueColor(snap)}
                              </span>
                            </div>
                            ${!readonly
                              ? html`
                                  <button
                                    type="button"
                                    class="ss-btn sm"
                                    @click=${() => cb.onClearRescue(eid)}
                                  >
                                    Clear
                                  </button>
                                `
                              : nothing}
                          </div>
                        `,
                      )}
                </div>

                <div class="st-divider"></div>

                <!-- Recent Run Log -->
                <div class="st-adv-section">
                  <span class="st-sublabel">Recent Run Log (${state.run_log.length})</span>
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
              </div>
            `
          : nothing}
      </div>

      <!-- Compact Admin JSON Backup & Restore -->
      ${!readonly
        ? html`
            <div class="st-backup-bar">
              <div class="ed-card-title">
                <ha-icon icon="mdi:database-export-outline"></ha-icon>
                <span>Backup &amp; Restore</span>
              </div>
              <div class="ss-chip-row">
                <button type="button" class="ss-btn primary sm" @click=${cb.onExportJson}>
                  <ha-icon icon="mdi:download"></ha-icon>
                  <span>Export JSON</span>
                </button>
                <label class="ss-btn sm" style="cursor:pointer;">
                  <ha-icon icon="mdi:upload"></ha-icon>
                  <span>Import JSON</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    style="display:none;"
                    @change=${handleFileImport}
                  />
                </label>
              </div>
            </div>
          `
        : nothing}
    </div>

    ${!readonly && dirty
      ? html`
          <div class="ed-actions">
            <span class="sc-meta">Unsaved settings changes</span>
            <div class="ed-actions-btns">
              <button
                type="button"
                class="ss-btn"
                ?disabled=${busy}
                @click=${cb.onResetSettings}
              >
                Reset
              </button>
              <button
                type="button"
                class="ss-btn primary"
                ?disabled=${busy}
                @click=${cb.onSaveSettings}
              >
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>${busy ? "Saving…" : "Save Settings"}</span>
              </button>
            </div>
          </div>
        `
      : nothing}
  `;
}
