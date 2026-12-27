import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./card-editor.ts";
import { renderEditorView } from "./editor-view.ts";
import {
  addMinutesHhmm,
  buildTimelineEditSchedule,
  buildTimelineMoveOnceRequest,
  computeTimelineDrag,
  createEmptyDraft,
  defaultAwayMode,
  describeAwayModeSummary,
  describeSkipAction,
  formatShortDate,
  getBarDragCapabilities,
  isDraftDirty,
  isSettingsDirty,
  parseHhmm,
  serializeScheduleForUpsert,
  validateDraft,
  weekdayFromIso,
  type TimelineBar,
  type TimelineDragKind,
  type TimelineDragMode,
  type TimelineDragPreview,
} from "./helpers.ts";
import { renderSchedulesView } from "./schedules-view.ts";
import { renderSettingsView } from "./settings-view.ts";
import { studioStyles } from "./styles.ts";
import { timelineStyles } from "./timeline-styles.ts";
import {
  renderTimelineView,
  type TimelineActiveDrag,
  type TimelineLayout,
} from "./timeline-view.ts";
import type {
  HomeAssistant,
  ScheduleItem,
  ScheduleStudioCardConfig,
  StudioSettings,
  StudioState,
  StudioTab,
  SunDayTimes,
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
  @property({ type: Boolean, reflect: true, attribute: "panel-mode" }) public panelMode = false;

  @state() private _studio: StudioState | null = null;
  @state() private _tab: StudioTab = "schedules";
  @state() private _selectedDay: WeekdayKey = "mon";
  @state() private _timelineLayout: TimelineLayout = ScheduleStudioCard._loadTimelineLayout();
  @state() private _timelineDragMode: TimelineDragMode = "edit";
  @state() private _timelineActiveDrag: TimelineActiveDrag | null = null;
  @state() private _draft: ScheduleItem | null = null;
  @state() private _editingSavedId: string | null = null;
  @state() private _deviceSearch = "";
  @state() private _settingsDraft: StudioSettings | null = null;
  @state() private _deletedOpen = false;
  @state() private _conflictsOpen = false;
  @state() private _awayConfigOpen = false;
  @state() private _kelvinRangeOpen = false;
  @state() private _hiddenDevicesOpen = false;
  @state() private _advancedOpen = false;
  @state() private _busy = false;
  @state() private _editorValidation = false;
  @state() private _toast: {
    kind: "error" | "info";
    text: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null = null;
  @state() private _skipModal: {
    schedule: ScheduleItem;
    mode: "skip" | "override";
    startTime: string;
    offTime: string;
    isMidCycle: boolean;
    error: string;
  } | null = null;
  @state() private _previewModal: { scheduleId: string; leg: "start" | "off" } | null = null;
  @state() private _importModal: Record<string, unknown> | null = null;
  @state() private _purgeModal: { id?: string; name?: string; count: number } | null = null;
  @state() private _discardModal: {
    title: string;
    message: string;
    onConfirm: () => void;
  } | null = null;

  private _unsub: (() => void) | null = null;
  private _subscribedConn: unknown = null;
  private _subscribing = false;
  private _hasInitialTab = false;
  private _lastDefaultTab: StudioTab | undefined;
  private _toastTimer: number | null = null;
  private _wasModalOpen = false;
  private _timelineDragSession: {
    bar: TimelineBar;
    kind: TimelineDragKind;
    daySun: SunDayTimes;
    mode: TimelineDragMode;
    isMidCycleOffOnly: boolean;
    pointerId: number;
    pointerType: string;
    startX: number;
    startY: number;
    trackWidth: number;
    barEl: HTMLElement | null;
    engaged: boolean;
    preview: TimelineDragPreview;
  } | null = null;

  private static _loadTimelineLayout(): TimelineLayout {
    try {
      const saved = window.localStorage.getItem("schedule_studio.timeline_layout");
      return saved === "compact" ? "compact" : "cards";
    } catch {
      return "cards";
    }
  }

  private _setTimelineLayout(layout: TimelineLayout): void {
    this._timelineLayout = layout;
    try {
      window.localStorage.setItem("schedule_studio.timeline_layout", layout);
    } catch {
      // Ignore storage quota / private mode restrictions
    }
  }

  private _handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key !== "Escape") return;
    if (this._timelineDragSession) {
      this._cancelTimelineDrag();
      return;
    }
    if (
      this._skipModal ||
      this._previewModal ||
      this._importModal ||
      this._purgeModal ||
      this._discardModal
    ) {
      this._skipModal = null;
      this._previewModal = null;
      this._importModal = null;
      this._purgeModal = null;
      this._discardModal = null;
    }
  };

  static styles = [studioStyles, timelineStyles];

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
    this._cancelTimelineDrag();
    this._clearToastTimer();
    this._teardownSub();
  }

  protected updated(): void {
    if (this.hass?.connection && this._subscribedConn !== this.hass.connection && !this._subscribing) {
      void this._ensureSubscribed();
    }
    const modalOpen = Boolean(
      this._skipModal ||
        this._previewModal ||
        this._importModal ||
        this._purgeModal ||
        this._discardModal,
    );
    if (modalOpen && !this._wasModalOpen) {
      this.renderRoot.querySelector<HTMLElement>(".ss-modal")?.focus();
    }
    this._wasModalOpen = modalOpen;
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
          const prevStudio = this._studio;
          const isFirst = prevStudio === null;
          const settingsWereClean =
            !this._settingsDraft ||
            !prevStudio ||
            !isSettingsDirty(this._settingsDraft, prevStudio.settings);
          this._studio = payload;
          if (isFirst) {
            this._selectedDay = weekdayFromIso(payload.sun_times.date);
          }
          if (settingsWereClean) {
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

  private _clearToastTimer(): void {
    if (this._toastTimer !== null) {
      window.clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
  }

  private _showToast(
    kind: "error" | "info",
    text: string,
    action?: { label: string; onClick: () => void },
  ): void {
    this._clearToastTimer();
    this._toast = {
      kind,
      text,
      actionLabel: action?.label,
      onAction: action?.onClick,
    };
    if (kind === "info") {
      this._toastTimer = window.setTimeout(() => {
        this._toast = null;
        this._toastTimer = null;
      }, action ? 6500 : 4200);
    }
  }

  private async _withBusy<T>(fn: () => Promise<T>): Promise<T | undefined> {
    if (this._busy) return undefined;
    this._busy = true;
    try {
      return await fn();
    } finally {
      this._busy = false;
    }
  }

  private _scrollToTop(): void {
    if (this.panelMode) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      this.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  private _hasUnsavedChanges(): { title: string; message: string } | null {
    const st = this._studio;
    if (!st) return null;
    if (this._tab === "editor" && this._draft) {
      const saved = this._editingSavedId
        ? (st.schedules.find((s) => s.id === this._editingSavedId) ?? null)
        : null;
      const baseline = saved ?? createEmptyDraft(st.settings, st.sun_times.date);
      if (isDraftDirty(this._draft, baseline)) {
        return {
          title: "Discard Unsaved Schedule?",
          message: "You have unsaved changes in the Editor. Leave without saving?",
        };
      }
    }
    if (
      this._tab === "settings" &&
      this._settingsDraft &&
      isSettingsDirty(this._settingsDraft, st.settings)
    ) {
      return {
        title: "Discard Unsaved Settings?",
        message: "You have unsaved changes in Settings. Leave without saving?",
      };
    }
    return null;
  }

  private _runAfterDirtyCheck(proceed: () => void): void {
    const unsaved = this._hasUnsavedChanges();
    if (unsaved) {
      this._discardModal = {
        ...unsaved,
        onConfirm: () => {
          this._discardModal = null;
          this._draft = null;
          this._editingSavedId = null;
          this._editorValidation = false;
          if (this._studio) {
            this._settingsDraft = structuredClone(this._studio.settings);
          }
          proceed();
        },
      };
      return;
    }
    proceed();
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
    const st = this._studio;
    this._runAfterDirtyCheck(() => {
      this._draft = createEmptyDraft(st.settings, st.sun_times.date);
      this._editingSavedId = null;
      this._deviceSearch = "";
      this._editorValidation = false;
      this._tab = "editor";
      this._scrollToTop();
    });
  }

  private _openEditSchedule(sched: ScheduleItem): void {
    this._runAfterDirtyCheck(() => {
      this._draft = structuredClone(sched);
      this._editingSavedId = sched.id;
      this._deviceSearch = "";
      this._editorValidation = false;
      this._tab = "editor";
      this._scrollToTop();
    });
  }

  private async _saveDraft(): Promise<void> {
    const draft =
      this._draft ??
      (this._studio ? createEmptyDraft(this._studio.settings, this._studio.sun_times.date) : null);
    if (!draft) return;

    const issues = validateDraft(draft);
    if (issues.length > 0) {
      this._editorValidation = true;
      const firstField = issues[0].field;
      const selector =
        firstField === "name"
          ? "#ss-name"
          : firstField === "days"
            ? "#ss-days-field"
            : "#ss-devices-card";
      requestAnimationFrame(() => {
        const el = this.renderRoot.querySelector<HTMLElement>(selector);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
        if (firstField === "name") el?.focus();
      });
      return;
    }

    await this._withBusy(async () => {
      const payload = serializeScheduleForUpsert(draft);
      const res = await this._send<{ schedule: ScheduleItem }>({
        type: "schedule_studio/upsert_schedule",
        schedule: payload,
      });
      if (res) {
        this._draft = null;
        this._editingSavedId = null;
        this._editorValidation = false;
        this._tab = "schedules";
        this._scrollToTop();
        this._showToast("info", `Saved "${res.schedule.name}".`);
      }
    });
  }

  private async _executePreview(scheduleId: string, leg: "start" | "off"): Promise<void> {
    await this._withBusy(async () => {
      const res = await this._send({
        type: "schedule_studio/run_schedule",
        schedule_id: scheduleId,
        leg,
        force_preview: true,
      });
      if (res) {
        this._showToast("info", `Preview triggered (${leg} leg).`);
      }
    });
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

  private _startTimelineDrag(
    e: PointerEvent,
    bar: TimelineBar,
    kind: TimelineDragKind,
    daySun: SunDayTimes,
  ): void {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = this._studio;
    if (!st || this._busy) return;
    const mode: TimelineDragMode = st.permissions.can_edit ? this._timelineDragMode : "move_once";
    const caps = getBarDragCapabilities(bar, mode, st.permissions.can_edit, st.sun_times.date);
    if (
      (kind === "start" && !caps.canStart) ||
      (kind === "end" && !caps.canEnd) ||
      (kind === "move" && !caps.canMove)
    ) {
      return;
    }

    const targetEl = e.currentTarget as HTMLElement | null;
    const trackEl = targetEl?.closest<HTMLElement>("[data-tl-track]") ?? null;
    const barEl = targetEl?.closest<HTMLElement>(".tl-bar") ?? targetEl;
    if (!trackEl) return;
    const trackWidth = Math.max(100, trackEl.getBoundingClientRect().width);

    // Prevent text selection on mouse and immediately lock handles on touch;
    // leave touch bar-body drags unlocked until horizontal swipe intent is clear.
    if (e.pointerType !== "touch" || kind !== "move") {
      e.preventDefault();
    }

    this._cancelTimelineDrag();
    const initialPreview = computeTimelineDrag(bar, kind, 0, mode, daySun);
    const engageImmediately = kind !== "move";
    this._timelineDragSession = {
      bar,
      kind,
      daySun,
      mode,
      isMidCycleOffOnly: caps.isMidCycleOffOnly,
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      trackWidth,
      barEl,
      engaged: engageImmediately,
      preview: initialPreview,
    };
    if (engageImmediately) {
      this._timelineActiveDrag = { barKey: bar.key, kind, preview: initialPreview };
    }
    window.addEventListener("pointermove", this._onTimelinePointerMove);
    window.addEventListener("pointerup", this._onTimelinePointerUp);
    window.addEventListener("pointercancel", this._onTimelinePointerCancel);
  }

  private _onTimelinePointerMove = (e: PointerEvent): void => {
    const sess = this._timelineDragSession;
    if (!sess || e.pointerId !== sess.pointerId) return;
    const dx = e.clientX - sess.startX;
    const dy = e.clientY - sess.startY;

    if (!sess.engaged) {
      if (sess.pointerType === "touch") {
        // Yield to native vertical scrolling if user swipes vertically
        if (Math.abs(dy) >= 6 && Math.abs(dy) > Math.abs(dx)) {
          this._cancelTimelineDrag();
          return;
        }
        if (Math.abs(dx) < 6) return;
      } else if (Math.abs(dx) < 3) {
        return;
      }
      sess.engaged = true;
    }

    const deltaMin = (dx / sess.trackWidth) * 1440;
    const preview = computeTimelineDrag(sess.bar, sess.kind, deltaMin, sess.mode, sess.daySun);
    sess.preview = preview;
    this._timelineActiveDrag = { barKey: sess.bar.key, kind: sess.kind, preview };
  };

  private _onTimelinePointerUp = (e: PointerEvent): void => {
    const sess = this._timelineDragSession;
    if (!sess || e.pointerId !== sess.pointerId) return;
    this._detachTimelineListeners();
    this._timelineDragSession = null;
    this._timelineActiveDrag = null;

    if (!sess.engaged) {
      // Plain click/tap on the bar body without dragging opens the Editor if permitted
      if (sess.kind === "move" && this._studio?.permissions.can_edit) {
        this._openEditSchedule(sess.bar.schedule);
      }
      return;
    }

    if (sess.barEl) {
      sess.barEl.dataset.justDragged = "1";
    }
    if (sess.preview.changed) {
      void this._commitTimelineDrag(sess);
    }
  };

  private _onTimelinePointerCancel = (e: PointerEvent): void => {
    const sess = this._timelineDragSession;
    if (!sess || e.pointerId !== sess.pointerId) return;
    this._cancelTimelineDrag();
  };

  private _detachTimelineListeners(): void {
    window.removeEventListener("pointermove", this._onTimelinePointerMove);
    window.removeEventListener("pointerup", this._onTimelinePointerUp);
    window.removeEventListener("pointercancel", this._onTimelinePointerCancel);
  }

  private _cancelTimelineDrag(): void {
    this._detachTimelineListeners();
    this._timelineDragSession = null;
    this._timelineActiveDrag = null;
  }

  private async _commitTimelineDrag(sess: {
    bar: TimelineBar;
    daySun: SunDayTimes;
    mode: TimelineDragMode;
    isMidCycleOffOnly: boolean;
    preview: TimelineDragPreview;
  }): Promise<void> {
    const { bar, daySun, mode, isMidCycleOffOnly, preview } = sess;
    await this._withBusy(async () => {
      if (mode === "edit") {
        const prevSched = structuredClone(bar.schedule);
        const nextSched = buildTimelineEditSchedule(bar, preview, daySun);
        const res = await this._send<{ schedule: ScheduleItem }>({
          type: "schedule_studio/upsert_schedule",
          schedule: serializeScheduleForUpsert(nextSched),
        });
        if (res) {
          this._showToast("info", `Updated "${res.schedule.name}" (${preview.timeRangeLabel}).`, {
            label: "Undo",
            onClick: () => {
              void this._withBusy(async () => {
                const reverted = await this._send<{ schedule: ScheduleItem }>({
                  type: "schedule_studio/upsert_schedule",
                  schedule: serializeScheduleForUpsert(prevSched),
                });
                if (reverted) {
                  this._showToast("info", `Reverted "${reverted.schedule.name}".`);
                }
              });
            },
          });
        }
        return;
      }

      // Move once mode
      const prevOverride = bar.schedule.next_override
        ? structuredClone(bar.schedule.next_override)
        : null;
      const req = buildTimelineMoveOnceRequest(bar, preview, isMidCycleOffOnly);
      const res = await this._send<{ schedule: ScheduleItem }>({
        type: "schedule_studio/override_next",
        ...req,
      });
      if (res) {
        const dateNote = formatShortDate(req.for_date);
        this._showToast(
          "info",
          `Moved "${res.schedule.name}" (${preview.timeRangeLabel})${dateNote ? ` for ${dateNote}` : ""}.`,
          {
            label: "Undo",
            onClick: () => {
              void this._withBusy(async () => {
                if (prevOverride) {
                  const restored = await this._send({
                    type: "schedule_studio/override_next",
                    schedule_id: bar.schedule.id,
                    for_date: prevOverride.for_date,
                    ...(prevOverride.mode === "off_only"
                      ? { off_time: prevOverride.off_time }
                      : {
                          start_time: prevOverride.start_time,
                          ...(prevOverride.off_time ? { off_time: prevOverride.off_time } : {}),
                        }),
                  });
                  if (restored) {
                    this._showToast("info", `Restored previous move for "${bar.schedule.name}".`);
                  }
                } else {
                  const cleared = await this._send({
                    type: "schedule_studio/clear_override",
                    schedule_id: bar.schedule.id,
                  });
                  if (cleared) {
                    this._showToast("info", `Reverted one-time move for "${bar.schedule.name}".`);
                  }
                }
              });
            },
          },
        );
      }
    });
  }

  private _openAwaySettings(): void {
    const st = this._studio;
    if (!st || this.config.hide_settings) return;
    const go = () => {
      if (this._tab !== "settings") {
        this._draft = null;
        this._editingSavedId = null;
        this._editorValidation = false;
        this._settingsDraft = structuredClone(st.settings);
        this._tab = "settings";
      }
      requestAnimationFrame(() => {
        const el = this.renderRoot.querySelector<HTMLElement>("#ss-away-mode-card");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    if (this._tab === "settings") {
      go();
    } else {
      this._runAfterDirtyCheck(go);
    }
  }

  private async _toggleAwayMode(enabled: boolean): Promise<void> {
    await this._withBusy(async () => {
      const st = this._studio;
      const draftAway = this._settingsDraft?.away_mode;
      const savedAway = st?.settings.away_mode;
      const hasDraftAwayEdits =
        Boolean(st?.permissions.can_admin_actions) &&
        Boolean(draftAway) &&
        JSON.stringify(draftAway) !== JSON.stringify(savedAway ?? null);

      const res = hasDraftAwayEdits
        ? await this._send<{ settings: StudioSettings }>({
            type: "schedule_studio/update_settings",
            settings: { away_mode: { ...draftAway, enabled } },
          })
        : await this._send<{ settings: StudioSettings }>({
            type: "schedule_studio/set_away_mode",
            enabled,
          });
      if (res) {
        if (this._settingsDraft && res.settings.away_mode) {
          this._settingsDraft = {
            ...this._settingsDraft,
            away_mode: structuredClone(res.settings.away_mode),
          };
        }
        if (!enabled) {
          this._awayConfigOpen = false;
        }
        this._showToast("info", enabled ? "Away Mode turned on." : "Away Mode turned off.");
      }
    });
  }

  private _renderHeaderBanners(st: StudioState) {
    const away = st.settings.away_mode;
    const canOpenAwaySettings = !this.config.hide_settings;
    const activeSimCount = st.away_sim_active_entities?.length ?? 0;

    return html`
      <div class="ss-banners">
        ${away?.enabled
          ? html`
              <div
                class="ss-banner indigo ${canOpenAwaySettings ? "clickable" : ""}"
                role=${canOpenAwaySettings ? "button" : nothing}
                tabindex=${canOpenAwaySettings ? "0" : nothing}
                @click=${() => {
                  if (canOpenAwaySettings) this._openAwaySettings();
                }}
                @keydown=${(e: KeyboardEvent) => {
                  if (canOpenAwaySettings && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    this._openAwaySettings();
                  }
                }}
              >
                <div class="ss-banner-main">
                  <ha-icon icon="mdi:shield-home-outline"></ha-icon>
                  <div>
                    <strong>Away Mode is active</strong>
                    <div>${describeAwayModeSummary(away, activeSimCount, st.sun_times.sunset)}</div>
                  </div>
                </div>
                <button
                  type="button"
                  class="ss-btn sm"
                  ?disabled=${this._busy}
                  @click=${(e: Event) => {
                    e.stopPropagation();
                    void this._toggleAwayMode(false);
                  }}
                >
                  Turn Off
                </button>
              </div>
            `
          : nothing}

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
      </div>
    `;
  }

  private _renderToast() {
    if (!this._toast) return nothing;
    const toast = this._toast;
    return html`
      <div class="ss-toast-wrap" role=${toast.kind === "error" ? "alert" : "status"} aria-live="polite">
        <div class="ss-toast ${toast.kind === "error" ? "error" : ""}">
          <ha-icon
            icon=${toast.kind === "error" ? "mdi:alert-circle-outline" : "mdi:check-circle-outline"}
          ></ha-icon>
          <span>${toast.text}</span>
          <div class="ss-toast-actions">
            ${toast.actionLabel && toast.onAction
              ? html`
                  <button
                    type="button"
                    class="ss-btn tonal sm"
                    @click=${() => {
                      const fn = toast.onAction;
                      this._clearToastTimer();
                      this._toast = null;
                      fn?.();
                    }}
                  >
                    ${toast.actionLabel}
                  </button>
                `
              : nothing}
            <button
              type="button"
              class="ss-btn ghost sm"
              aria-label="Dismiss notification"
              @click=${() => {
                this._clearToastTimer();
                this._toast = null;
              }}
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private _renderModals() {
    if (this._discardModal) {
      const { title, message, onConfirm } = this._discardModal;
      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._discardModal = null)}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(e: Event) => e.stopPropagation()}
          >
            <h3 id="ss-modal-title">${title}</h3>
            <p>${message}</p>
            <div class="ss-modal-actions">
              <button type="button" class="ss-btn" @click=${() => (this._discardModal = null)}>
                Keep Editing
              </button>
              <button type="button" class="ss-btn danger" @click=${onConfirm}>
                Discard Changes
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (this._skipModal) {
      const m = this._skipModal;
      const target = m.schedule;
      const paired = Boolean(target.has_off_time && target.action === "on");
      const normalStart = target.resolved_start_time ?? target.time;
      const normalOff = target.resolved_off_time ?? target.off_time;
      const normalSummary =
        paired && normalOff ? `${normalStart} → ${normalOff}` : normalStart;

      const nudge = (deltaMin: number) => {
        if (!this._skipModal) return;
        if (this._skipModal.isMidCycle) {
          this._skipModal = {
            ...this._skipModal,
            offTime: addMinutesHhmm(this._skipModal.offTime || normalOff || "22:30", deltaMin),
            error: "",
          };
        } else {
          const nextStart = addMinutesHhmm(this._skipModal.startTime || normalStart, deltaMin);
          const nextOff =
            paired && this._skipModal.offTime
              ? addMinutesHhmm(this._skipModal.offTime, deltaMin)
              : this._skipModal.offTime;
          this._skipModal = {
            ...this._skipModal,
            startTime: nextStart,
            offTime: nextOff,
            error: "",
          };
        }
      };

      const onStartChange = (nextStart: string) => {
        if (!this._skipModal || !nextStart) return;
        let nextOff = this._skipModal.offTime;
        if (paired && nextOff) {
          const oldS = parseHhmm(this._skipModal.startTime);
          const newS = parseHhmm(nextStart);
          if (oldS !== null && newS !== null) {
            nextOff = addMinutesHhmm(nextOff, newS - oldS);
          }
        }
        this._skipModal = {
          ...this._skipModal,
          startTime: nextStart,
          offTime: nextOff,
          error: "",
        };
      };

      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._skipModal = null)}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(e: Event) => e.stopPropagation()}
          >
            <h3 id="ss-modal-title">Next Run — ${target.name}</h3>

            <div class="ss-seg equal">
              <button
                type="button"
                class="ss-seg-btn ${m.mode === "skip" ? "active amber" : ""}"
                @click=${() => {
                  this._skipModal = { ...m, mode: "skip", error: "" };
                }}
              >
                <ha-icon icon="mdi:skip-next-circle-outline"></ha-icon>
                <span>Skip Next</span>
              </button>
              <button
                type="button"
                class="ss-seg-btn ${m.mode === "override" ? "active" : ""}"
                @click=${() => {
                  this._skipModal = { ...m, mode: "override", error: "" };
                }}
              >
                <ha-icon icon="mdi:clock-edit-outline"></ha-icon>
                <span>Move Once</span>
              </button>
            </div>

            ${m.mode === "skip"
              ? html`
                  <p>${describeSkipAction(target)}</p>
                  <div class="ss-modal-actions">
                    <button type="button" class="ss-btn" @click=${() => (this._skipModal = null)}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      class="ss-btn amber"
                      ?disabled=${this._busy}
                      @click=${async () => {
                        this._skipModal = null;
                        await this._withBusy(async () => {
                          const res = await this._send({
                            type: "schedule_studio/skip_next",
                            schedule_id: target.id,
                          });
                          if (res) {
                            this._showToast("info", `Skipped next run of "${target.name}".`, {
                              label: "Undo",
                              onClick: () =>
                                void this._send({
                                  type: "schedule_studio/clear_skip",
                                  schedule_id: target.id,
                                }),
                            });
                          }
                        });
                      }}
                    >
                      Confirm Skip
                    </button>
                  </div>
                `
              : html`
                  <div class="ss-nudge-row">
                    ${(
                      [
                        [15, "+15m"],
                        [30, "+30m"],
                        [60, "+1h"],
                        [120, "+2h"],
                      ] as const
                    ).map(
                      ([mins, lbl]) => html`
                        <button
                          type="button"
                          class="ss-btn sm"
                          @click=${() => nudge(mins)}
                        >
                          ${lbl}
                        </button>
                      `,
                    )}
                  </div>

                  ${m.isMidCycle
                    ? html`
                        <div class="ed-field">
                          <label for="ss-ov-off">One-Time Auto-Off Time</label>
                          <input
                            id="ss-ov-off"
                            class="ed-input"
                            type="time"
                            .value=${m.offTime}
                            @change=${(e: Event) => {
                              const val = (e.target as HTMLInputElement).value;
                              if (val && this._skipModal) {
                                this._skipModal = { ...this._skipModal, offTime: val, error: "" };
                              }
                            }}
                          />
                        </div>
                      `
                    : html`
                        <div class="${paired ? "ed-two-col" : ""}">
                          <div class="ed-field">
                            <label for="ss-ov-start">One-Time Start</label>
                            <input
                              id="ss-ov-start"
                              class="ed-input"
                              type="time"
                              .value=${m.startTime}
                              @change=${(e: Event) =>
                                onStartChange((e.target as HTMLInputElement).value)}
                            />
                          </div>
                          ${paired
                            ? html`
                                <div class="ed-field">
                                  <label for="ss-ov-off">One-Time Auto-Off</label>
                                  <input
                                    id="ss-ov-off"
                                    class="ed-input"
                                    type="time"
                                    .value=${m.offTime}
                                    @change=${(e: Event) => {
                                      const val = (e.target as HTMLInputElement).value;
                                      if (val && this._skipModal) {
                                        this._skipModal = {
                                          ...this._skipModal,
                                          offTime: val,
                                          error: "",
                                        };
                                      }
                                    }}
                                  />
                                </div>
                              `
                            : nothing}
                        </div>
                      `}

                  <div class="ss-modal-preview">
                    ${m.isMidCycle
                      ? html`
                          Auto-Off moves once to <strong>${m.offTime}</strong>, then returns to
                          normal (<strong>${normalOff}</strong>).
                        `
                      : html`
                          Runs once at
                          <strong>${paired ? `${m.startTime} → ${m.offTime}` : m.startTime}</strong>,
                          then returns to normal (<strong>${normalSummary}</strong>).
                        `}
                  </div>

                  ${m.error
                    ? html`
                        <div class="ed-validation-msg" role="alert">
                          <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
                          <span>${m.error}</span>
                        </div>
                      `
                    : nothing}

                  <div class="ss-modal-actions">
                    <button type="button" class="ss-btn" @click=${() => (this._skipModal = null)}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      class="ss-btn primary"
                      ?disabled=${this._busy}
                      @click=${async () => {
                        if (!this.hass?.connection || this._busy) return;
                        this._busy = true;
                        try {
                          const payload: Record<string, unknown> = {
                            type: "schedule_studio/override_next",
                            schedule_id: target.id,
                          };
                          if (m.isMidCycle) {
                            payload.off_time = m.offTime;
                          } else {
                            payload.start_time = m.startTime;
                            if (paired) payload.off_time = m.offTime;
                          }
                          await this.hass.connection.sendMessagePromise(payload);
                          this._skipModal = null;
                          this._showToast("info", `Moved "${target.name}" once.`, {
                            label: "Undo",
                            onClick: () =>
                              void this._send({
                                type: "schedule_studio/clear_override",
                                schedule_id: target.id,
                              }),
                          });
                        } catch (err) {
                          if (this._skipModal) {
                            this._skipModal = {
                              ...this._skipModal,
                              error: this._errText(err),
                            };
                          }
                        } finally {
                          this._busy = false;
                        }
                      }}
                    >
                      ${this._busy ? "Applying…" : "Apply Once"}
                    </button>
                  </div>
                `}
          </div>
        </div>
      `;
    }

    if (this._previewModal) {
      const { scheduleId, leg } = this._previewModal;
      return html`
        <div class="ss-modal-backdrop" @click=${() => (this._previewModal = null)}>
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(e: Event) => e.stopPropagation()}
          >
            <h3 id="ss-modal-title">Preview While Shadow Mode Is Active?</h3>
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
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(e: Event) => e.stopPropagation()}
          >
            <h3 id="ss-modal-title">Import Schedule Studio Backup?</h3>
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
                  await this._withBusy(async () => {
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
                  });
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
          <div
            class="ss-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ss-modal-title"
            tabindex="-1"
            @click=${(e: Event) => e.stopPropagation()}
          >
            <h3 id="ss-modal-title">
              ${id ? "Permanently Purge Schedule?" : "Permanently Purge All Deleted?"}
            </h3>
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
                  await this._withBusy(async () => {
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
                  });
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
        ${this.panelMode
          ? nothing
          : html`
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
            `}

        <div class="ss-tabs-wrap">
          <div
            class="ss-tabs"
            role="tablist"
            @keydown=${(e: KeyboardEvent) => {
              const curIdx = tabs.findIndex((t) => t.id === this._tab);
              let nextIdx = -1;
              if (e.key === "ArrowRight") nextIdx = (curIdx + 1) % tabs.length;
              else if (e.key === "ArrowLeft") nextIdx = (curIdx - 1 + tabs.length) % tabs.length;
              else if (e.key === "Home") nextIdx = 0;
              else if (e.key === "End") nextIdx = tabs.length - 1;
              if (nextIdx >= 0) {
                e.preventDefault();
                const target = tabs[nextIdx];
                if (target.id !== this._tab) {
                  this._runAfterDirtyCheck(() => {
                    if (target.id === "editor" && !this._draft && st) {
                      this._draft = createEmptyDraft(st.settings, st.sun_times.date);
                      this._editingSavedId = null;
                    }
                    if (target.id === "settings" && st) {
                      this._settingsDraft = structuredClone(st.settings);
                    }
                    this._editorValidation = false;
                    this._tab = target.id;
                    this._scrollToTop();
                    requestAnimationFrame(() => {
                      this.renderRoot.querySelector<HTMLElement>(".ss-tab.active")?.focus();
                    });
                  });
                }
              }
            }}
          >
            ${tabs.map(
              (t) => html`
                <button
                  type="button"
                  role="tab"
                  aria-selected=${this._tab === t.id}
                  tabindex=${this._tab === t.id ? "0" : "-1"}
                  class="ss-tab ${this._tab === t.id ? "active" : ""}"
                  @click=${() => {
                    if (t.id === this._tab) return;
                    this._runAfterDirtyCheck(() => {
                      if (t.id === "editor" && st) {
                        this._draft = createEmptyDraft(st.settings, st.sun_times.date);
                        this._editingSavedId = null;
                        this._deviceSearch = "";
                      } else {
                        this._draft = null;
                        this._editingSavedId = null;
                      }
                      if (t.id === "settings" && st) {
                        this._settingsDraft = structuredClone(st.settings);
                      }
                      this._editorValidation = false;
                      this._tab = t.id;
                      this._scrollToTop();
                    });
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
                  {
                    selectedDay: this._selectedDay,
                    layout: this._timelineLayout,
                    dragMode: this._timelineDragMode,
                    activeDrag: this._timelineActiveDrag,
                    busy: this._busy,
                  },
                  {
                    onSelectDay: (day) => {
                      this._selectedDay = day;
                    },
                    onSelectLayout: (layout) => this._setTimelineLayout(layout),
                    onSelectDragMode: (mode) => {
                      this._timelineDragMode = mode;
                    },
                    onEditSchedule: (sched) => this._openEditSchedule(sched),
                    onClearOverride: (sched) =>
                      void this._withBusy(async () => {
                        const res = await this._send({
                          type: "schedule_studio/clear_override",
                          schedule_id: sched.id,
                        });
                        if (res) {
                          this._showToast("info", `Reverted one-time move for "${sched.name}".`);
                        }
                      }),
                    onBarPointerDown: (e, bar, kind, daySun) =>
                      this._startTimelineDrag(e, bar, kind, daySun),
                  },
                )
              : this._tab === "editor" && activeDraft
                ? renderEditorView(
                    st,
                    activeDraft,
                    savedForDraft,
                    this._deviceSearch,
                    {
                      onPatchDraft: (patch) => {
                        this._draft = { ...activeDraft, ...patch };
                      },
                      onDeviceSearch: (q) => {
                        this._deviceSearch = q;
                      },
                      onSave: () => void this._saveDraft(),
                      onCancel: () => {
                        this._runAfterDirtyCheck(() => {
                          this._draft = null;
                          this._editingSavedId = null;
                          this._editorValidation = false;
                          this._tab = "schedules";
                          this._scrollToTop();
                        });
                      },
                      onDuplicate: (id) => {
                        void this._withBusy(async () => {
                          const res = await this._send<{ schedule: ScheduleItem }>({
                            type: "schedule_studio/duplicate_schedule",
                            schedule_id: id,
                          });
                          if (res) {
                            this._draft = structuredClone(res.schedule);
                            this._editingSavedId = res.schedule.id;
                            this._deviceSearch = "";
                            this._editorValidation = false;
                            this._tab = "editor";
                            this._scrollToTop();
                            this._showToast("info", `Duplicated "${res.schedule.name}".`);
                          }
                        });
                      },
                      onPreview: (id, leg) => {
                        if (st.options.shadow_mode) {
                          this._previewModal = { scheduleId: id, leg };
                        } else {
                          void this._executePreview(id, leg);
                        }
                      },
                      onDelete: (id) => {
                        const deletedName = activeDraft.name || "schedule";
                        void this._withBusy(async () => {
                          const res = await this._send({
                            type: "schedule_studio/soft_delete_schedule",
                            schedule_id: id,
                          });
                          if (res) {
                            this._draft = null;
                            this._editingSavedId = null;
                            this._editorValidation = false;
                            this._tab = "schedules";
                            this._scrollToTop();
                            this._showToast("info", `Deleted "${deletedName}".`, {
                              label: "Undo",
                              onClick: () => {
                                void this._send({
                                  type: "schedule_studio/restore_schedule",
                                  schedule_id: id,
                                }).then((restored) => {
                                  if (restored) {
                                    this._showToast("info", `Restored "${deletedName}".`);
                                  }
                                });
                              },
                            });
                          }
                        });
                      },
                    },
                    { busy: this._busy, showValidation: this._editorValidation },
                  )
                : this._tab === "settings" && !hideSettings
                  ? renderSettingsView(
                      st,
                      this._settingsDraft ?? structuredClone(st.settings),
                      {
                        onPatchSettings: (patch) => {
                          const cur = this._settingsDraft ?? structuredClone(st.settings);
                          this._settingsDraft = { ...cur, ...patch };
                        },
                        onPatchAwayMode: (patch) => {
                          const cur = this._settingsDraft ?? structuredClone(st.settings);
                          const curAway = cur.away_mode ?? defaultAwayMode();
                          this._settingsDraft = {
                            ...cur,
                            away_mode: { ...curAway, ...patch },
                          };
                        },
                        onToggleAwayMode: (enabled) => void this._toggleAwayMode(enabled),
                        onToggleAwayConfig: () => {
                          this._awayConfigOpen = !this._awayConfigOpen;
                        },
                        onToggleKelvinRange: () => {
                          this._kelvinRangeOpen = !this._kelvinRangeOpen;
                        },
                        onToggleHiddenDevices: () => {
                          this._hiddenDevicesOpen = !this._hiddenDevicesOpen;
                        },
                        onToggleAdvanced: () => {
                          this._advancedOpen = !this._advancedOpen;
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
                        onSaveSettings: () => {
                          void this._withBusy(async () => {
                            const draft = this._settingsDraft ?? structuredClone(st.settings);
                            const res = await this._send<{ settings: StudioSettings }>({
                              type: "schedule_studio/update_settings",
                              settings: draft,
                            });
                            if (res) {
                              this._settingsDraft = structuredClone(res.settings);
                              this._showToast("info", "Settings saved.");
                            }
                          });
                        },
                        onResetSettings: () => {
                          this._settingsDraft = structuredClone(st.settings);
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
                      {
                        busy: this._busy,
                        awayConfigOpen: this._awayConfigOpen,
                        kelvinRangeOpen: this._kelvinRangeOpen,
                        hiddenDevicesOpen: this._hiddenDevicesOpen,
                        advancedOpen: this._advancedOpen,
                      },
                    )
                  : renderSchedulesView(
                      st,
                      { deletedOpen: this._deletedOpen },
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
                          const isMidCycle =
                            sched.next_run_leg === "off" &&
                            Boolean(sched.has_off_time) &&
                            sched.action === "on";
                          this._skipModal = {
                            schedule: sched,
                            mode: "skip",
                            startTime: sched.resolved_start_time ?? sched.time,
                            offTime: sched.resolved_off_time ?? sched.off_time ?? "22:30",
                            isMidCycle,
                            error: "",
                          };
                        },
                        onClearSkip: (sched) =>
                          void this._send({
                            type: "schedule_studio/clear_skip",
                            schedule_id: sched.id,
                          }),
                        onClearOverride: (sched) =>
                          void this._send({
                            type: "schedule_studio/clear_override",
                            schedule_id: sched.id,
                          }).then((res) => {
                            if (res) {
                              this._showToast("info", `Reverted "${sched.name}" to normal.`);
                            }
                          }),
                        onToggleDeletedDrawer: () => {
                          this._deletedOpen = !this._deletedOpen;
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
      ${this._renderToast()}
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
        <schedule-studio-card .hass=${this.hass} .panelMode=${true}></schedule-studio-card>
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
