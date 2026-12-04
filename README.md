# Schedule Studio

**Schedule Studio** is a purpose-built, zero-YAML Lighting & Smart Plug Scheduler for Home Assistant — shipping as an all-in-one HACS integration with a built-in custom Lovelace card (`custom:schedule-studio-card`) and an optional native sidebar panel.

## Features

- **Event-Driven Python Scheduler:** Exact timers for fixed times and daily-locked **Sunrise / Sunset** triggers (`±180m` offset) with optional **Not Before** / **Not After** clamps.
- **Paired On → Off Schedules:** Same-day and overnight wrap support with independent start and auto-off triggers.
- **Recurring & One-Off Schedules:** Weekday pills + quick presets (`Daily`, `Weekdays`, `Weekends`) and date-pinned **One-Off** schedules that automatically retire to Deleted Automations after running.
- **1-Tap Skip Next Run (Snooze):** Exact-date skip that survives restarts, self-clears when done, and understands mid-cycle paired Auto-Off legs.
- **Perceptual Smooth Fade Engine:** Gamma-curved Fade ON (1.8) and Fade OFF (1.6), smooth glide for already-on lamps, capability-aware routing (per-bulb Kelvin clamping, brightness-only dimmers, `onoff` lights, and smart plugs), manual-override detection, and clean per-lamp fade hand-off.
- **Fade-Out Brightness Rescue:** Snapshots each lamp's `t = 0` pre-fade brightness & colour before a slow fade-out so bare turn-ons restore the previous mood instead of waking at `1%` (or WiZ `10%`), with a built-in off-dwell guard against LIFX UDP bounces.
- **Linked Kelvin Presets:** `Cosy`, `Warm`, `Neutral`, and `Daylight` presets synced across schedules, with live house-wide Bulb Safe Range diagnostics.
- **Live Conflict Detection:** Week-minute (`0..10079`) interval & slow-fade overlap checks across all active schedules and Editor drafts.
- **Household-Friendly Permissions:** Non-admins can create, edit, duplicate, skip, and restore schedules (or be scoped to *Toggle & Skip Only*), while Permanent Purge and Global Settings stay Admin-only.
- **Native HA Entities & JSON Backup:** Optional per-schedule `switch` entities, aggregate status sensors, services, bus events, and one-click JSON Export/Import.

## Installation (HACS)

1. Open **HACS → Integrations → Custom repositories** and add `https://github.com/CondorUK/schedule-studio` (category: **Integration**).
2. Install **Schedule Studio** and restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration → Schedule Studio**.
4. Add `custom:schedule-studio-card` to any dashboard (auto-registered — no manual Lovelace resources required), or enable the **Sidebar Panel** in the integration's Options.

## Development

```bash
# Python tests & linting
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
pytest
ruff check custom_components tests

# Frontend build (TypeScript + Lit + Vite)
cd frontend && npm ci && npm run build

# Throwaway local Home Assistant dev container (http://localhost:8124)
docker compose -f scripts/docker-compose.dev.yml up -d
```
