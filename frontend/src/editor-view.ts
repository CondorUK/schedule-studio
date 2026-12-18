import { html, nothing, type TemplateResult } from "lit";
import { renderDevicePicker } from "./device-picker.ts";
import {
  WEEKDAYS,
  findClampedDevices,
  formatFadeDuration,
  formatShortDate,
  formatTargetSummary,
  getEffectiveFadeDuration,
  isDraftDirty,
  kelvinToRgb,
  parseHhmm,
  patchFadeDuration,
  resolveDraftEntities,
  resolveEffectiveKelvinRange,
  validateDraft,
} from "./helpers.ts";
import type { ScheduleItem, StudioState, TriggerType, WeekdayKey } from "./types.ts";

export interface EditorCallbacks {
  onPatchDraft: (patch: Partial<ScheduleItem>) => void;
  onDeviceSearch: (query: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onDuplicate: (scheduleId: string) => void;
  onPreview: (scheduleId: string, leg: "start" | "off") => void;
  onDelete: (scheduleId: string) => void;
}

const PRESET_LIST: readonly { key: keyof StudioState["settings"]["presets"]; label: string }[] = [
  { key: "cosy", label: "Cosy" },
  { key: "warm", label: "Warm" },
  { key: "neutral", label: "Neutral" },
  { key: "daylight", label: "Daylight" },
];

function formatDraftSummary(draft: ScheduleItem, state: StudioState): string {
  const days = draft.is_one_off
    ? draft.one_off_date
      ? `One-Off (${formatShortDate(draft.one_off_date)})`
      : "One-Off"
    : draft.days.length === 7
      ? "Every day"
      : draft.days.length === 5 && !draft.days.includes("sat") && !draft.days.includes("sun")
        ? "Weekdays"
        : draft.days.length === 2 && draft.days.includes("sat") && draft.days.includes("sun")
          ? "Weekends"
          : draft.days.length === 0
            ? "No days selected"
            : `${draft.days.length} days/wk`;

  const fmtLeg = (t: TriggerType, time: string, off: number) =>
    t === "time"
      ? time || "--:--"
      : `${t === "sunrise" ? "Sunrise" : "Sunset"}${off === 0 ? "" : off > 0 ? `+${off}m` : `${off}m`}`;

  const startStr = fmtLeg(draft.trigger_type, draft.time, draft.sun_offset);
  const timing =
    draft.action === "on" && draft.has_off_time
      ? `${startStr} → ${fmtLeg(draft.off_trigger_type, draft.off_time, draft.off_sun_offset)}`
      : startStr;
  const targetStr = formatTargetSummary(draft, state.devices.devices);
  return `${days} · ${timing} · ${targetStr}`;
}

function renderTriggerControls(
  opts: {
    prefix: "start" | "off";
    triggerType: TriggerType;
    time: string;
    sunOffset: number;
    hasEarliest: boolean;
    earliestTime: string;
    hasLatest: boolean;
    latestTime: string;
    allowSun: boolean;
    readonly: boolean;
  },
  onPatch: (patch: Partial<ScheduleItem>) => void,
): TemplateResult {
  const isOff = opts.prefix === "off";
  const showSun = opts.allowSun || opts.triggerType !== "time";
  const setField = (startKey: keyof ScheduleItem, offKey: keyof ScheduleItem, val: unknown) =>
    onPatch({ [isOff ? offKey : startKey]: val } as Partial<ScheduleItem>);

  const earliestM = opts.hasEarliest ? parseHhmm(opts.earliestTime) : null;
  const latestM = opts.hasLatest ? parseHhmm(opts.latestTime) : null;
  const clampInverted = earliestM !== null && latestM !== null && earliestM > latestM;

  return html`
    ${showSun
      ? html`
          <div class="ss-seg equal">
            ${(
              [
                ["time", "Fixed Time", "mdi:clock-outline"],
                ["sunrise", "Sunrise", "mdi:weather-sunset-up"],
                ["sunset", "Sunset", "mdi:weather-sunset-down"],
              ] as const
            ).map(
              ([val, lbl, icon]) => html`
                <button
                  type="button"
                  class="ss-seg-btn ${opts.triggerType === val ? "active amber" : ""}"
                  ?disabled=${opts.readonly}
                  @click=${() => setField("trigger_type", "off_trigger_type", val)}
                >
                  <ha-icon icon=${icon}></ha-icon>
                  <span>${lbl}</span>
                </button>
              `,
            )}
          </div>
        `
      : nothing}

    ${opts.triggerType === "time"
      ? html`
          <div class="ed-field">
            <label>${isOff ? "Auto-Off Time" : "Start Time"}</label>
            <input
              class="ed-input"
              type="time"
              .value=${opts.time}
              ?disabled=${opts.readonly}
              @change=${(e: Event) =>
                setField("time", "off_time", (e.target as HTMLInputElement).value)}
            />
          </div>
        `
      : html`
          <div class="ed-field">
            <div class="ed-inline">
              <label>Offset from ${opts.triggerType}</label>
              <strong>${opts.sunOffset > 0 ? `+${opts.sunOffset}` : opts.sunOffset} min</strong>
            </div>
            <input
              class="ss-range"
              type="range"
              min="-180"
              max="180"
              step="5"
              .value=${String(opts.sunOffset)}
              ?disabled=${opts.readonly}
              @input=${(e: Event) =>
                setField("sun_offset", "off_sun_offset", Number((e.target as HTMLInputElement).value))}
            />
          </div>

          <div class="ed-two-col">
            <div class="ed-field">
              <label class="st-toggle-row">
                <span>Not Before</span>
                <input
                  type="checkbox"
                  class="ss-switch"
                  .checked=${opts.hasEarliest}
                  ?disabled=${opts.readonly}
                  @change=${(e: Event) => {
                    const checked = (e.target as HTMLInputElement).checked;
                    if (opts.prefix === "start") {
                      onPatch({
                        has_earliest: checked,
                        ...(checked ? { earliest_time: opts.earliestTime || "16:00" } : {}),
                      });
                    } else {
                      onPatch({
                        off_has_earliest: checked,
                        ...(checked ? { off_earliest_time: opts.earliestTime || "16:00" } : {}),
                      });
                    }
                  }}
                />
              </label>
              ${opts.hasEarliest
                ? html`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${opts.earliestTime || "16:00"}
                      ?disabled=${opts.readonly}
                      @change=${(e: Event) =>
                        setField(
                          "earliest_time",
                          "off_earliest_time",
                          (e.target as HTMLInputElement).value || "16:00",
                        )}
                    />
                  `
                : nothing}
            </div>

            <div class="ed-field">
              <label class="st-toggle-row">
                <span>Not After</span>
                <input
                  type="checkbox"
                  class="ss-switch"
                  .checked=${opts.hasLatest}
                  ?disabled=${opts.readonly}
                  @change=${(e: Event) => {
                    const checked = (e.target as HTMLInputElement).checked;
                    if (opts.prefix === "start") {
                      onPatch({
                        has_latest: checked,
                        ...(checked ? { latest_time: opts.latestTime || "20:30" } : {}),
                      });
                    } else {
                      onPatch({
                        off_has_latest: checked,
                        ...(checked ? { off_latest_time: opts.latestTime || "20:30" } : {}),
                      });
                    }
                  }}
                />
              </label>
              ${opts.hasLatest
                ? html`
                    <input
                      class="ed-input"
                      type="time"
                      .value=${opts.latestTime || "20:30"}
                      ?disabled=${opts.readonly}
                      @change=${(e: Event) =>
                        setField(
                          "latest_time",
                          "off_latest_time",
                          (e.target as HTMLInputElement).value || "20:30",
                        )}
                    />
                  `
                : nothing}
            </div>
          </div>

          ${clampInverted
            ? html`
                <div class="ss-banner amber">
                  <div class="ss-banner-main">
                    <ha-icon icon="mdi:alert-outline"></ha-icon>
                    <span>Not Before is later than Not After — both clamps will be ignored until fixed.</span>
                  </div>
                </div>
              `
            : nothing}
        `}
  `;
}

export function renderEditorView(
  state: StudioState,
  draft: ScheduleItem,
  saved: ScheduleItem | null,
  deviceSearch: string,
  cb: EditorCallbacks,
  ui: { busy?: boolean; showValidation?: boolean } = {},
): TemplateResult {
  const readonly = !state.permissions.can_edit;
  const busy = Boolean(ui.busy);
  const showValidation = Boolean(ui.showValidation);
  const dirty = isDraftDirty(draft, saved);
  const isExisting = Boolean(saved && draft.id);
  const issues = validateDraft(draft);
  const missingFields = new Set(showValidation ? issues.map((i) => i.field) : []);
  const resolvedEntities = resolveDraftEntities(draft, state.devices.devices);
  const resolvedSet = new Set(resolvedEntities);
  const selectedKnown = state.devices.devices.filter((d) => resolvedSet.has(d.entity_id));
  const isAllOnOffOnly =
    selectedKnown.length > 0 &&
    selectedKnown.every((d) => d.domain === "switch" || !d.is_dimmable);
  const glowRgb =
    draft.action === "off" ? "129, 140, 248" : kelvinToRgb(draft.color_temp || 3000);
  const effectiveFade = getEffectiveFadeDuration(draft);
  const fadeDisplay = formatFadeDuration(effectiveFade, state.settings.default_transition);

  const toggleDay = (day: WeekdayKey) => {
    const next = WEEKDAYS.map((w) => w.key).filter((k) =>
      k === day ? !draft.days.includes(day) : draft.days.includes(k),
    );
    cb.onPatchDraft({ days: next });
  };

  return html`
    ${readonly
      ? html`
          <div class="ss-banner amber" style="margin-bottom:12px;">
            <div class="ss-banner-main">
              <ha-icon icon="mdi:lock-outline"></ha-icon>
              <span>Your household role only permits viewing, toggling, and skipping schedules.</span>
            </div>
          </div>
        `
      : nothing}

    <div class="ed-grid">
      <div class="ed-col">
        <!-- Card 1: Basics -->
        <div class="ed-card">
          <div class="ed-card-hdr">
            <div class="ed-card-title">
              <ha-icon icon="mdi:tune"></ha-icon>
              <span>Basics</span>
            </div>
            <label class="ed-inline" style="gap:8px; font-size:0.82rem; cursor:pointer;">
              <span class="ed-row-label">Enabled</span>
              <input
                type="checkbox"
                class="ss-switch"
                .checked=${draft.enabled}
                ?disabled=${readonly}
                @change=${(e: Event) =>
                  cb.onPatchDraft({ enabled: (e.target as HTMLInputElement).checked })}
              />
            </label>
          </div>

          <div class="ed-field">
            <label for="ss-name">Schedule Name</label>
            <input
              id="ss-name"
              class="ed-input ${missingFields.has("name") ? "invalid" : ""}"
              type="text"
              placeholder="e.g. Evening On — Living Room"
              .value=${draft.name}
              ?disabled=${readonly}
              aria-invalid=${missingFields.has("name")}
              @input=${(e: Event) => cb.onPatchDraft({ name: (e.target as HTMLInputElement).value })}
            />
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${draft.action === "on" ? "active green" : ""}"
              ?disabled=${readonly}
              @click=${() => cb.onPatchDraft({ action: "on" })}
            >
              <ha-icon icon="mdi:lightbulb-on-outline"></ha-icon>
              <span>Turn On</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${draft.action === "off" ? "active amber" : ""}"
              ?disabled=${readonly}
              @click=${() => cb.onPatchDraft({ action: "off", has_off_time: false })}
            >
              <ha-icon icon="mdi:lightbulb-off-outline"></ha-icon>
              <span>Turn Off</span>
            </button>
          </div>

          ${isExisting && !readonly
            ? html`
                <div class="ss-chip-row ed-divider">
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    ?disabled=${dirty || busy}
                    title=${dirty ? "Save changes to preview" : "Run Start leg now"}
                    @click=${() => cb.onPreview(draft.id, "start")}
                  >
                    <ha-icon icon="mdi:play"></ha-icon>
                    <span>Preview</span>
                  </button>
                  ${draft.has_off_time && draft.action === "on"
                    ? html`
                        <button
                          type="button"
                          class="ss-btn sm"
                          ?disabled=${dirty || busy}
                          title=${dirty ? "Save changes to preview" : "Run Auto-Off leg now"}
                          @click=${() => cb.onPreview(draft.id, "off")}
                        >
                          <ha-icon icon="mdi:stop-circle-outline"></ha-icon>
                          <span>Preview Off</span>
                        </button>
                      `
                    : nothing}
                  <button
                    type="button"
                    class="ss-btn ghost sm"
                    ?disabled=${busy}
                    @click=${() => cb.onDuplicate(draft.id)}
                  >
                    <ha-icon icon="mdi:content-copy"></ha-icon>
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    class="ss-btn danger sm"
                    style="margin-left:auto;"
                    ?disabled=${busy}
                    @click=${() => cb.onDelete(draft.id)}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon>
                    <span>Delete</span>
                  </button>
                </div>
                ${dirty
                  ? html`<div class="sc-meta">Save changes before previewing.</div>`
                  : nothing}
              `
            : nothing}
        </div>

        <!-- Card 2: Timing & Repeat -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:clock-time-four-outline"></ha-icon>
            <span>Timing &amp; Repeat</span>
          </div>

          <div class="ss-seg equal">
            <button
              type="button"
              class="ss-seg-btn ${!draft.is_one_off ? "active" : ""}"
              ?disabled=${readonly}
              @click=${() => cb.onPatchDraft({ is_one_off: false })}
            >
              <ha-icon icon="mdi:repeat"></ha-icon>
              <span>Recurring</span>
            </button>
            <button
              type="button"
              class="ss-seg-btn ${draft.is_one_off ? "active amber" : ""}"
              ?disabled=${readonly}
              @click=${() =>
                cb.onPatchDraft({
                  is_one_off: true,
                  one_off_date: draft.one_off_date || state.sun_times.date,
                })}
            >
              <ha-icon icon="mdi:calendar-today"></ha-icon>
              <span>One-Off</span>
            </button>
          </div>

          ${draft.is_one_off
            ? html`
                <div class="ed-field">
                  <label>Date</label>
                  <input
                    class="ed-input"
                    type="date"
                    .value=${draft.one_off_date || state.sun_times.date}
                    ?disabled=${readonly}
                    @change=${(e: Event) =>
                      cb.onPatchDraft({
                        one_off_date: (e.target as HTMLInputElement).value || state.sun_times.date,
                      })}
                  />
                </div>
              `
            : html`
                <div id="ss-days-field" class="ed-field">
                  <label>
                    Days
                    ${missingFields.has("days")
                      ? html`<span style="color:rgb(var(--ss-red-rgb));font-weight:600;"> · Pick at least 1</span>`
                      : nothing}
                  </label>
                  <div class="ed-days">
                    ${WEEKDAYS.map(
                      (w) => html`
                        <button
                          type="button"
                          class="ed-day-pill ${draft.days.includes(w.key) ? "active" : ""}"
                          ?disabled=${readonly}
                          aria-label=${w.label}
                          @click=${() => toggleDay(w.key)}
                        >
                          ${w.short}
                        </button>
                      `,
                    )}
                  </div>
                </div>
              `}

          ${renderTriggerControls(
            {
              prefix: "start",
              triggerType: draft.trigger_type,
              time: draft.time,
              sunOffset: draft.sun_offset,
              hasEarliest: draft.has_earliest,
              earliestTime: draft.earliest_time,
              hasLatest: draft.has_latest,
              latestTime: draft.latest_time,
              allowSun: state.settings.enable_sun_triggers,
              readonly,
            },
            cb.onPatchDraft,
          )}

          ${draft.action === "on"
            ? html`
                <div class="ed-divider">
                  <label class="st-toggle-row">
                    <span class="ed-row-label" style="font-weight:600; color:var(--primary-text-color);">
                      Paired Auto-Off
                    </span>
                    <input
                      type="checkbox"
                      class="ss-switch"
                      .checked=${draft.has_off_time}
                      ?disabled=${readonly}
                      @change=${(e: Event) =>
                        cb.onPatchDraft({
                          has_off_time: (e.target as HTMLInputElement).checked,
                          off_time: draft.off_time || "22:30",
                        })}
                    />
                  </label>
                  ${draft.has_off_time
                    ? html`
                        <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                          ${renderTriggerControls(
                            {
                              prefix: "off",
                              triggerType: draft.off_trigger_type,
                              time: draft.off_time,
                              sunOffset: draft.off_sun_offset,
                              hasEarliest: draft.off_has_earliest,
                              earliestTime: draft.off_earliest_time,
                              hasLatest: draft.off_has_latest,
                              latestTime: draft.off_latest_time,
                              allowSun: state.settings.enable_sun_triggers,
                              readonly,
                            },
                            cb.onPatchDraft,
                          )}
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        <!-- Card 3: Lighting & Fade -->
        <div class="ed-card">
          <div class="ed-card-title">
            <ha-icon icon="mdi:brightness-6"></ha-icon>
            <span>Lighting &amp; Fade</span>
          </div>

          ${isAllOnOffOnly
            ? html`
                <div class="ed-onoff-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Selected devices are on/off only — fade, brightness, and colour temperature won't apply.
                  </span>
                </div>
              `
            : nothing}

          ${(() => {
            const sliderVal = effectiveFade <= 0 ? 0 : Math.max(1, Math.round(effectiveFade));
            const fadePct = Math.min(100, Math.max(0, (sliderVal / 60) * 100));
            return html`
              <div class="ed-field ${isAllOnOffOnly ? "ed-dimmed" : ""}">
                <div class="ed-inline">
                  <label>Fade</label>
                  <strong class="ss-tabular">${fadeDisplay}</strong>
                </div>
                <div class="ss-seg equal">
                  ${(
                    [
                      [0, "Instant"],
                      [0.25, "15s"],
                      [0.5, "30s"],
                      [5, "5m"],
                      [15, "15m"],
                      [60, "60m"],
                    ] as const
                  ).map(
                    ([val, label]) => html`
                      <button
                        type="button"
                        class="ss-seg-btn ${effectiveFade === val ? (val === 0 ? "active" : "active amber") : ""}"
                        ?disabled=${readonly}
                        @click=${() => cb.onPatchDraft(patchFadeDuration(val))}
                      >
                        <span>${label}</span>
                      </button>
                    `,
                  )}
                </div>
                <input
                  class="ss-range"
                  type="range"
                  min="0"
                  max="60"
                  step="1"
                  .value=${String(sliderVal)}
                  style="background:linear-gradient(90deg, rgb(var(--ss-primary-rgb)) ${fadePct}%, var(--ss-track) ${fadePct}%);"
                  ?disabled=${readonly}
                  @input=${(e: Event) =>
                    cb.onPatchDraft(patchFadeDuration(Number((e.target as HTMLInputElement).value)))}
                />
              </div>
            `;
          })()}

          ${draft.action === "on"
            ? html`
                <div class="ed-field ${isAllOnOffOnly ? "ed-dimmed" : ""}">
                  <div class="ed-inline">
                    <label>Target Brightness</label>
                    <strong class="ss-tabular">${draft.brightness}%</strong>
                  </div>
                  <div
                    class="ss-glow-slider ${readonly ? "disabled" : ""}"
                    style="--glow-rgb: ${glowRgb};"
                  >
                    <div class="ss-glow-fill" style="width:${draft.brightness}%;"></div>
                    <div class="ss-glow-overlay">
                      <span
                        class="ss-glow-overlay-left"
                        style="color:${draft.brightness > 32 ? "#141821" : "var(--primary-text-color)"};"
                      >
                        <ha-icon icon="mdi:brightness-6"></ha-icon>
                        <span>Brightness</span>
                      </span>
                      <span
                        style="color:${draft.brightness > 82 ? "#141821" : "var(--primary-text-color)"};"
                      >
                        ${draft.brightness}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      step="1"
                      aria-label="Target Brightness"
                      .value=${String(draft.brightness)}
                      ?disabled=${readonly}
                      @input=${(e: Event) =>
                        cb.onPatchDraft({ brightness: Number((e.target as HTMLInputElement).value) })}
                    />
                  </div>
                </div>

                ${(() => {
                  const kr = resolveEffectiveKelvinRange(
                    state.settings,
                    state.devices.kelvin_range,
                  );
                  const sMin = Math.min(kr.min, draft.color_temp);
                  const sMax = Math.max(kr.max, draft.color_temp);
                  const clamped = findClampedDevices(
                    draft.color_temp,
                    resolvedEntities,
                    state.devices.devices,
                  );
                  return html`
                    <div class="ed-field ${isAllOnOffOnly ? "ed-dimmed" : ""}">
                      <div class="ed-inline">
                        <label>
                          Colour Temperature
                          <span class="sc-meta">
                            (${kr.min}–${kr.max} K · ${kr.isOverride ? "Override" : "Auto"})
                          </span>
                        </label>
                        <strong class="ss-tabular">
                          <span
                            class="ss-k-dot"
                            style="background:rgb(${glowRgb});box-shadow:0 0 8px rgba(${glowRgb}, 0.6);"
                          ></span
                          >${draft.color_temp} K
                        </strong>
                      </div>
                      <div class="ss-seg equal">
                        ${PRESET_LIST.map((p) => {
                          const k = state.settings.presets[p.key];
                          const active = draft.color_preset === p.key && draft.color_temp === k;
                          return html`
                            <button
                              type="button"
                              class="ss-seg-btn ${active ? "active amber" : ""}"
                              ?disabled=${readonly}
                              @click=${() => cb.onPatchDraft({ color_preset: p.key, color_temp: k })}
                            >
                              <span>${p.label}</span>
                            </button>
                          `;
                        })}
                      </div>
                      <input
                        class="ss-kelvin-slider"
                        type="range"
                        min=${String(sMin)}
                        max=${String(sMax)}
                        step="50"
                        .value=${String(draft.color_temp)}
                        ?disabled=${readonly}
                        @input=${(e: Event) =>
                          cb.onPatchDraft({
                            color_preset: "custom",
                            color_temp: Number((e.target as HTMLInputElement).value),
                          })}
                      />
                      ${clamped.length > 0
                        ? html`
                            <div class="sc-meta" style="color:var(--warning-color, #ff9800);">
                              Clamped at runtime:
                              ${clamped
                                .map(
                                  (d) =>
                                    `${d.name} (${d.min_color_temp_kelvin}–${d.max_color_temp_kelvin} K)`,
                                )
                                .join(", ")}
                            </div>
                          `
                        : nothing}
                    </div>
                  `;
                })()}

                <label class="st-toggle-row">
                  <span class="ed-row-label">Include already-on lights (glide smoothly)</span>
                  <input
                    type="checkbox"
                    class="ss-switch"
                    .checked=${draft.include_already_on}
                    ?disabled=${readonly}
                    @change=${(e: Event) =>
                      cb.onPatchDraft({ include_already_on: (e.target as HTMLInputElement).checked })}
                  />
                </label>
              `
            : nothing}
        </div>
      </div>

      <!-- Right Column: Live Lighting Preview + Floor/Area Device Picker -->
      <div class="ed-col">
        <div class="ed-preview-card" style="--glow-rgb: ${glowRgb};">
          <div
            class="ed-preview-orb ${draft.action === "off" ? "off" : ""}"
            style=${draft.action === "on"
              ? `opacity:${(0.28 + (draft.brightness / 100) * 0.72).toFixed(2)}; box-shadow:0 0 ${Math.round(draft.brightness * 0.34)}px rgba(${glowRgb}, ${(0.25 + (draft.brightness / 100) * 0.5).toFixed(2)});`
              : ""}
          >
            <ha-icon
              icon=${draft.action === "off" ? "mdi:lightbulb-off-outline" : "mdi:lightbulb-on"}
            ></ha-icon>
          </div>
          <div class="ed-preview-body">
            <div class="ed-preview-kicker">Live Schedule Preview</div>
            <div class="ed-preview-spec">
              ${draft.action === "off"
                ? isAllOnOffOnly
                  ? "Turn Off · On/Off only"
                  : `Turn Off · ${fadeDisplay}`
                : isAllOnOffOnly
                  ? "Turn On · On/Off only"
                  : `${draft.brightness}% · ${draft.color_temp} K · ${fadeDisplay}`}
            </div>
            <div class="ed-preview-sub">${formatDraftSummary(draft, state)}</div>
          </div>
        </div>

        ${renderDevicePicker(
          state,
          {
            entities: draft.entities,
            floors: draft.floors ?? [],
            areas: draft.areas ?? [],
            exclude_entities: draft.exclude_entities ?? [],
          },
          deviceSearch,
          readonly,
          {
            onSearch: cb.onDeviceSearch,
            onPatchTargets: (patch) => cb.onPatchDraft(patch),
          },
          missingFields.has("entities"),
        )}
      </div>
    </div>

    <div class="ed-actions">
      ${showValidation && issues.length > 0
        ? html`
            <span class="ed-validation-msg" role="alert">
              <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
              <span>${issues.map((i) => i.message).join(" · ")}</span>
            </span>
          `
        : html`
            <span class="sc-meta">
              ${dirty
                ? "Unsaved changes"
                : isExisting
                  ? draft.name || "Editing schedule"
                  : "New schedule"}
            </span>
          `}
      <div class="ed-actions-btns">
        <button type="button" class="ss-btn" ?disabled=${busy} @click=${cb.onCancel}>Cancel</button>
        ${!readonly
          ? html`
              <button type="button" class="ss-btn primary" ?disabled=${busy} @click=${cb.onSave}>
                <ha-icon icon="mdi:content-save-outline"></ha-icon>
                <span>
                  ${busy ? "Saving…" : isExisting ? "Save Changes" : "Create Schedule"}
                </span>
              </button>
            `
          : nothing}
      </div>
    </div>
  `;
}
