<p align="center">
  <img src="custom_components/schedule_studio/brand/icon.png" alt="Schedule Studio" width="128" />
</p>

<h1 align="center">Schedule Studio</h1>

<p align="center">
  <strong>Zero-YAML Lighting &amp; Smart Plug Scheduler for Home Assistant</strong><br />
  All-in-one HACS integration with a bundled Lovelace card (<code>custom:schedule-studio-card</code>) and optional native sidebar panel.
</p>

---

## Screenshots

| Schedules (Dark Theme) | 24-Hour Timeline (Dark Theme) |
| :---: | :---: |
| ![Schedules tab](docs/images/schedules-dark.png) | ![Timeline tab](docs/images/timeline-dark.png) |

| 3-Card Editor &amp; Device Picker (Light Theme) | Mobile (`390px`) |
| :---: | :---: |
| ![Editor tab](docs/images/editor-light.png) | ![Mobile view](docs/images/mobile-dark.png) |

---

## Highlights

- **Event-Driven Python Scheduler:** Minute-exact fixed-time schedules and daily-locked **Sunrise / Sunset** triggers (`±180 min` offset) with optional **Not Before** and **Not After** clamps.
- **Paired On → Off Schedules:** Same-day and overnight-wrap schedules with independent Start and Auto-Off triggers (fixed or sun-based).
- **Recurring &amp; One-Off Schedules:** Single-row weekday selection (`M T W T F S S`) plus date-pinned **One-Off** schedules that automatically retire to *Deleted Automations* once completed.
- **1-Tap Skip Next Run (Snooze):** Exact-date skip with confirmation dialog that survives HA restarts, auto-clears after the skipped cycle, and handles mid-cycle paired Auto-Off legs cleanly.
- **24-Hour Visual Timeline:** 7-day rolling timeline (`today..today+6`) with a dynamic 24-hour Sky Ribbon, per-day Sunrise/Sunset &amp; Now markers, overnight split tails, smooth-fade caps, conflict highlights, and tap-to-edit bars.
- **Unified Fade Control &amp; Perceptual Smooth Fade Engine:**
  - Single **Fade** control per schedule leg: **Instant** (configurable `0s / 1s / 2s` hardware transition in Settings) or perceptual **Smooth Fade** (`15s–60 min` via quick presets or slider).
  - Gamma-curved Fade ON (`1.8`) and Fade OFF (`1.6`), plus smooth brightness/Kelvin glide for already-on lamps.
  - Concurrent per-step dispatch with drift compensation, manual brightness (up or down) and colour/Kelvin override detection, and per-lamp fade hand-off so overlapping fades never fight.
  - Full capability routing across `color_temp`, `rgbww`, `rgbw`, `rgb`, `hs`, `xy`, `white`, `brightness`, `onoff` lights, and `switch.*` smart plugs.
  - Respects `LightEntityFeature.TRANSITION` and omits `transition` on the final fade-off `light.turn_off` step (LIFX UDP bounce guard).
- **Lossless Fade-Out Brightness Rescue:** Snapshots each lamp's `t = 0` pre-fade brightness and exact active colour mode (`color_temp_kelvin`, `rgbww_color`, `rgbw_color`, `rgb_color`, `xy_color`, `hs_color`, or `white`) before fading down, restoring it on the next bare turn-on after a configurable off-dwell guard (default `5s`).
- **Dynamic Kelvin Range &amp; Presets:** Auto-detects the workable Kelvin intersection across installed lights so every bulb renders natively out of the box, with an Admin override (`1000–10000 K`) for wider bulbs (e.g. LIFX `1500–9000 K`) and inline Editor clamping hints.
- **Multi-Home Device Picker:** Automatically groups physical lights and outlet smart plugs by **Floor → Area → Unassigned** (filtering HA light groups, Hue rooms/zones, and `_segment_` sub-entities), keeps offline lights visible, and lets Admins hide unwanted devices.
- **Live Conflict Detection &amp; Shadow Mode:** Detects minute-level and fade-window overlaps across schedules (including Sun → Mon week wrap and overnight Auto-Off), plus an Options Flow **Shadow / Dry-Run Mode** for safe testing.
- **Household Permissions &amp; Portability:** Configurable non-admin roles (`Full Schedule Editing` or `Toggle & Skip Only`), Admin-gated Purge/Settings/Rescue/JSON Export &amp; Import, native HA entities, services, and diagnostics.

---

## Installation

### HACS (Recommended)

1. Open **HACS → Integrations → ⋮ → Custom repositories**.
2. Add `https://github.com/CondorUK/schedule-studio` with category **Integration**.
3. Search for **Schedule Studio**, click **Download**, and restart Home Assistant.
4. Go to **Settings → Devices &amp; Services → Add Integration → Schedule Studio**.

### Manual

