# Changelog

All notable changes to **Schedule Studio** will be documented in this file.

## [Unreleased]

### Added
- **Core Python Scheduler Engine:** Event-driven fixed-time and daily-locked Sunrise/Sunset triggers (`±180 min` offset, `Not Before` / `Not After` clamps), paired same-day & overnight Auto-Off schedules, recurring & auto-retiring One-Off schedules, persistent 1-tap Skip Next Run, and weekly-ring conflict detection.
- **Perceptual Smooth Fade Engine & Lossless Brightness Rescue:** Gamma-curved Fade ON (`1.8`) and Fade OFF (`1.6`), already-on lamp glide, concurrent per-step dispatch with drift compensation, per-lamp hand-off, full `ColorMode` capability routing (`color_temp`, `rgbww`, `rgbw`, `rgb`, `hs`, `xy`, `white`, `brightness`, `onoff`, `switch`), `LightEntityFeature.TRANSITION` support checks, LIFX off-bounce guard, and lossless `color_mode`-aware Fade-Out Brightness Rescue.
- **Home Assistant Integration Surface:** Config & Options Flow (sidebar panel toggle, per-schedule switch toggle, household non-admin role, Shadow / Dry-Run Mode), 16 role-enforced WebSocket commands, aggregate status sensors, conflict binary sensor, 4 services, bus events, and diagnostics.
- **TypeScript + Lit 3 Studio UI:** Bundled `<schedule-studio-card>`, `<schedule-studio-panel>`, and `<schedule-studio-card-editor>` with Schedules, 24-hour visual Timeline, 3-card Editor + Floor/Area Device Picker, dynamic installed Kelvin range with Admin override & clamping hints, Admin-gated Settings, and JSON Export/Import.
- **HACS & Brand Assets:** Local `brand/icon.png` (`256×256`) and `brand/icon@2x.png` (`512×512`), documentation screenshots, and automated CI (`pytest`, `ruff`, frontend unit tests, `tsc`, bundle freshness check, `hassfest`, and `hacs/action`).
