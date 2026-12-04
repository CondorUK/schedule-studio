# Schedule Studio — Phase 3 Frontend Design Spec

**Date:** 2026-12-04  
**Scope:** Full TypeScript + Lit 3 frontend (`frontend/src/`) compiling to the single committed ES module `custom_components/schedule_studio/frontend/schedule-studio-card.js`.

---

## 1. Intent & Why
Deliver a zero-YAML, native-feeling Home Assistant lighting & smart plug schedule studio that works identically as a Lovelace card (`custom:schedule-studio-card`) or optional full-page sidebar panel (`/schedule-studio`), in both Dark and Light HA themes and on both desktop and `390px` mobile viewports, with zero external UI frameworks and zero `card-mod` overrides.

## 2. Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Full 4-tab Studio (`Schedules` | `Timeline` | `Editor` | `Settings`) backed live by `schedule_studio/subscribe` and the 16 Phase 2 WebSocket commands.
  - Visual Lovelace Card Editor (`<schedule-studio-card-editor>`) exposing `title`, `default_tab`, `hide_settings`, and `compact`.
  - Role-aware UI honoring backend `permissions` (`is_admin`, `can_edit`, `can_admin_actions`) — hiding Admin-only actions (`Purge`, `Settings` mutations, `Clear Rescue`, `Export/Import`) for non-admins and disabling Editor mutations when `can_edit` is `false`.
  - Unmistakable pinned amber **Shadow Mode** banner, auto-hiding amber **Conflict** banner, and auto-hiding **Active Fades** banner (with `Cancel` wired to `schedule_studio/cancel_fade` when `can_edit`) in the Studio header.
  - Responsive layout verified on desktop (`1280px`) and mobile (`390px`), Dark and Light HA themes, with zero browser console errors.
- **Non-Goals (v1.0):**
  - No v1.1+ features (`rgb`/`scene` pickers, area/floor dynamic targets, conditions UI, global named times) — backend already preserves those keys untouched if present.
  - No extra runtime npm dependencies beyond `lit` (already installed).
- **Anti-Goals:**
  - Orphan day-pill wraps (`5+2` on mobile) — `M T W T F S S` MUST stay on a single row down to `390px`.
  - Hiding offline/`unavailable` lights in the Device Picker — they MUST stay visible with clear badges (`Included · Offline` / `Offline · Tap to add`).
  - Hardcoded dark/light hex backgrounds that clash with HA themes — all surfaces/text/borders MUST use native HA CSS variables (`--card-background-color`, `--primary-background-color`, `--secondary-background-color`, `--primary-text-color`, `--secondary-text-color`, `--divider-color`, `--rgb-*`).

## 3. Architecture Approaches Considered
1. **Approach 1 — Single Stateful Lit Root + Pure View Modules *(Selected)*:**
   - `<schedule-studio-card>` owns the live `schedule_studio/subscribe` subscription, editor draft, modal/toast state, and WS calls.
   - Pure Lit `TemplateResult` view modules (`schedules-view.ts`, `timeline-view.ts`, `editor-view.ts`, `device-picker.ts`, `settings-view.ts`) + pure TS `helpers.ts` + shared `styles.ts` + `types.ts` + `<schedule-studio-card-editor>` + `<schedule-studio-panel>`.
   - **Why picked:** ~35% less boilerplate, shared ShadowRoot stylesheet (compact bundle), clean pure helpers for unit testing, aligns with Ponytail rules.
2. **Approach 2 — Nested Custom Elements Per Tab:**
   - Separate `@customElement` classes per tab/picker communicating via `@property` and `CustomEvent`.
   - **Why rejected:** Duplicates shared chip/slider/theme CSS across 6 shadow roots and adds ~200+ lines of event-bubbling boilerplate for zero UX gain.

