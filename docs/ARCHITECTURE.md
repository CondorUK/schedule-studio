# Schedule Studio — Architecture & Technical Reference

Schedule Studio (`custom_components/schedule_studio`) is a self-contained Home Assistant custom integration with a bundled TypeScript + Lit 3 dashboard card (`custom:schedule-studio-card`) and optional native sidebar panel (`/schedule-studio`). It runs 100% locally with zero outbound network calls.

---

## 1. Repository Layout

### Backend (`custom_components/schedule_studio/`)
- `__init__.py` — Integration lifecycle (`async_setup_entry`, `async_unload_entry`), SHA-256 content-hashed static JS serving (`StaticPathConfig` + `add_extra_js_url`), optional native sidebar panel registration, service handlers, and live WebSocket state payload builder.
- `models.py` — Typed data models (`Schedule`, `StudioSettings`, `AwayModeSettings`, `RescueSnapshot`) and strict schema validation / normalisation.
- `store.py` — Restart-persistent storage backed by `homeassistant.helpers.storage.Store` (`.storage/schedule_studio.store`, `STORAGE_VERSION = 1`).
- `scheduler.py` — Minute-boundary schedule dispatcher (`async_track_time_change(..., second=0)`), daily midnight recalculation, DST fall-back deduplication, paired Auto-Off handling, One-Off auto-retirement, and Move Once override execution.
- `away_mode.py` — Deterministic per-schedule daily jitter (`±15 / ±30 / ±45 / ±60 min`, anti-inversion clamped) and schedule-aware evening room activity simulation (`short` / `normal` / `long` stay presets, lossless baseline restore, bedtime settled guard, restart crash recovery).
- `fade_engine.py` — Per-lamp concurrent perceptual smooth fade runner (`15s–60m`), gamma ramps (`1.8` ON / `1.6` OFF), manual brightness/colour override detection, capability routing, and per-lamp hand-off.
- `rescue.py` — Lossless `color_mode`-aware Fade-Out Brightness Rescue with hardware off-dwell protection and explicit `light.turn_on` / `light.toggle` cancellation.
- `discovery.py` — Dynamic Floor → Area → Unassigned device discovery, light-group and segment filtering, `switch_as_x` deduplication, dynamic floor/area target resolution, and per-bulb Kelvin / `ColorMode` capability inspection.
- `sun_utils.py` — Daily-locked Sunrise/Sunset resolution (`±180 min` offset, optional *Not Before* / *Not After* clamps).
- `skip_utils.py` — Smart **Skip Next** target resolution (`cycle` vs mid-cycle `off_only`) and **Move Once** one-time override lifecycle.
- `conflicts.py` — Weekly-ring (`0..10079` min) self-conflict and pairwise overlap detection across enabled schedules (expanding dynamic floors/areas and exclusions).
- `websocket_api.py` — Role-enforced Home Assistant WebSocket commands (`schedule_studio/*`) and push subscriptions.
- `switch.py`, `sensor.py`, `binary_sensor.py` — Native HA entities (`switch.schedule_studio_away_mode`, optional per-schedule switches, active schedules & fade rescue sensors with Recorder `_unrecorded_attributes` exclusions, and conflict binary sensor).
- `config_flow.py`, `diagnostics.py`, `const.py`, `services.yaml`, `strings.json`, `translations/en.json` — Config/Options Flow, diagnostics export, constants, services, and UI copy.

### Frontend (`frontend/src/`)
- Compiled with Vite 6 into a single prebuilt ES module committed at `custom_components/schedule_studio/frontend/schedule-studio-card.js` (CI checks bundle freshness with `git diff --exit-code`).
- `index.ts` — Root `<schedule-studio-card>` and `<schedule-studio-panel>` Web Components, WebSocket subscription lifecycle, and tab shell (`Schedules`, `Timeline`, `Editor`, `Settings`).
- `schedules-view.ts` — Time-of-day bucketed schedule list, quick toggle, Skip Next / Move Once controls, active Away Mode & Shadow Mode banners, and Deleted Schedules drawer.
- `timeline-view.ts` & `timeline-styles.ts` — Interactive 24-hour visual day timeline (`Cards` & `Compact` layouts, persisted in `localStorage`), circadian sky header, Away Mode indigo window, per-day sunrise/sunset markers, conflict highlights, and drag-to-adjust start/stop/bar handles supporting both `Edit schedule` and future-day `Move once` with Undo.
- `editor-view.ts` & `device-picker.ts` — 3-card schedule editor (`Basics`, `Timing & Repeat`, `Lighting & Fade`) and dynamic Floor/Area/Device picker with per-entity exclusions.
- `settings-view.ts` — Time buckets, Kelvin presets, Away Mode controls, Hidden Devices, JSON Export/Import, and *Advanced & Diagnostics* drawer (fade tuning, Brightness Rescue list, and Recent Run Log).
- `card-editor.ts` — Visual Lovelace card editor (`default_tab`, `hide_settings`, `compact`).
- `helpers.ts`, `helpers.test.ts`, `styles.ts`, `types.ts` — Pure formatting/timeline/validation helpers, Node unit tests (including third-party license sync check), shared HA-themed CSS, and shared TypeScript interfaces.

