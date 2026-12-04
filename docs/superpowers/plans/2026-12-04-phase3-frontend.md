# Phase 3 Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the full TypeScript + Lit 3 Schedule Studio frontend (`<schedule-studio-card>`, `<schedule-studio-panel>`, `<schedule-studio-card-editor>`) backed live by Phase 2's 16 WebSocket commands, compiled to `custom_components/schedule_studio/frontend/schedule-studio-card.js` and verified in headless Chrome across desktop and `390px` mobile in Dark and Light HA themes.

**Architecture:** Single stateful Lit root (`<schedule-studio-card>`) owns the live `schedule_studio/subscribe` connection, editor draft, skip/preview confirmation modals, and toast errors; all 4 tabs (`schedules-view.ts`, `timeline-view.ts`, `editor-view.ts`, `settings-view.ts`) plus `device-picker.ts` are pure `TemplateResult` render modules sharing one ShadowRoot stylesheet (`styles.ts`) and pure TS math/formatting (`helpers.ts`).

**Tech Stack:** TypeScript 5.7 (strict), Lit 3.2, Vite 6.1, Node 26 built-in `node --test` (zero extra runtime or test dependencies).

**Spec:** [docs/superpowers/specs/2026-12-04-phase3-frontend-design.md](../specs/2026-12-04-phase3-frontend-design.md)

## Global Constraints

- Zero extra npm dependencies beyond `lit` (already installed in `frontend/package.json`).
- All colors/surfaces/borders use native Home Assistant theme CSS variables (`--card-background-color`, `--primary-background-color`, `--secondary-background-color`, `--primary-text-color`, `--secondary-text-color`, `--divider-color`, `--rgb-*`) — zero hardcoded light/dark background hexes, zero `card-mod`.
- Consistent active chips: `rgba(var(--rgb-<color>), 0.20)` fill + `rgba(var(--rgb-<color>), 0.58)` border + colored icon.
- `M T W T F S S` day pills MUST remain a single 7-column row down to `390px` viewport (never `5+2` wrap).
- Offline/`unavailable` physical lights MUST stay visible in Device Picker with explicit badges (`Included · Offline` / `Offline · Tap to add`).
- Role gating MUST honor backend `permissions` (`is_admin`, `can_edit`, `can_admin_actions`): hide Purge / Settings mutations / Clear Rescue / Export-Import for non-admins; disable Editor mutations when `!can_edit`.
- Any edit under `frontend/src/` MUST rebuild `custom_components/schedule_studio/frontend/schedule-studio-card.js` via `npm --prefix frontend run typecheck && npm --prefix frontend run build` before committing.
- Apply Ponytail rules across every file: smallest complete implementation, no speculative abstractions, no duplicated styles or logic.

## Review Focus

1. **Empty / missing `hass.connection` on initial mount:** Lovelace may mount `<schedule-studio-card>` before `hass` is set or swap `hass` references frequently — subscribing must happen once when `hass.connection` first appears and unsubscribe cleanly in `disconnectedCallback` without duplicate subscriptions (pinned in Task 5).
2. **Overnight paired schedules on the Timeline tab:** A schedule like `22:00 → 01:30` on `mon` must show its `22:00–24:00` head on `mon` AND its `00:00–01:30` tail on `tue` (and One-Off overnight tails must appear on `one_off_date + 1 day` even when `one_off_date` was yesterday!) (pinned in Task 1).
3. **One-Off schedule with stale `days` array on Timeline:** Backend stores `days` even when `is_one_off === true`; Timeline MUST ignore `days` for One-Offs and match strictly by `one_off_date` falling inside `today..today+6` (pinned in Task 1).
4. **Orphan / hidden entity IDs already saved on a schedule:** Editing a schedule whose `entities` includes an entity hidden via `hidden_entities` or removed from HA must still display that entity chip in the Device Picker so the user can see and remove it (pinned in Task 4).
5. **Unsaved Editor edits + Shadow Mode Preview safety:** Preview MUST stay disabled while the draft differs from the saved schedule (preventing silent auto-save before Cancel), and clicking Preview when `shadow_mode === true` MUST require explicit confirmation before firing `force_preview: true` (pinned in Task 4 & Task 5).