1. Copy `custom_components/schedule_studio` into your Home Assistant `config/custom_components/` directory.
2. Restart Home Assistant and add **Schedule Studio** under **Settings → Devices &amp; Services**.

---

## Dashboard Card &amp; Sidebar Panel

The frontend module (`/schedule_studio_static/schedule-studio-card.js`) is registered automatically by the integration — **no manual Lovelace resource configuration is needed**.

- **Lovelace Card:** Click **Add Card → Schedule Studio** and customize via the visual card editor, or in YAML:

```yaml
type: custom:schedule-studio-card
title: Schedule Studio
default_tab: schedules   # schedules | timeline | editor | settings
hide_settings: false
compact: false
```

- **Sidebar Panel:** Open **Settings → Devices &amp; Services → Schedule Studio → Configure** and enable **Show Schedule Studio in the sidebar** (`/schedule-studio`).

---

## Integration Options

Configure via **Settings → Devices &amp; Services → Schedule Studio → Configure**:

| Option | Default | Description |
| --- | --- | --- |
| **Show Schedule Studio in the sidebar** | `false` | Adds a native `/schedule-studio` panel to the HA sidebar. |
| **Expose per-schedule switch entities** | `true` | Creates a `switch.*` entity per active schedule (removed on soft-delete, restored with the same `unique_id`). |
| **Non-admin household permissions** | `full_edit` | `full_edit` allows non-admins to create/edit/duplicate/skip/delete/restore; `toggle_skip_only` limits non-admins to view/toggle/skip. Permanent Purge, Settings, Rescue clearing, and JSON Export/Import are always Admin-only. |
| **Shadow / Dry-Run Mode** | `false` | Evaluates and logs matching ticks without controlling physical devices (pins an amber banner in the UI). |

---

## Entities, Services &amp; Events

### Entities
- `sensor.schedule_studio_active_schedules` — count of enabled schedules (`next_run`, `active_fades`, `run_log` attributes)
- `sensor.schedule_studio_fade_rescue` — count of lamps awaiting brightness rescue (`lamps` attribute)
- `binary_sensor.schedule_studio_conflicts` — `on` when any enabled schedules overlap (`conflicts` attribute)
- `switch.<schedule_name>` *(optional)* — enable/disable individual schedules from automations or voice assistants

### Services
- `schedule_studio.run_schedule` — run a schedule leg (`start` or `off`), optionally with `force_preview: true` to bypass Shadow Mode
- `schedule_studio.smooth_fade` — trigger a standalone perceptual smooth fade (`on` or `off`) on any lights/switches
- `schedule_studio.skip_next` — skip the next run (or mid-cycle Auto-Off) of a recurring schedule
- `schedule_studio.cancel_fade` — cancel one or all running smooth fades

### Bus Events
- `schedule_studio_triggered`
- `schedule_studio_fade_completed`

---

## Hardware Compatibility Notes

- **LIFX / WiZ:** Smooth Fade OFF omits `transition` on the final turn-off call and enforces a `5s` off-dwell guard (`Rescue Off-Dwell (s)` in Settings) so post-off hardware poll bounces do not falsely trigger Brightness Rescue.
- **Philips Hue / IKEA TRÅDFRI / Zigbee / Matter:** Native `min_color_temp_kelvin` / `max_color_temp_kelvin` bounds are inspected automatically. Hue Rooms/Zones (`is_hue_group: true`) and HA Light Groups are filtered out of the Device Picker so physical bulbs aren't double-commanded.
- **RGBWW / RGBW / Color-Only Strips (WLED, ESPHome, Shelly RGBW2, Hue Iris/Bloom):** Receive `color_temp_kelvin` translated natively by Home Assistant Core, and preserve exact `color_mode` (`rgbww_color`, `rgbw_color`, `rgb_color`, `xy_color`, `hs_color`, `white`) across Fade-Out Rescue.
- **Cloud Rate-Limited Bulbs (e.g. Govee Cloud / Tuya Cloud):** If using Smooth Fade on cloud-polled bulbs with strict per-minute quotas, increase **Fade Step Interval (s)** in Settings (e.g. `15–30s`) or use **Instant**.
- **High-Floor TRIAC Dimmers:** If a dimmer's physical minimum dim level is above `15%`, increase **Override Tolerance (%)** in Settings so step 2 of a Fade ON does not treat the hardware floor as a manual override.

---

## Development

```bash
# Python tests & linting (Python 3.14+)
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
pytest -v
ruff check custom_components tests
ruff format --check custom_components tests

# Frontend tests, typecheck & production bundle (Node 24+)
cd frontend
npm ci
npm test
npm run typecheck
npm run build

# Local Home Assistant dev container (http://localhost:8124)
docker compose -f scripts/docker-compose.dev.yml up -d
```

## License

MIT — see [LICENSE](LICENSE). Bundled frontend library notices are listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