---

## 2. Permissions, Entities & Persistence

- **All-in-One Asset Serving:** The bundled card JS is served under `/schedule_studio_static/schedule-studio-card.js?v=<version>-<sha256>` via `StaticPathConfig` and registered with `frontend.add_extra_js_url`, so HACS updates automatically bust browser and companion-app caches with zero manual Lovelace resource config.
- **Persistence (`STORAGE_VERSION = 1`):** All schedules, soft-deleted schedules, settings, skip/override state, Away Mode simulation state, rescue snapshots, and the capped run log (`MAX_RUN_LOG_ENTRIES = 50`) persist in `.storage/schedule_studio.store`.
- **Household Permissions (`non_admin_role`):**
  - `full_edit` *(default)*: Non-admins can view, create, edit, duplicate, toggle, skip, move once, soft-delete, and restore schedules.
  - `toggle_skip_only`: Non-admins can only view, toggle, skip, and move once.
  - **Admin-only (`connection.user.is_admin`):** Permanent Purge, Global Settings, Clear Rescue, and JSON Export/Import are enforced authoritatively in `websocket_api.py`.
- **Shadow / Dry-Run Mode:** Options Flow toggle (`shadow_mode`) logs scheduled executions without commanding physical devices and pins an amber banner in the header whenever active.
- **Home Assistant Entities, Services & Events:**
  - Entities: `switch.schedule_studio_away_mode` (always registered), optional per-schedule `switch.<name>`, `sensor.schedule_studio_active_schedules`, `sensor.schedule_studio_fade_rescue`, `binary_sensor.schedule_studio_conflicts`.
  - Services: `run_schedule`, `smooth_fade`, `skip_next`, `override_next`, `cancel_fade`.
  - Bus events: `schedule_studio_triggered`, `schedule_studio_fade_completed`.

---

## 3. Core Engine Specifications & Hardware Invariants

### A. Sun Trigger Resolution (`sun_utils.py`)
- Locks daily `sunrise` and `sunset` minutes once per local calendar day via `homeassistant.helpers.sun.get_astral_event_date` (fallback to `sun.sun` attributes, then `07:00` / `18:00`).
- Clamps `sun_offset` to `[-180, +180]` minutes and total resolved minutes to `[0, 1439]`.
- Supports optional *Not Before* (`earliest_time`) and *Not After* (`latest_time`) clamps; if `earliest > latest`, ignores both clamps and surfaces a warning flag to the UI.

### B. Conflict Detection (`conflicts.py`)
- Represents every enabled schedule leg (`On`/`Off` and paired `Auto-Off`) as minute intervals on the weekly ring `0..10079`, expanding dynamic `floors` and `areas` minus `exclude_entities`.
- Splits intervals wrapping past `10079` (`Sun 23:59 → Mon 00:xx`) into `[s, 10079]` + `[0, e - 10080]`, and shifts overnight paired `Auto-Off` legs (`off_min < start_min`) by `+1` day.
- Two One-Off legs on distinct calendar dates never conflict.
- Detects both self-conflicts (Start overlapping its own paired Auto-Off) and pairwise overlaps across schedules sharing ≥1 entity.

### C. Skip Next & Move Once (`skip_utils.py`)
- Applies only to **enabled recurring** schedules.
- **Skip Next:** Targets `off_only` if a paired `On → Off` schedule is currently mid-cycle (including overnight pairs spanning midnight), otherwise targets `cycle` for the next scheduled occurrence strictly ahead of `now`.
- **Move Once (`override_next` / `clear_override`):** Moves the next start (and/or paired off) occurrence to a one-time date/time without mutating the base schedule, then clears automatically after execution.

