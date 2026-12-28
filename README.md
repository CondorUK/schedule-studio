<p align="center">
  <img src="custom_components/schedule_studio/brand/icon.png" alt="Schedule Studio" width="128" />
</p>

<h1 align="center">Schedule Studio</h1>

<p align="center">
  <strong>Simple, visual lighting &amp; smart plug scheduling for Home Assistant — no YAML required.</strong><br />
  Everything lives in one tidy HACS integration with a built-in dashboard card and optional sidebar panel.
</p>

<p align="center">
  Instead of juggling dozens of separate automations, helper switches, and fade scripts, Schedule Studio gives you one clean place to plan your home's lights — from gentle sunrise wake-ups and cosy evening fades to one-tap lie-ins and realistic Away Mode while you're on holiday.
</p>

---

## Screenshots

| Schedules (Dark Theme) | Interactive Timeline — Cards &amp; Drag (Dark Theme) |
| :---: | :---: |
| ![Schedules view](docs/images/schedules-dark.png) | ![Interactive 24-hour timeline cards mid-drag](docs/images/timeline-dark.png) |

| Interactive Timeline — Compact Gantt (Dark Theme) | Editor &amp; Dynamic Room Picker (Light Theme) |
| :---: | :---: |
| ![Compact Gantt timeline](docs/images/timeline-compact-dark.png) | ![Schedule editor and device picker](docs/images/editor-light.png) |

| Streamlined Settings &amp; Away Mode (Light Theme) | Mobile Views — Timeline &amp; Away Mode (`390px` Dark) |
| :---: | :---: |
| ![Settings and Away Mode](docs/images/settings-light.png) | <img src="docs/images/mobile-timeline-dark.png" alt="Mobile compact timeline" width="210" />&nbsp;&nbsp;<img src="docs/images/mobile-dark.png" alt="Mobile schedules with active Away Mode banner" width="210" /> |

---

## What It Does

- **Effortless Schedules (Recurring &amp; One-Off):** Turn lights and smart plugs on or off at fixed times or around **Sunrise / Sunset** (`±3 hours`, with optional *Not Before* and *Not After* limits). Pair an On and Auto-Off time in a single schedule — including overnight runs — or create a **One-Off** schedule that tidies itself away once finished.
- **Skip Next or Move Once:** Having a Sunday lie-in or staying up late for a film? Tap the clock button on any schedule to **Skip Next** or **Move Once** to a new time. Your normal routine resumes automatically the very next day.
- **Target Individual Lights, Rooms, or Entire Floors:** Pick specific bulbs, or target an entire **Room** or **Floor** so any new lights you add to Home Assistant join automatically — with simple one-tap exclusions for lamps you want to leave out.
- **Smooth, Natural Fades:** Pick **Instant** (`0s`, `1s`, or `2s`) or a gradual **Smooth Fade** (from `15 seconds` up to `60 minutes`) tuned to look even to the human eye. If someone dims, brightens, or changes a light manually mid-fade, Schedule Studio politely steps aside instead of fighting them.
- **No Dim-Bulb Surprises After Bedtime Fades:** Fading a smart bulb slowly down to off usually leaves it stuck at 1% the next time you flick it on. Schedule Studio's **Brightness Rescue** remembers each lamp's brightness and colour before fading it out and restores it cleanly the next time you switch it on.
- **Away Mode:** Heading out of town? Flip **Away Mode** on in Settings (or via `switch.schedule_studio_away_mode` from any HA automation) to:
  - **Randomise daily schedule times** (`±15`, `±30`, `±45`, or `±60 min`) — every schedule gets its own independent daily offset, with an easy list to keep specific schedules exact.
  - **Simulate realistic room activity** — picks lights from your chosen pool for natural room visits (`15–30m`, `20–45m`, or `30–60m`) during an evening window (Sunset or fixed time → end time, including past midnight). Real schedules always take priority, and every light returns cleanly to its true state when the window ends or you turn Away Mode off.
- **Interactive 24-Hour Timeline (`Cards` &amp; `Compact`):** See your whole week at a glance with a live 24-hour sky ribbon, day-by-day sunrise/sunset markers, an indigo Away Mode window, and conflict highlights. Drag any bar's start handle, stop handle, or body to adjust times in 5-minute steps — either permanently (**Edit schedule**) or as a one-time tweak for any day this week (**Move once**), with 1-tap **Undo** and automatic Sunrise/Sunset offset preservation.
- **Works Safely with Every Bulb &amp; Plug:** Supports tunable-white, RGB/RGBW/RGBWW, dimmable-only, basic on/off lights, and smart plugs — automatically detecting your bulbs' colour temperature range and never sending unsupported brightness or colour commands.
- **Household-Friendly &amp; Safe to Test:** Give family members full editing or simple toggle/skip permissions, preview changes safely with **Shadow (Dry-Run) Mode**, and back up or migrate everything with one-click JSON export and import.

---

## Installation

### HACS (Recommended)

