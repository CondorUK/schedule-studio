import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./card-editor.ts";
import { renderEditorView } from "./editor-view.ts";
import {
  createEmptyDraft,
  describeSkipAction,
  serializeScheduleForUpsert,
  weekdayFromIso,
} from "./helpers.ts";
import { renderSchedulesView } from "./schedules-view.ts";
import { renderSettingsView } from "./settings-view.ts";
import { studioStyles } from "./styles.ts";
import { renderTimelineView } from "./timeline-view.ts";
import type {
  HomeAssistant,
  ScheduleItem,
  ScheduleStudioCardConfig,
  StudioSettings,
  StudioState,
  StudioTab,
  WeekdayKey,
} from "./types.ts";

export type { ScheduleStudioCardConfig } from "./types.ts";

@customElement("schedule-studio-card")
export class ScheduleStudioCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config: ScheduleStudioCardConfig = {
    type: "custom:schedule-studio-card",
  };
  @property({ type: Boolean, reflect: true }) public compact = false;

  @state() private _studio: StudioState | null = null;
  @state() private _tab: StudioTab = "schedules";
  @state() private _selectedDay: WeekdayKey = "mon";
  @state() private _draft: ScheduleItem | null = null;
  @state() private _editingSavedId: string | null = null;
  @state() private _deviceSearch = "";
  @state() private _settingsDraft: StudioSettings | null = null;
  @state() private _deletedOpen = false;
  @state() private _logOpen = false;
  @state() private _conflictsOpen = false;
  @state() private _toast: { kind: "error" | "info"; text: string } | null = null;
  @state() private _skipModal: ScheduleItem | null = null;
  @state() private _previewModal: { scheduleId: string; leg: "start" | "off" } | null = null;
  @state() private _importModal: Record<string, unknown> | null = null;
  @state() private _purgeModal: { id?: string; name?: string; count: number } | null = null;

  private _unsub: (() => void) | null = null;
  private _subscribedConn: unknown = null;
  private _subscribing = false;
  private _hasInitialTab = false;
  private _lastDefaultTab: StudioTab | undefined;

  private _handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return;
    if (this._skipModal || this._previewModal || this._importModal || this._purgeModal) {
      this._skipModal = null;
      this._previewModal = null;
      this._importModal = null;
      this._purgeModal = null;
    }
  };

  static styles = studioStyles;

  public static getConfigElement(): HTMLElement {
    return document.createElement("schedule-studio-card-editor");
  }

  public static getStubConfig(): ScheduleStudioCardConfig {
    return {
      type: "custom:schedule-studio-card",
      title: "Schedule Studio",
      default_tab: "schedules",
      hide_settings: false,
      compact: false,
    };
  }

  public setConfig(config: ScheduleStudioCardConfig): void {
    const validTabs: readonly StudioTab[] = ["schedules", "timeline", "editor", "settings"];
    this.config = { ...config };
    this.compact = Boolean(config.compact);
    const requested = config.default_tab && validTabs.includes(config.default_tab)
      ? config.default_tab
      : undefined;
    if (requested && (!this._hasInitialTab || requested !== this._lastDefaultTab)) {
      this._tab = config.hide_settings && requested === "settings" ? "schedules" : requested;
      this._lastDefaultTab = requested;
      this._hasInitialTab = true;
    } else if (!this._hasInitialTab) {
      this._hasInitialTab = true;
    }
    if (config.hide_settings && this._tab === "settings") {
      this._tab = "schedules";
    }
  }

  public getCardSize(): number {
    return this.compact ? 5 : 8;
  }

  public connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this._handleKeyDown);
    void this._ensureSubscribed();
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._handleKeyDown);
    this._teardownSub();
  }

  protected updated(): void {
    if (this.hass?.connection && this._subscribedConn !== this.hass.connection && !this._subscribing) {
      void this._ensureSubscribed();
    }
  }

  private _teardownSub(): void {
    if (this._unsub) {
      this._unsub();
      this._unsub = null;
    }
    this._subscribedConn = null;
  }

  private async _ensureSubscribed(): Promise<void> {
    const conn = this.hass?.connection;
    if (!conn || this._subscribing || this._subscribedConn === conn) return;
    this._teardownSub();
    this._subscribing = true;
    try {
      const unsub = await conn.subscribeMessage<StudioState>(
        (payload) => {
          const isFirst = this._studio === null;
          this._studio = payload;
          if (isFirst) {
            this._selectedDay = weekdayFromIso(payload.sun_times.date);
          }
          if (!this._settingsDraft) {
            this._settingsDraft = structuredClone(payload.settings);
          }
        },
        { type: "schedule_studio/subscribe" },
      );
      if (!this.isConnected || this.hass?.connection !== conn) {
        unsub();
        return;
      }
      this._unsub = unsub;
      this._subscribedConn = conn;
    } catch (err) {
      if (this.isConnected) {
        this._showToast("error", `Failed to connect to Schedule Studio: ${this._errText(err)}`);
      }
    } finally {
      this._subscribing = false;
      if (this.isConnected && this.hass?.connection && this._subscribedConn !== this.hass.connection) {
        void this._ensureSubscribed();
      }
    }
  }

  private _errText(err: unknown): string {
    if (err && typeof err === "object" && "message" in err) {
      return String((err as { message: unknown }).message);
    }
    return String(err);
  }

  private _showToast(kind: "error" | "info", text: string): void {
    this._toast = { kind, text };
  }

  private async _send<T = unknown>(msg: Record<string, unknown>): Promise<T | null> {
    if (!this.hass?.connection) return null;
    try {
      return await this.hass.connection.sendMessagePromise<T>(msg);
    } catch (err) {
      this._showToast("error", this._errText(err));
      return null;
    }
  }

  private _openNewSchedule(): void {
    if (!this._studio) return;
    this._draft = createEmptyDraft(this._studio.settings, this._studio.sun_times.date);
    this._editingSavedId = null;
    this._deviceSearch = "";
    this._tab = "editor";
  }

  private _openEditSchedule(sched: ScheduleItem): void {
    this._draft = structuredClone(sched);
    this._editingSavedId = sched.id;
    this._deviceSearch = "";
    this._tab = "editor";
  }

  private async _saveDraft(): Promise<void> {
    const draft =
      this._draft ??
      (this._studio ? createEmptyDraft(this._studio.settings, this._studio.sun_times.date) : null);
    if (!draft) return;
    const payload = serializeScheduleForUpsert(draft);
    const res = await this._send<{ schedule: ScheduleItem }>({
      type: "schedule_studio/upsert_schedule",
      schedule: payload,
    });
    if (res) {
      this._draft = null;
      this._editingSavedId = null;
      this._tab = "schedules";
      this._showToast("info", `Saved "${res.schedule.name}".`);
    }
  }

  private async _executePreview(scheduleId: string, leg: "start" | "off"): Promise<void> {
    const res = await this._send({
      type: "schedule_studio/run_schedule",
      schedule_id: scheduleId,
      leg,
      force_preview: true,
    });
    if (res) {
      this._showToast("info", `Preview triggered (${leg} leg).`);
    }
  }

  private async _exportJson(): Promise<void> {
    const res = await this._send<{ backup: Record<string, unknown> }>({
      type: "schedule_studio/export_json",
    });
    if (!res) return;
    const blob = new Blob([JSON.stringify(res.backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `schedule-studio-backup-${this._studio?.sun_times.date ?? "export"}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private _renderHeaderBanners(st: StudioState) {
    return html`
      <div class="ss-banners">
        ${st.options.shadow_mode
          ? html`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:ghost-outline"></ha-icon>
                  <div>
                    <strong>Shadow / Dry-Run Mode is active.</strong>
                    Scheduled runs are logged without controlling physical devices.
                  </div>
                </div>
              </div>
            `
          : nothing}

        ${st.conflicts.length > 0
          ? html`
              <div class="ss-banner amber">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:alert-outline"></ha-icon>
                  <div>
                    <strong>
                      ${st.conflicts.length} schedule conflict${st.conflicts.length === 1 ? "" : "s"} detected
                    </strong>
                    ${this._conflictsOpen
                      ? html`
                          <ul class="ss-conflict-list">
                            ${st.conflicts.map((c) => html`<li>${c.message}</li>`)}
                          </ul>
                        `
                      : nothing}
                  </div>
                </div>
                <button
                  type="button"
                  class="ss-btn amber sm"
                  @click=${() => {
                    this._conflictsOpen = !this._conflictsOpen;
                  }}
                >
                  ${this._conflictsOpen ? "Hide" : "Details"}
                </button>
              </div>
            `
          : nothing}

        ${st.active_fades.length > 0
          ? html`
              <div class="ss-banner blue">
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:chart-bell-curve-cumulative"></ha-icon>
                  <div>
                    <strong>
                      ${st.active_fades.length} active smooth fade${st.active_fades.length === 1 ? "" : "s"}
                    </strong>
                    (${st.active_fades.map((f) => `${f.direction.toUpperCase()} · ${f.entities.length} lamp${f.entities.length === 1 ? "" : "s"}`).join(", ")})
                  </div>
                </div>
                ${st.permissions.can_edit
                  ? html`
                      <button
                        type="button"
                        class="ss-btn danger sm"
                        @click=${() => this._send({ type: "schedule_studio/cancel_fade" })}
                      >
                        Cancel
                      </button>
                    `
                  : nothing}
              </div>
            `
          : nothing}

        ${this._toast
          ? html`
              <div class="ss-banner ${this._toast.kind === "error" ? "error" : "blue"}">
                <div class="ss-banner-main">
                  <ha-icon
                    icon=${this._toast.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
                  ></ha-icon>
                  <span>${this._toast.text}</span>
                </div>
                <button
                  type="button"
                  class="ss-btn sm"
                  @click=${() => {
                    this._toast = null;
                  }}
                >
                  Dismiss
                </button>
              </div>
            `
          : nothing}
      </div>
    `;
  }

  private _renderModals() {
    if (this._skipModal) {
      const target = this._skipModal;
      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._skipModal = null)}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(e: Event) => e.stopPropagation()}>
            <h3>Skip Next Run?</h3>
            <p><strong>${target.name}</strong> — ${describeSkipAction(target)}</p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => (this._skipModal = null)}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn amber"
                @click=${async () => {
                  this._skipModal = null;
                  await this._send({ type: "schedule_studio/skip_next", schedule_id: target.id });
                }}
              >
                Confirm Skip
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (this._previewModal) {
      const { scheduleId, leg } = this._previewModal;
      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._previewModal = null)}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(e: Event) => e.stopPropagation()}>
            <h3>Preview While Shadow Mode Is Active?</h3>
            <p>
              Shadow Mode is currently on. Previewing will bypass Shadow Mode and control the
              selected physical lights immediately.
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => (this._previewModal = null)}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn amber"
                @click=${async () => {
                  this._previewModal = null;
                  await this._executePreview(scheduleId, leg);
                }}
              >
                Run Preview Now
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (this._importModal) {
      const backup = this._importModal;
      const count = Array.isArray(backup.schedules) ? backup.schedules.length : 0;
      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._importModal = null)}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(e: Event) => e.stopPropagation()}>
            <h3>Import Schedule Studio Backup?</h3>
            <p>
              This will replace current schedules and settings with the imported backup
              (${count} schedule${count === 1 ? "" : "s"}).
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => (this._importModal = null)}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn danger"
                @click=${async () => {
                  this._importModal = null;
                  const res = await this._send<{ imported_count: number }>({
                    type: "schedule_studio/import_json",
                    backup,
                  });
                  if (res) {
                    this._settingsDraft = this._studio
                      ? structuredClone(this._studio.settings)
                      : null;
                    this._showToast("info", `Imported ${res.imported_count} schedules.`);
                  }
                }}
              >
                Replace &amp; Import
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (this._purgeModal) {
      const { id, name, count } = this._purgeModal;
      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._purgeModal = null)}>
          <div class="ss-modal" role="dialog" aria-modal="true" @click=${(e: Event) => e.stopPropagation()}>
            <h3>${id ? "Permanently Purge Schedule?" : "Permanently Purge All Deleted?"}</h3>
            <p>
              ${id
                ? html`This will permanently delete <strong>${name || id}</strong>. This cannot be undone.`
                : html`This will permanently delete all ${count} deleted schedule${count === 1 ? "" : "s"}. This cannot be undone.`}
            </p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => (this._purgeModal = null)}>
                Cancel
              </button>
              <button
                type="button"
                class="ss-btn danger"
                @click=${async () => {
                  this._purgeModal = null;
                  const res = await this._send<{ purged: number }>(
                    id
                      ? { type: "schedule_studio/purge_deleted", schedule_id: id }
                      : { type: "schedule_studio/purge_deleted" },
                  );
                  if (res) {
                    this._showToast(
                      "info",
                      `Permanently purged ${res.purged} schedule${res.purged === 1 ? "" : "s"}.`,
                    );
                  }
                }}
              >
                Purge Permanently
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return nothing;
  }

  protected render() {
    const st = this._studio;
    const hideSettings = Boolean(this.config.hide_settings);
    const tabs: { id: StudioTab; label: string; icon: string }[] = [
      { id: "schedules", label: "Schedules", icon: "mdi:format-list-bulleted" },
      { id: "timeline", label: "Timeline", icon: "mdi:chart-timeline" },
      { id: "editor", label: "Editor", icon: "mdi:pencil-outline" },
      ...(hideSettings ? [] : [{ id: "settings" as const, label: "Settings", icon: "mdi:cog-outline" }]),
    ];

    const activeDraft =
      st && (this._draft ?? createEmptyDraft(st.settings, st.sun_times.date));
    const savedForDraft =
      st && this._editingSavedId
        ? (st.schedules.find((s) => s.id === this._editingSavedId) ?? null)
        : null;

    return html`
      <ha-card>
        <div class="ss-accent-bar" aria-hidden="true"></div>
        <div class="ss-header">
          <div class="ss-title">
            <svg class="ss-brand-mark" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
              <defs>
                <linearGradient id="ss-arc" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stop-color="#ff8c24" />
                  <stop offset="50%" stop-color="#ffe6a3" />
                  <stop offset="100%" stop-color="#38bdf8" />
                </linearGradient>
                <linearGradient id="ss-bulb" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stop-color="#fff4c4" />
                  <stop offset="100%" stop-color="#ff9f2e" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="15" fill="#131c2e" />
              <path
                d="M17.5 47 A21 21 0 1 1 46.5 47"
                fill="none"
                stroke="url(#ss-arc)"
                stroke-width="3.6"
                stroke-linecap="round"
              />
              <path
                d="M32 17 C24.5 17 20 22.3 20 28.8 C20 33.4 22.8 36.6 25 39.2 C26.2 40.6 26.6 42.2 26.8 44 H37.2 C37.4 42.2 37.8 40.6 39 39.2 C41.2 36.6 44 33.4 44 28.8 C44 22.3 39.5 17 32 17 Z"
                fill="url(#ss-bulb)"
              />
              <path
                d="M32 23 V31 L37.5 34"
                fill="none"
                stroke="#131c2e"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <rect x="27.2" y="46.4" width="9.6" height="3.2" rx="1.6" fill="#cbd5e1" />
              <rect x="29" y="51" width="6" height="2.6" rx="1.3" fill="#94a3b8" />
            </svg>
            <span>${this.config.title || "Schedule Studio"}</span>
          </div>
        </div>

        <div class="ss-tabs-wrap">
          <div class="ss-tabs" role="tablist">
            ${tabs.map(
              (t) => html`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === t.id}
                  class="ss-tab ${this._tab === t.id ? "active" : ""}"
                  @click=${() => {
                    if (t.id === "editor" && !this._draft && st) {
                      this._draft = createEmptyDraft(st.settings, st.sun_times.date);
                      this._editingSavedId = null;
                    }
                    if (t.id === "settings" && st) {
                      this._settingsDraft = structuredClone(st.settings);
                    }
                    this._tab = t.id;
                  }}
                >
                  <ha-icon icon=${t.icon}></ha-icon>
                  <span>${t.label}</span>
                </button>
              `,
            )}
          </div>
        </div>

        ${st ? this._renderHeaderBanners(st) : nothing}

        <div class="ss-body">
          ${!st
            ? html`<div class="ss-empty">Connecting to Schedule Studio…</div>`
            : this._tab === "timeline"
              ? renderTimelineView(
                  st,
                  this._selectedDay,
                  (day) => {
                    this._selectedDay = day;
                  },
                  (sched) => this._openEditSchedule(sched),
                )
              : this._tab === "editor" && activeDraft
                ? renderEditorView(st, activeDraft, savedForDraft, this._deviceSearch, {
                    onPatchDraft: (patch) => {
                      this._draft = { ...activeDraft, ...patch };
                    },
                    onDeviceSearch: (q) => {
                      this._deviceSearch = q;
                    },
                    onSave: () => void this._saveDraft(),
                    onCancel: () => {
                      this._draft = null;
                      this._editingSavedId = null;
                      this._tab = "schedules";
                    },
                    onDuplicate: async (id) => {
                      const res = await this._send<{ schedule: ScheduleItem }>({
                        type: "schedule_studio/duplicate_schedule",
                        schedule_id: id,
                      });
                      if (res) {
                        this._openEditSchedule(res.schedule);
                        this._showToast("info", `Duplicated "${res.schedule.name}".`);
                      }
                    },
                    onPreview: (id, leg) => {
                      if (st.options.shadow_mode) {
                        this._previewModal = { scheduleId: id, leg };
                      } else {
                        void this._executePreview(id, leg);
                      }
                    },
                    onDelete: async (id) => {
                      const res = await this._send({
                        type: "schedule_studio/soft_delete_schedule",
                        schedule_id: id,
                      });
                      if (res) {
                        this._draft = null;
                        this._editingSavedId = null;
                        this._tab = "schedules";
                        this._showToast("info", "Moved schedule to Deleted Automations.");
                      }
                    },
                  })
                : this._tab === "settings" && !hideSettings
                  ? renderSettingsView(
                      st,
                      this._settingsDraft ?? structuredClone(st.settings),
                      {
                        onPatchSettings: (patch) => {
                          const cur = this._settingsDraft ?? structuredClone(st.settings);
                          this._settingsDraft = { ...cur, ...patch };
                        },
                        onPatchBucket: (key, val) => {
                          const cur = this._settingsDraft ?? structuredClone(st.settings);
                          this._settingsDraft = {
                            ...cur,
                            buckets: { ...cur.buckets, [key]: val },
                          };
                        },
                        onPatchPreset: (key, val) => {
                          const cur = this._settingsDraft ?? structuredClone(st.settings);
                          this._settingsDraft = {
                            ...cur,
                            presets: { ...cur.presets, [key]: val },
                          };
                        },
                        onSaveSettings: async () => {
                          const draft = this._settingsDraft ?? structuredClone(st.settings);
                          const res = await this._send<{ settings: StudioSettings }>({
                            type: "schedule_studio/update_settings",
                            settings: draft,
                          });
                          if (res) {
                            this._settingsDraft = structuredClone(res.settings);
                            this._showToast("info", "Settings saved.");
                          }
                        },
                        onHideEntity: async (eid) => {
                          const hidden = Array.from(
                            new Set([...st.settings.hidden_entities, eid]),
                          );
                          const res = await this._send<{ settings: StudioSettings }>({
                            type: "schedule_studio/update_settings",
                            settings: { hidden_entities: hidden },
                          });
                          if (res && this._settingsDraft) {
                            this._settingsDraft = {
                              ...this._settingsDraft,
                              hidden_entities: [...res.settings.hidden_entities],
                            };
                          }
                        },
                        onUnhideEntity: async (eid) => {
                          const hidden = st.settings.hidden_entities.filter((x) => x !== eid);
                          const res = await this._send<{ settings: StudioSettings }>({
                            type: "schedule_studio/update_settings",
                            settings: { hidden_entities: hidden },
                          });
                          if (res && this._settingsDraft) {
                            this._settingsDraft = {
                              ...this._settingsDraft,
                              hidden_entities: [...res.settings.hidden_entities],
                            };
                          }
                        },
                        onClearRescue: (eid) =>
                          void this._send(
                            eid
                              ? { type: "schedule_studio/clear_rescue", entity_id: eid }
                              : { type: "schedule_studio/clear_rescue" },
                          ),
                        onExportJson: () => void this._exportJson(),
                        onImportJson: (backup) => {
                          this._importModal = backup;
                        },
                        onError: (msg) => this._showToast("error", msg),
                      },
                    )
                  : renderSchedulesView(
                      st,
                      { deletedOpen: this._deletedOpen, logOpen: this._logOpen },
                      {
                        onNewSchedule: () => this._openNewSchedule(),
                        onEditSchedule: (sched) => this._openEditSchedule(sched),
                        onToggleEnabled: (sched) =>
                          void this._send({
                            type: "schedule_studio/set_enabled",
                            schedule_id: sched.id,
                            enabled: !sched.enabled,
                          }),
                        onRequestSkip: (sched) => {
                          this._skipModal = sched;
                        },
                        onClearSkip: (sched) =>
                          void this._send({
                            type: "schedule_studio/clear_skip",
                            schedule_id: sched.id,
                          }),
                        onToggleDeletedDrawer: () => {
                          this._deletedOpen = !this._deletedOpen;
                        },
                        onToggleLogDrawer: () => {
                          this._logOpen = !this._logOpen;
                        },
                        onRestoreDeleted: (id) =>
                          void this._send({
                            type: "schedule_studio/restore_schedule",
                            schedule_id: id,
                          }),
                        onPurgeDeleted: (id) => {
                          const found = id
                            ? st.deleted_schedules.find((d) => d.id === id)
                            : undefined;
                          this._purgeModal = {
                            id,
                            name: found?.name,
                            count: st.deleted_schedules.length,
                          };
                        },
                      },
                    )}
        </div>
      </ha-card>
      ${this._renderModals()}
    `;
  }
}

@customElement("schedule-studio-panel")
export class ScheduleStudioPanel extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ type: Boolean }) public narrow = false;

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 56px;
      padding: 0 16px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
      font-size: 20px;
      font-weight: 500;
    }
    .content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 16px;
    }
    @media (max-width: 760px) {
      .content {
        padding: 8px;
      }
    }
  `;

  protected render() {
    return html`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <span>Schedule Studio</span>
      </div>
      <div class="content">
        <schedule-studio-card .hass=${this.hass}></schedule-studio-card>
      </div>
    `;
  }
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "schedule-studio-card")) {
  window.customCards.push({
    type: "schedule-studio-card",
    name: "Schedule Studio",
    description:
      "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
    preview: false,
  });
}
