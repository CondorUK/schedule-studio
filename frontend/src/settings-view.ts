import { html, nothing, type TemplateResult } from "lit";
import { isSettingsDirty, kelvinToRgb, resolveEffectiveKelvinRange } from "./helpers.ts";
import type { RescueLampSnapshot, StudioSettings, StudioState } from "./types.ts";

export interface SettingsCallbacks {
  onPatchSettings: (patch: Partial<StudioSettings>) => void;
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
  { key: "morning", label: "Morning starts" },
  { key: "afternoon", label: "Afternoon starts" },
  { key: "evening", label: "Evening starts" },
  { key: "night", label: "Bedtime starts" },
];

const PRESET_FIELDS: readonly { key: keyof StudioSettings["presets"]; label: string }[] = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" },
];

function describeRescueColor(snap: RescueLampSnapshot): string {
  if (snap.color_temp_kelvin) return ` · ${snap.color_temp_kelvin} K`;
  if (snap.white) return " · White";
  if (snap.rgbww_color || snap.rgbw_color || snap.rgb_color || snap.xy_color || snap.hs_color) {
    return " · Color";
  }
  return "";
}

export function renderSettingsView(
  state: StudioState,
  draft: StudioSettings,
  cb: SettingsCallbacks,
  ui: { busy?: boolean } = {},
): TemplateResult {
  const readonly = !state.permissions.can_admin_actions;
  const busy = Boolean(ui.busy);
  const dirty = isSettingsDirty(draft, state.settings);
  const rescueEntries = Object.entries(state.rescue_lamps);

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

      <!-- Time-of-Day Buckets -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:weather-sunset"></ha-icon>
          <span>Time-of-Day Buckets</span>
        </div>
        <div class="ed-two-col">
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

      <!-- 4 Rainbow Kelvin Preset Sliders & Dynamic Range -->
      ${(() => {
        const krInfo = state.devices.kelvin_range;
        const kr = resolveEffectiveKelvinRange(draft, krInfo);
        const overrideOn = Boolean(draft.kelvin_range_override);
        const fullMin = krInfo?.full_min ?? 2000;
        const fullMax = krInfo?.full_max ?? 6500;
        const workableMin = krInfo?.workable_min ?? 2000;
        const workableMax = krInfo?.workable_max ?? 6500;
        const hasWiderSpan = fullMin < workableMin || fullMax > workableMax;

        return html`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span>Colour Temperature Range &amp; Presets</span>
            </div>

            <div class="sc-meta">
              ${krInfo?.detected
                ? krInfo.has_disjoint_ranges
                  ? html`Detected across ${krInfo.light_count} light${krInfo.light_count === 1 ? "" : "s"}:
                      installed lights have non-overlapping Kelvin bounds, so the full
                      <strong>${fullMin}–${fullMax} K</strong> span is shown and each bulb clamps
                      safely to its own limits.`
                  : html`Detected across ${krInfo.light_count} light${krInfo.light_count === 1 ? "" : "s"}:
                      workable range <strong>${workableMin}–${workableMax} K</strong> (supported
                      natively by all)${hasWiderSpan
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
                    Overriding unlocks wider ranges (e.g. LIFX 1500–9000 K). Any bulb on a schedule
                    with a narrower native range is automatically clamped to its closest supported
                    Kelvin at runtime.
                  </div>
                `
              : nothing}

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
        `;
      })()}

      <!-- Lighting, Fade & Discovery Defaults -->
      <div class="ed-card">
        <div class="ed-card-title">
          <ha-icon icon="mdi:cog-outline"></ha-icon>
          <span>Lighting, Fade &amp; Discovery Defaults</span>
        </div>

        <div class="ed-two-col">
          <div class="ed-field">
            <label>Instant Transition</label>
            <select
              class="ed-select"
              .value=${String(Math.max(0, Math.min(2, draft.default_transition)))}
              ?disabled=${readonly}
              @change=${(e: Event) =>
                cb.onPatchSettings({
                  default_transition: Number((e.target as HTMLSelectElement).value),
                })}
            >
              <option value="0" ?selected=${draft.default_transition === 0}>0s — Immediate</option>
              <option value="1" ?selected=${draft.default_transition === 1}>1s — Soft (Recommended)</option>
              <option value="2" ?selected=${draft.default_transition === 2}>2s — Gentle</option>
            </select>
          </div>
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
                  fade_override_tolerance_pct: Number((e.target as HTMLInputElement).value),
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
          <span class="ed-row-label">Enable Sunrise / Sunset triggers in Editor</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${draft.enable_sun_triggers}
            ?disabled=${readonly}
            @change=${(e: Event) =>
              cb.onPatchSettings({ enable_sun_triggers: (e.target as HTMLInputElement).checked })}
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
              cb.onPatchSettings({ include_all_switches: (e.target as HTMLInputElement).checked })}
          />
        </label>
        <label class="st-toggle-row">
          <span class="ed-row-label">Enable Fade-Out Brightness Rescue</span>
          <input
            type="checkbox"
            class="ss-switch"
            .checked=${draft.fade_rescue_enabled}
            ?disabled=${readonly}
            @change=${(e: Event) =>
              cb.onPatchSettings({ fade_rescue_enabled: (e.target as HTMLInputElement).checked })}
          />
        </label>
      </div>

      <!-- Hidden Devices Opt-Out -->
      ${(() => {
        const knownHiddenIds = new Set(state.devices.hidden_devices.map((d) => d.entity_id));
        const orphanHiddenIds = state.settings.hidden_entities.filter(
          (eid) => !knownHiddenIds.has(eid),
        );
        const totalHidden = state.devices.hidden_devices.length + orphanHiddenIds.length;
        return html`
          <div class="ed-card">
            <div class="ed-card-title">
              <ha-icon icon="mdi:eye-off-outline"></ha-icon>
              <span>Hidden Devices (${totalHidden})</span>
            </div>

            ${!readonly && state.devices.devices.length > 0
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
                        (d) => html`<option value=${d.entity_id}>${d.name} (${d.entity_id})</option>`,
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
        `;
      })()}

      <!-- Fade-Out Brightness Rescue -->
      <div class="ed-card">
        <div class="ed-inline">
          <div class="ed-card-title">
            <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
            <span>Fade-Out Rescue Lamps (${rescueEntries.length})</span>
          </div>
          ${!readonly && rescueEntries.length > 0
            ? html`
                <button type="button" class="ss-btn danger sm" @click=${() => cb.onClearRescue()}>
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

      <!-- Admin JSON Backup & Restore -->
      ${!readonly
        ? html`
            <div class="ed-card">
              <div class="ed-card-title">
                <ha-icon icon="mdi:database-export-outline"></ha-icon>
                <span>Backup &amp; Portability</span>
              </div>
              <div class="ss-chip-row">
                <button type="button" class="ss-btn primary" @click=${cb.onExportJson}>
                  <ha-icon icon="mdi:download"></ha-icon>
                  <span>Export JSON</span>
                </button>
                <label class="ss-btn" style="cursor:pointer;">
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

    ${!readonly
      ? html`
          <div class="ed-actions">
            <span class="sc-meta">
              ${dirty ? "Unsaved settings changes" : "All settings saved"}
            </span>
            <div class="ed-actions-btns">
              ${dirty
                ? html`
                    <button
                      type="button"
                      class="ss-btn"
                      ?disabled=${busy}
                      @click=${cb.onResetSettings}
                    >
                      Reset
                    </button>
                  `
                : nothing}
              <button
                type="button"
                class="ss-btn primary"
                ?disabled=${!dirty || busy}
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
