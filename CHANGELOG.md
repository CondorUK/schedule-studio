# Changelog

All notable changes to **Schedule Studio** will be documented in this file.

## [0.2.0] - 2026-12-27

### Added
- **Interactive 24-Hour Timeline (`Cards` & `Compact` views):**
  - Redesigned the Timeline tab to match the Schedules and Settings design language — Kelvin-tinted tactile cards, warm-to-cool colour accents, circadian sky header with live Sunrise, Sunset, Now, and Away pills, 3-hour gridlines, and a clear indigo `AWAY` window behind the tracks when Away Mode activity simulation is active.
  - Added a 1-tap **`Cards | Compact`** layout switcher right on the Timeline toolbar (remembered per browser in `localStorage`, zero Settings clutter), offering spacious detail cards or a high-density Gantt grid.
  - Added direct drag-to-adjust on start handles, stop handles, and whole schedule bars (5-minute snapping, live floating time tooltip, cross-lane vertical alignment guide, and 1-tap **Undo** toast).
  - Added an **`Edit schedule | Move once`** toolbar toggle: edit recurring schedules directly (preserving Sunrise/Sunset triggers by updating `±180m` offsets) or drag any weekday in the 7-day strip to apply a one-time override for that exact day (`for_date` support on `schedule_studio/override_next`, 100% compatible with `v0.1.0` storage).
  - Kept `toggle_skip_only` non-admin users safely locked to `Move once` and tuned mobile touch handling so vertical page scrolling never accidentally drags bars.

### Fixed
- **Slow-Reporting MQTT / Cloud Bulbs in Smooth Fade ON:** Added per-lamp `seen_on` tracking with a `15s` ignition grace window (`FADE_IGNITION_GRACE_SECONDS`) in `FadeEngine` so slower-reporting bulbs (such as MQTT/cloud bridges taking `7–12s` to report `on`) are no longer dropped at Step 2 while still at `1%` ignition brightness, while preserving instant manual turn-off detection once a bulb confirms `on`.

### Changed
- Extracted Timeline styles into a dedicated `frontend/src/timeline-styles.ts` module to keep frontend styles modular and easier to maintain.

## [0.1.0] - 2026-12-19

Initial public release of **Schedule Studio** — all-in-one Home Assistant HACS integration and dashboard card for lighting & smart plug scheduling.

### Added
- **Core Python Scheduler Engine:** Event-driven fixed-time and daily-locked Sunrise/Sunset triggers (`±180 min` offset, *Not Before* / *Not After* clamps), paired same-day & overnight Auto-Off schedules, recurring & auto-retiring One-Off schedules, persistent 1-tap **Skip Next**, one-time **Move Once** overrides (`override_next` / `clear_override`), dynamic **Floor & Area** targeting with per-entity exclusions, and weekly-ring conflict detection.
- **Away Mode:** Per-schedule deterministic daily random jitter (`±15m / ±30m / ±45m / ±60m`, independent per schedule and leg, with schedule exclusions and anti-inversion clamping) plus schedule-aware natural room activity simulation (`15–30m / 20–45m / 30–60m` stays, overnight windows, lossless baseline restoration, real-schedule handoff & bedtime settled guard, restart crash recovery, always-registered `switch.schedule_studio_away_mode`, and clickable active banner).
- **Unified Fade Control & Lossless Brightness Rescue:** Single per-leg **Fade** control (**Instant** with configurable `0s / 1s / 2s` hardware transition, or perceptual **Smooth Fade** from `15s` to `60 min`), gamma-curved Fade ON (`1.8`) and Fade OFF (`1.6`), already-on lamp glide, concurrent per-step dispatch with drift compensation, manual brightness (up or down) and colour/Kelvin override detection, per-lamp hand-off, full `ColorMode` capability routing, `LightEntityFeature.TRANSITION` checks, LIFX off-bounce guard, and lossless `color_mode`-aware Fade-Out Brightness Rescue.
- **Home Assistant Integration Surface:** Config & Options Flow (sidebar panel toggle, per-schedule switch toggle, household non-admin role, Shadow / Dry-Run Mode), role-enforced WebSocket API, automatic SHA-256 content-hash cache-busting for the bundled frontend JS, aggregate status sensors (with Recorder `_unrecorded_attributes` exclusions), conflict binary sensor, 5 services, bus events, and diagnostics.
- **Tactile Smart Home UI (TypeScript + Lit 3):** Bundled `<schedule-studio-card>`, `<schedule-studio-panel>`, and `<schedule-studio-card-editor>` across Dark & Light HA themes — Schedules, 24-hour visual Timeline (dynamic 24-hour Sky Ribbon & per-day Sunrise/Sunset markers), 3-card Editor + Dynamic Floor/Room Device Picker, streamlined Settings with collapsible Away Mode standby card & *Advanced & Diagnostics* drawer (housing fade tuning, rescue lamps, and recent run log), contextual Save bar, and JSON Export/Import.
- **HACS, Brand Assets & Licensing:** Local `brand/icon.png` (`256×256`) and `brand/icon@2x.png` (`512×512`), generic documentation screenshots, `THIRD_PARTY_LICENSES.md` with CI sync guard, and automated CI (`pytest`, `ruff`, frontend unit tests, `tsc`, bundle freshness check, `hassfest`, and `hacs/action`).