---

### Task 1: Shared Types & Pure Helpers with Node Unit Tests

**Files:**
- Modify: `frontend/package.json` (add `"test": "node --test src/helpers.test.ts"`)
- Create: `frontend/src/types.ts`
- Create: `frontend/src/helpers.ts`
- Create: `frontend/src/helpers.test.ts`

**Interfaces:**
- Consumes: Phase 2 `build_state_payload` schema from `custom_components/schedule_studio/__init__.py` and `models.py`.
- Produces:
  - `types.ts`: `WeekdayKey`, `ScheduleItem`, `DeletedScheduleItem`, `StudioSettings`, `ConflictItem`, `ActiveFadeItem`, `DeviceItem`, `AreaGroup`, `FloorGroup`, `DeviceDiscovery`, `SunTimesInfo`, `StudioOptions`, `StudioPermissions`, `StudioState`, `ScheduleStudioCardConfig`, `HomeAssistant`, `StudioTab`.
  - `helpers.ts`:
    - `WEEKDAYS: readonly { key: WeekdayKey; short: string; label: string }[]`
    - `parseHhmm(value: string | null | undefined): number | null`
    - `formatHhmm(minutes: number): string`
    - `kelvinToRgb(kelvin: number): string` (returns `"r, g, b"` string for CSS `rgba(...)`)
    - `bucketSchedules(schedules: readonly ScheduleItem[], buckets: StudioSettings["buckets"]): { key: string; label: string; icon: string; items: ScheduleItem[] }[]`
    - `upcomingWeekdayDates(todayIso: string): { key: WeekdayKey; short: string; iso: string; isToday: boolean; shortDate: string }[]`
    - `TimelineBar` interface + `buildTimelineBars(schedules: readonly ScheduleItem[], dayKey: WeekdayKey, todayIso: string, conflicts: readonly ConflictItem[]): TimelineBar[]`
    - `createEmptyDraft(settings: StudioSettings, todayIso: string): ScheduleItem`
    - `isDraftDirty(draft: ScheduleItem, saved: ScheduleItem | null): boolean`
    - `describeSkipAction(schedule: ScheduleItem): string`

- [ ] **Step 1: Add `"test"` script to `frontend/package.json` and create `frontend/src/types.ts`**
  Define all interfaces mirroring `build_state_payload` in `__init__.py:190-237` (exact field names: `resolved_start_time`, `resolved_off_time`, `clamp_warning`, `next_run`, `next_run_leg`, `skip_active`, `deleted_reason`, `active_fades`, `sun_times`, `options`, `permissions`, `devices`).

- [ ] **Step 2: Write failing unit tests in `frontend/src/helpers.test.ts`**
  Cover:
  - `kelvinToRgb(2000)` is warm (`r > b`) and `kelvinToRgb(6500)` is cool (`b >= 200`).
  - `bucketSchedules` places `06:30` in `Morning`, `13:00` in `Afternoon`, `18:00` in `Evening`, `22:30` and `01:00` in `Bedtime`, sorted ascending by `resolved_start_time`.
  - `buildTimelineBars` excludes disabled schedules.
  - `buildTimelineBars` splits overnight paired recurring schedule (`mon` `22:00 → 01:30`, `fade_type: "slow"`, `fade_duration: 15`) into head bar on `mon` (`leftPct` ≈ `91.67`, `widthPct` ≈ `8.33`) and tail bar on `tue` (`leftPct === 0`, `widthPct` ≈ `6.25`).
  - `buildTimelineBars` ignores `days` on One-Offs, renders a One-Off only on its exact `one_off_date` inside `today..today+6` (with `oneOffLabel`), omits One-Offs 10 days out, and includes yesterday's overnight One-Off tail on `today`.
  - `buildTimelineBars` flags `hasConflict: true` when a conflict matches `(schedule_id, dayKey)`.
  - `isDraftDirty` returns `false` for unchanged clone and `true` after editing `name` or `entities`.