### D. Device Discovery & Capability Routing (`discovery.py`, `fade_engine.py`)
- Dynamically groups physical entities by HA **Floor** (ordered by level) → **Area** → **Unassigned**.
- Filters out HA light groups / Hue Rooms & Zones (`attributes.entity_id` present), segment sub-entities (`_segment_`), config/diagnostic switches, and `switch_as_x` wrapped switches whose `object_id` matches a `light.*`.
- Keeps offline/`unavailable` physical lights visible in the Device Picker while skipping unavailable entities safely at runtime.
- **Strict capability routing per entity:**
  - `switch.*` → instant `switch.turn_on` / `switch.turn_off`.
  - Non-dimmable `light.*` (`onoff` only) → instant `light.turn_on` / `light.turn_off` with **no** `brightness_pct` or `color_temp_kelvin`.
  - Brightness-only dimmable `light.*` → fades brightness without `color_temp_kelvin`.
  - Colour-temp dimmable `light.*` → fades brightness and clamps `color_temp_kelvin` to each bulb's `[min_color_temp_kelvin, max_color_temp_kelvin]` (default `[2000, 6500]`).
  - Checks `LightEntityFeature.TRANSITION` before passing `transition` kwargs.

### E. Perceptual Smooth Fade Engine (`fade_engine.py`)
- Runs per-schedule `asyncio.Task`s with concurrent per-step dispatch, wall-clock drift compensation, and **per-lamp fade hand-off** (a newer fade targeting lamp `X` removes `X` from any older running fade).
- Supports **Instant** (`0s`, `1s`, or `2s` hardware transition) or **Smooth Fade** (`0.25` to `60` minutes, default `6s` step interval).
- **Fade ON (`gamma = 1.8`):** Off lamps ignite gently at `brightness_pct: 1` (up to `10s` ignition wait plus a `15s` per-lamp `seen_on` ignition grace window so slower MQTT/cloud bulbs aren't dropped before their first `on` report), then ramp via `round(1 + (target_pct - 1) * (i / N) ** 1.8)`. Already-on lamps (when `include_already_on=True`) glide linearly from their starting brightness & Kelvin.
- **Fade OFF (`gamma = 1.6`):** Snapshots `t = 0` pre-fade state for every `on` dimmable lamp into `FadeRescueManager` before stepping down via `max(1, round(start_pct * (1 - i / N) ** 1.6))`.
- **Manual Override Detection:** Drops any lamp manually turned off, dimmed/brightened beyond `±fade_override_tolerance_pct` (default `15%`), or colour/Kelvin-adjusted (`±250K` / `±15° HS`). Mid-fade manual `off` preserves the original `t = 0` rescue snapshot.
- **LIFX / WiZ Off-Bounce Guard (Critical Invariant):** On the final Fade OFF step (`1% → off`), omit `transition` from `light.turn_off` so bulbs already at `1%` do not bounce back `on` immediately after turning off.

### F. Lossless Brightness Rescue (`rescue.py`)
- Persists pre-fade `brightness_pct` and exact `color_mode` payload (`color_temp_kelvin`, `rgbww_color`, `rgbw_color`, `rgb_color`, `xy_color`, `hs_color`, or `white`) in `.storage/schedule_studio.store`.
- Watches `EVENT_STATE_CHANGED` for rescued lamps turning `off → on`:
  - **Off-Dwell Guard (Critical Invariant):** Ignores transitions shorter than `rescue_off_dwell_seconds` (default `5s`) since `old_state.last_changed` so hardware post-off state bounces never falsely restore brightness.
  - Pops the rescue snapshot synchronously (one-shot) before dispatching `light.turn_on`.
- Watches `EVENT_CALL_SERVICE` (`light.turn_on` / `light.toggle`) targeting a rescued `off` lamp (expanding groups, areas, floors, and labels) and clears its rescue entry if the call already specifies explicit brightness, colour, effect, or profile.

### G. Scheduler & Away Mode (`scheduler.py`, `away_mode.py`)
- Skips the repeated `01:00–01:59` local hour on DST fall-back (`fold == 1`) so schedules never double-fire.
- **One-Off Retirement Invariant:** Always `await` leg dispatch (`_async_dispatch_leg`) *before* retiring a completed One-Off into `deleted_schedules`.
- **Away Mode:**
  - Computes deterministic per-schedule, per-leg daily random offsets (`±15 / ±30 / ±45 / ±60 min`) while clamping paired same-day legs so jitter cannot invert a schedule into an overnight run.
  - Simulates natural evening room stays from the configured device pool, yielding immediately to real schedules, settling rooms turned off by bedtime schedules, and restoring pre-simulation baselines cleanly on window end, toggle-off, or Home Assistant restart.