1. Open **HACS → Integrations → ⋮ → Custom repositories**.
2. Add `https://github.com/CondorUK/schedule-studio` with category **Integration**.
3. Search for **Schedule Studio**, click **Download**, and restart Home Assistant.
4. Go to **Settings → Devices &amp; Services → Add Integration → Schedule Studio**.

### Manual

1. Copy `custom_components/schedule_studio` into your Home Assistant `config/custom_components/` folder.
2. Restart Home Assistant and add **Schedule Studio** under **Settings → Devices &amp; Services**.

---

## Adding to Your Dashboard or Sidebar

Everything is bundled and registered automatically — **no manual Lovelace resource setup is needed**.

- **Sidebar Panel:** Open **Settings → Devices &amp; Services → Schedule Studio → Configure** and turn on **Show Schedule Studio in the sidebar**.
- **Dashboard Card:** Click **Add Card → Schedule Studio** and adjust options visually, or paste YAML:

```yaml
type: custom:schedule-studio-card
title: Schedule Studio
default_tab: schedules   # schedules | timeline | editor | settings
hide_settings: false
compact: false
```

---

## Integration Options

Configure via **Settings → Devices &amp; Services → Schedule Studio → Configure**:

| Option | Default | What it does |
| --- | --- | --- |
| **Show Schedule Studio in the sidebar** | `false` | Adds a dedicated **Schedule Studio** page to your Home Assistant sidebar. |
| **Expose per-schedule switch entities** | `true` | Creates a Home Assistant `switch` for each active schedule so you can toggle schedules from dashboards, automations, or voice assistants. |
| **Non-admin household permissions** | `full_edit` | Choose whether non-admin household members can create/edit schedules (`full_edit`) or only view, toggle, skip, and move runs (`toggle_skip_only`). Global settings, permanent purge, rescue clearing, and backups are always Admin-only. |
| **Shadow / Dry-Run Mode** | `false` | Runs your schedules in simulation only — logs what *would* happen without touching physical lights. Great for trying out a new setup safely. |

---

## Home Assistant Entities &amp; Services

Schedule Studio creates native Home Assistant entities and services so it fits naturally alongside your other automations:

- **Entities:**
  - `switch.schedule_studio_away_mode` — turn Away Mode on or off from geofencing, alarms, or dashboards (always available)
  - `switch.<schedule_name>` *(optional)* — enable or disable individual schedules
  - `sensor.schedule_studio_active_schedules` — number of active schedules (plus next run &amp; active fade attributes)
  - `sensor.schedule_studio_fade_rescue` — number of lamps waiting for Brightness Rescue
  - `binary_sensor.schedule_studio_conflicts` — turns `on` if any enabled schedules overlap on the same light
- **Services:**
  - `schedule_studio.run_schedule` — run a schedule's start or off action on demand
  - `schedule_studio.smooth_fade` — run a standalone perceptual smooth fade (`on` or `off`) on any lights or switches
  - `schedule_studio.skip_next` — skip the next run of a recurring schedule
  - `schedule_studio.override_next` — move the next run of a recurring schedule to a one-time start/off time
  - `schedule_studio.cancel_fade` — stop one or all running smooth fades
- **Bus Events:** `schedule_studio_triggered` and `schedule_studio_fade_completed`

---

<details>
<summary><strong>Bulb Compatibility &amp; Technical Notes</strong> (LIFX, Hue, WLED, Cloud Bulbs, TRIAC Dimmers)</summary>

<br />

- **LIFX / WiZ:** Smooth Fade OFF omits `transition` on the final turn-off call and enforces a `5s` off-dwell guard (*Rescue Off-Dwell* in **Settings → Advanced &amp; Diagnostics**) so post-off hardware state bounces don't falsely trigger Brightness Rescue.
- **Philips Hue / IKEA TRÅDFRI / Zigbee / Matter:** Native bulb Kelvin limits are read automatically. Hue Rooms/Zones and Home Assistant Light Groups are filtered out of the Device Picker so physical bulbs aren't commanded twice.
- **RGB / RGBW / RGBWW Strips (WLED, ESPHome, Shelly RGBW2, Hue Iris/Bloom):** Preserve exact colour modes (`rgbww_color`, `rgbw_color`, `rgb_color`, `xy_color`, `hs_color`, or `white`) across Fade-Out Brightness Rescue.
- **Cloud Rate-Limited Bulbs (e.g. Govee Cloud / Tuya Cloud):** If using Smooth Fade on cloud-polled bulbs with strict rate limits, increase **Fade Step Interval (s)** under **Settings → Advanced &amp; Diagnostics** (e.g. `15–30s`) or use **Instant**.
- **High-Floor TRIAC Dimmers:** If a dimmer's physical minimum brightness is above `15%`, increase **Override Tolerance (%)** under **Settings → Advanced &amp; Diagnostics** so the start of a Fade ON isn't mistaken for a manual adjustment.

</details>

<details>
<summary><strong>Development &amp; Testing</strong></summary>

<br />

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

</details>

---

## License

MIT — see [LICENSE](LICENSE). Bundled frontend library notices are listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