- [ ] **Step 3: Run tests to verify they fail**
  Run: `npm --prefix frontend test`
  Expected: FAIL (`Cannot find module './helpers.ts'`).

- [ ] **Step 4: Implement `frontend/src/helpers.ts`**
  Pure TypeScript with explicit `.ts`-free or standard relative imports compatible with both Vite and Node 26 `node --test` (note: check `tsconfig.json` `moduleResolution: "bundler"` so `import type` works cleanly in both `tsc --noEmit` and `node --test`).

- [ ] **Step 5: Run tests and typecheck to verify pass**
  Run: `npm --prefix frontend test && npm --prefix frontend run typecheck`
  Expected: PASS (0 failures, exit 0).

- [ ] **Step 6: Commit Task 1**
  Commit `frontend/package.json`, `frontend/src/types.ts`, `frontend/src/helpers.ts`, `frontend/src/helpers.test.ts`.

---

### Task 2: Shared HA-Theme Stylesheet & Visual Lovelace Card Editor

**Files:**
- Create: `frontend/src/styles.ts`
- Create: `frontend/src/card-editor.ts`

**Interfaces:**
- Consumes: `ScheduleStudioCardConfig`, `HomeAssistant` from `types.ts`.
- Produces:
  - `styles.ts`: `studioStyles: CSSResult` (shared Lit `css` sheet covering header, pinned amber Shadow/Conflict + primary Active Fades banners, tab bar, bucketed schedule rows with `48px` Skip button, skip/preview confirmation modal, 24h timeline ruler/bars/markers, 2-column desktop / stacked `<= 760px` mobile editor, single-row 7-col `M T W T F S S` grid, active chip styling `rgba(var(--rgb-<color>), 0.20)` + `0.58` border, rainbow Kelvin slider gradient `2000K–6500K`, floor/area device picker + offline badges, compact mode `:host([compact])`).
  - `card-editor.ts`: `@customElement("schedule-studio-card-editor") export class ScheduleStudioCardEditor extends LitElement` implementing `setConfig(config)` and firing `config-changed` (`bubbles: true, composed: true`) for `title`, `default_tab` (`schedules | timeline | editor | settings`), `hide_settings` (boolean), and `compact` (boolean).

- [ ] **Step 1: Write `frontend/src/styles.ts`**
  Use strictly native HA CSS variables (`--card-background-color`, `--primary-background-color`, `--secondary-background-color`, `--primary-text-color`, `--secondary-text-color`, `--divider-color`, `--primary-color`, `--rgb-primary-color`, `--rgb-amber-color`, `--rgb-red-color`, `--rgb-green-color`, `--rgb-blue-color`). Include `:host([compact])` spacing tightening and `@media (max-width: 760px)` responsive rules ensuring zero horizontal overflow at `390px` and single-row `grid-template-columns: repeat(7, minmax(0, 1fr))` for day pills.

- [ ] **Step 2: Write `frontend/src/card-editor.ts`**
  Implement `<schedule-studio-card-editor>` with clean native form controls styled via HA theme variables (`title` text input, `default_tab` select, `hide_settings` & `compact` checkboxes), emitting `{ detail: { config } }` on `config-changed`.

- [ ] **Step 3: Verify typecheck**
  Run: `npm --prefix frontend run typecheck`
  Expected: exit 0.

- [ ] **Step 4: Commit Task 2**
  Commit `frontend/src/styles.ts`, `frontend/src/card-editor.ts`.

---

### Task 3: Schedules Tab & 24-Hour Visual Timeline Tab

**Files:**
- Create: `frontend/src/schedules-view.ts`
- Create: `frontend/src/timeline-view.ts`