## 4. Module Layout (`frontend/src/`)
- `types.ts` — TypeScript interfaces mirroring Phase 2 `build_state_payload` (`StudioState`, `ScheduleItem`, `StudioSettings`, `ConflictItem`, `ActiveFadeItem`, `DeviceItem`, `FloorGroup`, `AreaGroup`, `ScheduleStudioCardConfig`, `HomeAssistant`).
- `helpers.ts` — Pure functions (zero DOM/Lit imports, unit-tested via Node's built-in test runner or `tsc` + node):
  - `kelvinToRgb(kelvin)` for circular icon badge tinting (`2000K` warm amber → `6500K` crisp cool white).
  - `bucketSchedules(schedules, buckets)` grouping into `Morning`, `Afternoon`, `Evening`, `Bedtime` ordered by `resolved_start_time`.
  - `buildTimelineBars(schedules, dayKey, conflicts, sunTimes)` computing 24h percentage segments (`0..100%`) including overnight wraps (`prevDay` tail `00:00..off` + `dayKey` head `start..24:00`), fade ramp overlays, and conflict flags.
  - `createEmptyDraft(settings)` and `formatScheduleSummary(schedule, devices)` helpers.
- `styles.ts` — Single shared Lit `css` sheet using HA theme variables, `.sc-*` / `.tl-*` / `.ed-*` / `.dp-*` / `.st-*` prefixes, consistent active chips (`rgba(var(--rgb-<color>), 0.20)` fill + `rgba(var(--rgb-<color>), 0.58)` border), rainbow Kelvin slider track (`linear-gradient(90deg, #ff8c3b 0%, #ffd28a 35%, #fff5e6 65%, #cfe5ff 100%)`), single-row 7-column CSS grid for `M T W T F S S`, and `@media (max-width: 760px)` mobile stacking.
- `schedules-view.ts` — Schedules tab:
  - Header quick action (`+ New Schedule` when `can_edit`).
  - Time-of-Day buckets (`Morning`, `Afternoon`, `Evening`, `Bedtime`).
  - Each row: left Kelvin-tinted circular icon badge (tap icon to toggle `enabled` via `set_enabled`; dimmed when disabled), middle name + resolved time (`Sun −15m → 16:00`, paired `→ 22:30` if `has_off_time`, One-Off date badge, active Skip badge, device count; tap row to open Editor), right compact `48px` Skip Next / Clear Skip button (hidden for disabled or One-Off schedules; tapping Skip opens a confirmation modal explaining whether it skips the full cycle or remaining Auto-Off leg).
  - Collapsible **Deleted Automations** drawer (`deleted_schedules`, showing `deleted_reason`, Restore button when `can_edit`, Permanent Purge + Purge All buttons strictly when `can_admin_actions`).
  - Collapsible **Recent Run Log** (`run_log` entries showing timestamp, schedule name, leg/action, Shadow/Skipped badges).
- `timeline-view.ts` — 24-hour visual day timeline (Option A):
  - Single-row day selector (`Mon–Sun`, defaulting to today, with a "Today" indicator; each weekday tab represents its upcoming calendar date in `today..today+6`).
  - 24h ruler (`00`, `06`, `12`, `18`, `24`), vertical dashed Sunrise & Sunset markers from `sun_times`, and live "Now" marker when viewing today.
  - One horizontal swimlane per **enabled** schedule active on the selected day (disabled schedules excluded so the timeline shows what will actually run; One-Offs shown with a short date chip only when their `one_off_date` matches that tab's upcoming date — or yesterday for an overnight Auto-Off tail):
    - Paired On→Off schedules render a tinted span bar (`start → off`) with visible fade-in / fade-out gradient caps for `fade_type === "slow"`.
    - Single-leg schedules render a pill marker + fade ramp bar.
    - Conflicting legs get an amber outline + warning indicator.
  - Tapping any bar opens that schedule in the Editor tab.
- `editor-view.ts` — Editor tab (2-column grid on desktop: 3-card flow left + Device Picker right; stacked on `<= 760px` mobile):
  - **Card 1 — Basics:** Schedule Name, Action chips (`Turn On` / `Turn Off`), Enabled toggle, plus Duplicate / Preview (`run_schedule` with `force_preview: true`; disabled while draft has unsaved changes so Cancel never leaves behind silent edits; paired schedules also offer `Preview Off` for `leg: "off"`; confirms before actuating real lights when `shadow_mode` is active) / Soft-Delete buttons when editing an existing schedule.
  - **Card 2 — Timing & Repeat:** Schedule Type chips (`Recurring` / `One-Off` + ISO date input), Start Trigger chips (`Fixed Time` / `Sunrise` / `Sunset` — sun chips hidden when `settings.enable_sun_triggers === false` unless the schedule already uses sun), time picker or offset slider (`-180..+180m`), optional `Not Before` / `Not After` clamps (showing amber warning when `earliest > latest`), single-row `M T W T F S S` day pills (for Recurring), and optional **Auto-Off** toggle (for `Turn On`) with matching fixed/sun controls.
  - **Card 3 — Lighting & Fade:** Fade chips (`Instant` / `Smooth Fade` + 1–30 min slider), Brightness slider (`1–100%`), 4 Color Preset chips (`Cosy`, `Warm`, `Neutral`, `Daylight`) + rainbow Kelvin slider (`2000K–6500K`), and `Include already-on lights` toggle (controls for Brightness/Kelvin/Include-Already-On hidden when `action === "off"`).
  - Sticky/bottom Save & Cancel bar (disabled with role notice if `!can_edit`).
- `device-picker.ts` — Floor/Area-grouped Device Picker:
  - Search input filtering by friendly name or `entity_id` + selected count badge.
  - Floor sections (ordered by floor `level`) → Area sub-sections (or Area → Unassigned when `grouping === "area"`), with select-all/clear per group.
  - Device chips showing light/plug icon, capability hint (`CT`, `Dim`, `On/Off`, `Plug`), and explicit offline badges (`Included · Offline` when selected & `!available`, `Offline · Tap to add` when unselected & `!available`).
  - Also renders any entity IDs already saved on the schedule that aren't in the discovered list (e.g., hidden or removed entity) so users can see and remove them cleanly.
- `settings-view.ts` — Settings tab (hidden when `config.hide_settings` is true; read-only notice if `!can_admin_actions`):
  - **Time-of-Day Buckets** (`morning`, `afternoon`, `evening`, `night` HH:MM inputs).
  - **Color Presets** (4 rainbow Kelvin sliders: `cosy`, `warm`, `neutral`, `daylight`, `2000K–6500K`).
  - **Lighting & Fade Defaults** (`default_transition`, `fade_step_seconds`, `fade_override_tolerance_pct`, `fade_rescue_enabled`, `rescue_off_dwell_seconds`, `enable_sun_triggers`, `include_all_switches`).
  - **Hidden Devices** opt-out list (add from discovered devices / unhide existing `hidden_entities`).
  - **Fade-Out Brightness Rescue** active lamps list (`rescue_lamps` with saved `%` / `K`) + per-lamp clear & **Clear All Rescue** button.
  - **Backup & Restore (Admin-only):** JSON **Export** (downloads `schedule-studio-backup-YYYY-MM-DD.json`) & **Import** (file upload + JSON validation + confirmation).
- `card-editor.ts` — `<schedule-studio-card-editor>` implementing HA's visual Lovelace card editor (`setConfig`, dispatching `config-changed` CustomEvent) for `title`, `default_tab`, `hide_settings`, and `compact`.
- `index.ts` — Registers `<schedule-studio-card>` (with `static getConfigElement()` & `static getStubConfig()`), `<schedule-studio-panel>`, `<schedule-studio-card-editor>`, and `window.customCards`.

## 5. Constraints & Invariants
1. **Committed bundle freshness:** After every frontend edit, run `npm --prefix frontend run typecheck && npm --prefix frontend run build` so `custom_components/schedule_studio/frontend/schedule-studio-card.js` is always up to date (CI verifies via `git diff --exit-code`).
2. **Subscription lifecycle:** `<schedule-studio-card>` subscribes to `schedule_studio/subscribe` in `connectedCallback` (when `hass.connection` is ready) and unsubscribes in `disconnectedCallback` so switching dashboards/views never leaks WS subscriptions.
3. **Graceful errors:** Every WS mutation catches errors and displays an inline dismissible toast banner (never silently swallowing failures or crashing the card).
4. **Compact mode (`config.compact`):** Tightens card padding and row vertical spacing for narrower dashboard columns without hiding functionality.

## 6. Left to the Builder
- Exact CSS spacing/border-radius polish, icon choices (`mdi:*`), toast animation duration, and helper function internal implementations.
- Adding a lightweight `npm --prefix frontend test` script (using Node's built-in `node:test` on compiled/tsx-free pure `helpers.ts` if helpful, zero new npm packages).

## 7. Verification Plan (Before Phase 3 Completion)
1. `npm --prefix frontend run typecheck && npm --prefix frontend run build` exits `0`.
2. Pure `helpers.ts` tests pass (Kelvin tinting, bucketing, overnight timeline spans, conflict markers).
3. Restart `schedule-studio-dev-ha` in Docker and verify live via headless `chrome-devtools` MCP at `http://localhost:8124`:
   - Enable sidebar panel via Options Flow & open `/schedule-studio` (plus Lovelace card + visual card editor).
   - Exercise create, edit, duplicate, toggle, skip modal, soft-delete, restore, timeline view, and settings save against the `demo:` lights/switches.
   - Verify **desktop (`1280x900`)** and **mobile (`390x844`)** viewports in both **Dark** and **Light** HA themes via screenshots and `list_console_messages` (**0 errors**).