**Interfaces:**
- Consumes: `StudioState`, `ScheduleItem`, `WeekdayKey` from `types.ts`; `bucketSchedules`, `kelvinToRgb`, `upcomingWeekdayDates`, `buildTimelineBars`, `parseHhmm` from `helpers.ts`.
- Produces:
  - `schedules-view.ts`: `SchedulesCallbacks` interface + `renderSchedulesView(state: StudioState, ui: { deletedOpen: boolean; logOpen: boolean }, cb: SchedulesCallbacks): TemplateResult`.
  - `timeline-view.ts`: `renderTimelineView(state: StudioState, selectedDay: WeekdayKey, onSelectDay: (day: WeekdayKey) => void, onEditSchedule: (schedule: ScheduleItem) => void): TemplateResult`.

- [ ] **Step 1: Write `frontend/src/schedules-view.ts`**
  Render:
  - Top bar with `+ New Schedule` button (only when `state.permissions.can_edit`).
  - Empty state card when `state.schedules.length === 0`.
  - Time-of-Day buckets (`Morning`, `Afternoon`, `Evening`, `Bedtime`) omitting empty buckets; each row has:
    - Left circular icon badge tinted via `kelvinToRgb(s.color_temp)` (click stops propagation and calls `cb.onToggleEnabled(s)`).
    - Center clickable body opening `cb.onEdit(s)`: schedule name, resolved start time (plus sun offset / `→ off` / One-Off date / clamp warning badge / active Skip pill), and entity count.
    - Right compact `48px` Skip button (only for enabled recurring schedules): calls `cb.onRequestSkip(s)` or `cb.onClearSkip(s)` if `s.skip_active`.
  - Collapsible **Deleted Automations** drawer (`deleted_schedules`): shows `deleted_reason`, `Restore` button (`can_edit`), per-item `Purge` & header `Purge All` buttons (strictly `can_admin_actions`).
  - Collapsible **Recent Run Log** drawer (`run_log`): timestamp, schedule name, leg/action, `Shadow` / `Skipped` pills.

- [ ] **Step 2: Write `frontend/src/timeline-view.ts`**
  Render:
  - Single-row 7-day selector (`Mon–Sun`, showing `Today` highlight and short date).
  - 24h ruler (`00`, `06`, `12`, `18`, `24`) + vertical dashed Sunrise & Sunset markers (from `state.sun_times`) + live "Now" marker when viewing today.
  - Swimlanes from `buildTimelineBars(...)`: paired span bars with fade gradient caps, single-leg pills, One-Off date chips, amber conflict borders; tapping any bar calls `onEditSchedule`.

- [ ] **Step 3: Verify typecheck**
  Run: `npm --prefix frontend run typecheck`
  Expected: exit 0.

- [ ] **Step 4: Commit Task 3**
  Commit `frontend/src/schedules-view.ts`, `frontend/src/timeline-view.ts`.

---

### Task 4: Floor/Area Device Picker & 3-Card Editor Tab

**Files:**
- Create: `frontend/src/device-picker.ts`
- Create: `frontend/src/editor-view.ts`

**Interfaces:**
- Consumes: `StudioState`, `ScheduleItem`, `DeviceItem`, `AreaGroup`, `FloorGroup` from `types.ts`; `WEEKDAYS`, `parseHhmm`, `isDraftDirty` from `helpers.ts`.
- Produces:
  - `device-picker.ts`: `renderDevicePicker(state: StudioState, selectedEntities: readonly string[], search: string, readonly: boolean, cb: { onSearch: (q: string) => void; onToggleEntity: (entityId: string) => void; onSetEntities: (next: string[]) => void }): TemplateResult`.
  - `editor-view.ts`: `EditorCallbacks` interface + `renderEditorView(state: StudioState, draft: ScheduleItem, saved: ScheduleItem | null, deviceSearch: string, cb: EditorCallbacks): TemplateResult`.

- [ ] **Step 1: Write `frontend/src/device-picker.ts`**
  Render search input + selected count badge, Floor → Area (when `grouping === "floor"`) or Area → Unassigned (when `grouping === "area"`) sections with group All/None toggles, capability hints (`CT`, `Dim`, `On/Off`, `Plug`), explicit offline badges (`Included · Offline` when selected & `!available`, `Offline · Tap to add` when unselected & `!available`), plus an "Other Selected Entities" section for any saved `entity_id` not in `devices.devices` (orphan/hidden entities) so users can inspect and remove them cleanly.

- [ ] **Step 2: Write `frontend/src/editor-view.ts`**
  Render 2-column desktop / stacked mobile layout:
  - Left column — 3 cards:
    1. **Basics:** Name input, `Turn On` / `Turn Off` chips, Enabled toggle, and (when editing an existing saved schedule & `can_edit`) `Duplicate`, `Preview` (`disabled` when `isDraftDirty(draft, saved)` with hint `"Save changes to preview"`), `Preview Off` (when paired Auto-Off enabled), and `Delete`.
    2. **Timing & Repeat:** `Recurring` / `One-Off` (+ date input) chips; Start trigger (`Fixed Time` / `Sunrise` / `Sunset` — sun chips hidden if `!state.settings.enable_sun_triggers && draft.trigger_type === "time"`), time input or `-180..+180` offset slider, `Not Before` / `Not After` clamps with inline amber warning if `earliest > latest`; single-row 7-col `M T W T F S S` day pills (when recurring); paired **Auto-Off** toggle (when `action === "on"`) with matching fixed/sun controls.
    3. **Lighting & Fade:** `Instant` / `Smooth Fade` (+ `1–30 min` slider), Brightness slider (`1–100%`), 4 Color Preset chips (`Cosy`, `Warm`, `Neutral`, `Daylight`) syncing with `settings.presets`, rainbow Kelvin slider (`2000K–6500K`), and `Include already-on lights` toggle (Brightness/Kelvin/Include-Already-On hidden when `action === "off"`).
  - Right column: `renderDevicePicker(...)`.
  - Footer bar: `Save Schedule` & `Cancel` buttons (read-only banner when `!state.permissions.can_edit`).

- [ ] **Step 3: Verify typecheck**
  Run: `npm --prefix frontend run typecheck`
  Expected: exit 0.

- [ ] **Step 4: Commit Task 4**
  Commit `frontend/src/device-picker.ts`, `frontend/src/editor-view.ts`.

---

### Task 5: Admin Settings Tab, Stateful Root Card/Panel & Bundle Build

**Files:**
- Create: `frontend/src/settings-view.ts`
- Modify: `frontend/src/index.ts`
- Rebuild: `custom_components/schedule_studio/frontend/schedule-studio-card.js`

**Interfaces:**
- Consumes: All modules from Tasks 1–4.
- Produces:
  - `settings-view.ts`: `SettingsCallbacks` interface + `renderSettingsView(state: StudioState, draft: StudioSettings, cb: SettingsCallbacks): TemplateResult`.
  - `index.ts`: `<schedule-studio-card>` (with `static getConfigElement()` returning `document.createElement("schedule-studio-card-editor")` and `static getStubConfig()`), `<schedule-studio-panel>`, `<schedule-studio-card-editor>` import, and `window.customCards` registration.

- [ ] **Step 1: Write `frontend/src/settings-view.ts`**
  Render Admin-only Settings sections (read-only notice when `!can_admin_actions`):
  - Time-of-Day Buckets (`morning`, `afternoon`, `evening`, `night`).
  - 4 rainbow Kelvin Preset sliders (`cosy`, `warm`, `neutral`, `daylight`, `2000K–6500K`).
  - Lighting & Fade defaults (`default_transition`, `fade_step_seconds`, `fade_override_tolerance_pct`, `fade_rescue_enabled`, `rescue_off_dwell_seconds`, `enable_sun_triggers`, `include_all_switches`) + **Save Settings** button.
  - **Hidden Devices** opt-out list (dropdown/picker to hide a discovered device + Unhide chip per `hidden_devices`).
  - **Fade-Out Brightness Rescue** active lamps list (`rescue_lamps`) with per-lamp Clear & **Clear All** button.
  - **Backup & Restore:** Admin **Export JSON** (triggers browser file download) & **Import JSON** (`<input type="file" accept=".json">` + confirmation).

- [ ] **Step 2: Implement `<schedule-studio-card>` and `<schedule-studio-panel>` in `frontend/src/index.ts`**
  - Manage single WS subscription (`schedule_studio/subscribe`) when `hass?.connection` becomes available; unsubscribe in `disconnectedCallback`; guard against duplicate subscriptions on `hass` property updates.
  - Render Studio header: title, pinned amber **Shadow Mode** banner (`options.shadow_mode`), auto-hiding amber **Conflict** banner (expandable conflict messages), auto-hiding **Active Fades** banner (with `Cancel` wired to `schedule_studio/cancel_fade` when `can_edit`), dismissible error/info toast, and 4-tab bar (`Schedules` | `Timeline` | `Editor` | `Settings` — omitting `Settings` when `config.hide_settings`).
  - Confirmation modals for:
    1. **Skip Next Run** (explains exact cycle vs Auto-Off skip via `describeSkipAction`).
    2. **Shadow Mode Preview** (confirms before firing `run_schedule` with `force_preview: true` when `options.shadow_mode` is `true`).
  - Wire all 16 WS commands cleanly with error toast handling.

- [ ] **Step 3: Typecheck, test helpers, and build committed bundle**
  Run: `npm --prefix frontend test && npm --prefix frontend run typecheck && npm --prefix frontend run build`
  Expected: All helper tests pass, `tsc --noEmit` exits 0, `custom_components/schedule_studio/frontend/schedule-studio-card.js` built cleanly.

- [ ] **Step 4: Commit Task 5**
  Commit `frontend/src/settings-view.ts`, `frontend/src/index.ts`, `custom_components/schedule_studio/frontend/schedule-studio-card.js`.

---

### Task 6: Live Docker HA & Headless Chrome QA (Desktop + 390px Mobile, Dark & Light)

**Files:**
- Verify against running `schedule-studio-dev-ha` (`http://localhost:8124`) using `chrome-devtools` MCP (`--headless`).
- Fix any CSS/layout/JS defects uncovered during live QA, rebuild bundle, and re-verify.

- [ ] **Step 1: Restart `schedule-studio-dev-ha` and enable the Sidebar Panel option (or add card to dashboard)**
  Verify `GET /schedule_studio_static/schedule-studio-card.js?v=0.1.0` returns HTTP 200 with the fresh Phase 3 bundle.

- [ ] **Step 2: End-to-end functional smoke test in headless Chrome (`1280x900`)**
  - Open `/schedule-studio`, confirm 0 console errors.
  - Create a recurring Sunset paired schedule with `demo` lights (verifying 3-card editor, rainbow Kelvin slider, single-row `M T W T F S S`, Device Picker).
  - Verify it appears in the right Time-of-Day bucket on `Schedules` and renders a span bar + Sunrise/Sunset markers on `Timeline`.
  - Exercise toggle enabled, Skip Next confirmation modal + Clear Skip, Duplicate, Soft-Delete → Deleted Automations drawer → Restore, and Settings save.

- [ ] **Step 3: Responsive & Theme Matrix QA (Desktop `1280x900` + Mobile `390x844`, Dark & Light themes)**
  - Use `resize_page` (`1280x900` and `390x844`) and `emulate` (`colorScheme: "dark"` / `"light"`).
  - Verify via snapshots + `take_screenshot` that:
    - Zero horizontal overflow at `390px`.
    - `M T W T F S S` stays on a single row at `390px`.
    - Editor stacks 3 cards above Device Picker at `390px` and sits side-by-side at `1280px`.
    - Dark and Light themes both have legible contrast (native HA variables).
    - `list_console_messages` reports **0 errors**.

- [ ] **Step 4: Final repo verification (`pytest`, `ruff`, frontend tests, typecheck, build, bundle freshness)**
  Run:
  ```bash
  .venv/bin/ruff check custom_components tests && .venv/bin/ruff format --check custom_components tests && .venv/bin/pytest -v && npm --prefix frontend test && npm --prefix frontend run typecheck && npm --prefix frontend run build
  ```
  Expected: 100% green, zero uncommitted bundle drift.
