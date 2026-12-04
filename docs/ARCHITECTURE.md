# Schedule Studio — Architecture & v1.0 Specification

This document is the authoritative design and parity specification for **Schedule Studio** (`custom_components/schedule_studio`), a zero-YAML, HACS-ready Home Assistant Custom Integration with a bundled TypeScript + Lit Lovelace card (`custom:schedule-studio-card`) and optional native sidebar panel (`/schedule-studio`).

---

## 1. Locked-In Architectural Decisions

1. **Identity & Domain:** `Schedule Studio` (`domain: schedule_studio`, card: `custom:schedule-studio-card`, optional sidebar panel: `/schedule-studio`).
2. **All-in-One HACS Package:** Single HACS integration repository (`CondorUK/schedule-studio`, MIT license). Bundles and auto-serves `custom_components/schedule_studio/frontend/schedule-studio-card.js` via `StaticPathConfig` + `frontend.add_extra_js_url` (zero manual Lovelace resource config, zero second HACS install).
3. **Frontend Stack:** TypeScript + Lit 3 + Vite 6 (`frontend/`), compiling to a single prebuilt ES module committed at `custom_components/schedule_studio/frontend/schedule-studio-card.js`. CI verifies bundle freshness via `git diff --exit-code`.
4. **Card & Panel Modes (v1.0):** Full 4-tab Studio (`Schedules` | `Timeline` | `Editor` | `Settings`) with a visual Lovelace Card Editor (`default_tab`, `hide_settings`, `compact`), plus an optional native Sidebar Panel (`embed_iframe: false`) toggled in Options Flow.
5. **Multi-Home Device Discovery:** Dynamically groups devices by HA **Floor** (ordered by floor level), falling back cleanly to **Area** → **Unassigned** when Floors are absent.
   - **Lights:** All physical leaf `light.*` (excluding light groups where `attributes.entity_id` is present, and segment sub-entities containing `_segment_`). **Offline/`unavailable` lights remain visible** in the picker with clear badges (`Included · Offline` / `Offline · Tap to add`), while runtime execution safely skips unavailable entities.
   - **Switches / Smart Plugs:** Auto-includes `switch.*` with `device_class == "outlet"` (excluding `EntityCategory.CONFIG` / `DIAGNOSTIC` and `switch_as_x` wrapped lights whose `object_id` matches a `light.*`), with a Settings toggle *"Include all switches"*, a picker search bar, and a *Hidden Devices* opt-out list.
6. **HA Entities & Automation Hooks:**
   - Dynamic **per-schedule `switch` entities** (toggleable in Options Flow, default ON) under the Schedule Studio integration device, exposing `next_run`, `resolved_start_time`, `resolved_off_time`, `skip_active`, `entities`, and `is_one_off`. Soft-delete removes the entity; restore re-creates it with the same `unique_id`.
   - **3 Integration Entities:**
     - `sensor.schedule_studio_active_schedules` (count + attributes: `next_run`, `active_fades`, `run_log`)
     - `sensor.schedule_studio_fade_rescue` (count + `lamps` attribute)
     - `binary_sensor.schedule_studio_conflicts` (`on` when any enabled schedules overlap)
   - **Services:** `run_schedule` (supports `force_preview: true`), `smooth_fade`, `skip_next`, `cancel_fade`.
   - **Bus Events:** `schedule_studio_triggered`, `schedule_studio_fade_completed`.
7. **Household Permissions:** Configurable in Options Flow (`non_admin_role`):
   - `full_edit` *(default)*: Non-admins can view, create, edit, duplicate, toggle, skip, soft-delete, and restore schedules. **Permanent Purge**, **Global Settings**, **Clear Rescue**, and **JSON Export/Import** are **Admin-only** (`connection.user.is_admin`).
   - `toggle_skip_only`: Non-admins can only view, toggle, and skip; create/edit/delete/restore require Admin.
8. **Shadow / Dry-Run Mode:** Options Flow toggle (`shadow_mode`, default `False`). Logs matching ticks without controlling physical devices and pins an unmistakable amber banner in the Studio header whenever active so it can never silently silence production.
9. **Backup & Portability:** Admin-only **JSON Export / Import** in Settings (keeps the public integration 100% generic with zero instance-specific migration code inside the repo).
10. **HACS Release Path:** Private repo during build → flip public & tag `v1.0.0` as HACS Custom Repo (full CI + local `brand/` assets + screenshots) → soak-test → submit PRs to `home-assistant/brands` and `hacs/default`.

---

## 2. Persistence Schema (`STORAGE_VERSION = 1`)

Stored via `homeassistant.helpers.storage.Store` at `.storage/schedule_studio.store` (survives all HA restarts; never resets to defaults).

```json
{
  "schedules": [
    {
      "id": "sched_1764000000",
      "name": "Evening On — Whole House",
      "enabled": true,
      "is_one_off": false,
      "one_off_date": "",
      "skip_date": "",
      "skip_mode": "",
      "trigger_type": "sunset",
      "time": "16:30",
      "sun_offset": -15,
      "has_earliest": true,
      "earliest_time": "16:00",
      "has_latest": true,
      "latest_time": "20:30",
      "has_off_time": false,
      "off_trigger_type": "time",
      "off_time": "",
      "off_sun_offset": 0,
      "off_has_earliest": false,
      "off_earliest_time": "",
      "off_has_latest": false,
      "off_latest_time": "",
      "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      "action": "on",
      "fade_type": "slow",
      "fade_duration": 5,
      "brightness": 75,
      "color_preset": "warm",
      "color_temp": 3000,
      "include_already_on": true,
      "entities": ["light.living_room_lamp"]
    }
  ],
  "deleted_schedules": [],
  "settings": {
    "buckets": {
      "morning": "05:00",
      "afternoon": "12:00",
      "evening": "16:00",
      "night": "21:00"
    },
    "presets": {
      "cosy": 2500,
      "warm": 3000,
      "neutral": 4000,
      "daylight": 5000
    },
    "default_transition": 1,
    "enable_sun_triggers": true,
    "include_all_switches": false,
    "hidden_entities": [],
    "fade_rescue_enabled": true,
    "fade_step_seconds": 6,
    "fade_override_tolerance_pct": 15,
    "rescue_off_dwell_seconds": 5
  },
  "rescue_lamps": {},
  "run_log": []
}
```

*Reserved optional v1.1+ keys (accepted & preserved transparently without breaking v1.0):*
- On schedule: `areas`, `floors`, `exclude_entities`, `color_mode` (`"kelvin" | "rgb" | "scene"`), `rgb_color`, `scene_entity_id`, `conditions`.
- On settings: `global_times`.

---

## 3. Core Engine Specifications & Hardware Invariants

### A. Sun Trigger Resolution (`sun_utils.py`)
- Lock daily `sunrise` and `sunset` minutes once per local calendar day using `homeassistant.helpers.sun.get_astral_event_date(hass, SUN_EVENT_SUNRISE/SUNSET, target_date)` (fallback to `sun.sun` attributes, then `07:00` / `18:00`).
- Apply `sun_offset` clamped to `[-180, +180]` minutes, clamp total minutes to `[0, 1439]`.
- Apply optional `Not Before` (`earliest_time`) and `Not After` (`latest_time`) clamps:
  - If both are enabled and `earliest > latest`, ignore both clamps and return an explicit warning flag for the UI.
- When `settings.enable_sun_triggers` is `false`, UI hides sun controls cleanly while existing sun schedules still resolve safely.

### B. Conflict Detection (`conflicts.py`)
- Represent every enabled schedule leg (`On`/`Off` and paired `Auto-Off`) as minute intervals on the weekly ring `0..10079` (`dow_index * 1440 + start_min` to `+ fade_duration` if `fade_type == "slow"` and at least one shared/targeted entity is dimmable; else `dur = 0` point interval).
- Split intervals wrapping past `10079` (`Sun 23:59 → Mon 00:xx`) into `[s, 10079]` + `[0, e - 10080]`.
- Overnight paired `Auto-Off` (`off_min < start_min`) shifts each weekday by `+1` day (and `one_off_date + 1 day` for One-Offs).
- Two One-Off legs on different dates never conflict (`o1 and o2 and o1 != o2`).
- Check both **self-conflict** (Start fade overlapping own Auto-Off) and **pairwise conflicts** across all enabled schedules sharing ≥1 entity.

### C. Skip Next Run (`skip_utils.py`)
- Applies only to **enabled recurring** schedules (never disabled or One-Off).
- Smart target calculation:
  - If paired On→Off is currently **mid-cycle** (same-day `start <= now < off` on a scheduled day, or overnight `now >= start` on a scheduled day, or overnight `now < off` when yesterday was scheduled): targets `skip_mode = "off_only"` on the Auto-Off leg's calendar date.
  - Otherwise: finds the next scheduled weekday occurrence `(d=0..7)` strictly ahead of `now`, setting `skip_mode = "cycle"` on that start date (which skips both Start and its paired Auto-Off leg).
- Survives restarts; auto-clears once the skipped cycle finishes; disabling a schedule clears any active skip; saving a schedule preserves an active skip only if still enabled recurring, same `days`, and (if `off_only`) still has Auto-Off.

### D. Perceptual Smooth Fade Engine (`fade_engine.py`)
- Managed via per-schedule / per-call `asyncio.Task`s with **per-lamp fade hand-off** (starting a new fade targeting lamp `X` removes `X` from any older running fade task so two fades never fight).
- **Capability routing per entity (skip `unavailable`/`unknown` safely):**
  - `switch.*` → instant `switch.turn_on` / `switch.turn_off`.
  - Non-dimmable `light.*` (`supported_color_modes == ["onoff"]`) → instant `light.turn_on` / `light.turn_off` with **no** `brightness_pct` or `color_temp_kelvin`.
  - Brightness-only dimmable `light.*` (no `color_temp` in `supported_color_modes`) → fade brightness cleanly **without** sending `color_temp_kelvin`.
  - Colour-temp dimmable `light.*` → fade brightness + clamp `color_temp_kelvin` to `[min_color_temp_kelvin, max_color_temp_kelvin]` (default `[2000, 6500]`).
- **Fade ON (`duration_minutes` 1..30, `step_seconds` default 6):**
  - Off lamps start gently at `brightness_pct: 1` (with clamped Kelvin + `transition: 2`), wait up to `10s` for at least one to report `on`, then ramp via perceptual gamma `1.8`: `next_pct = round(1 + (target_pct - 1) * (i / N) ** 1.8)`.
  - Already-on lamps (when `include_already_on=True`) snapshot starting brightness & Kelvin and glide linearly to target brightness & clamped Kelvin.
  - Manual override guard: drops any lamp turned `off` or brightened more than `+tolerance` (`15%`) above curve (or deviated `> tolerance` for gliding lamps); aborts immediately if zero active lamps remain.
- **Fade OFF (gamma `1.6`):**
  - Snapshots `t = 0` pre-fade `brightness_pct` + `color_temp_kelvin` (or `hs_color`) of every currently-`on` dimmable lamp into `FadeRescueManager` BEFORE stepping down.
  - Steps down via `max(1, round(start_pct * (1 - i / N) ** 1.6))` with `transition: step_seconds`.
  - Drops any lamp manually brightened `> exp_prev + tolerance` and immediately clears its rescue snapshot.
  - Mid-fade manual `off` preserves the original `t = 0` rescue snapshot.
  - **CRITICAL HARDWARE INVARIANT (LIFX UDP Bounce Fix):** On the final step (`i == total_steps`), call `light.turn_off` **WITHOUT `transition`** so bulbs already at `1%` do not bounce back `on` 38ms later.

### E. Fade-Out Brightness Rescue (`rescue.py`)
- Persisted in `.storage/schedule_studio.store` (`rescue_lamps`).
- Watches `EVENT_STATE_CHANGED` for rescued `light.*` entities transitioning `off → on`:
  - **CRITICAL HARDWARE INVARIANT:** Enforces `>= rescue_off_dwell_seconds` (default `5s`) elapsed since `old_state.last_changed` so post-fade-off hardware poll bounces (e.g. LIFX 38ms bounce) are ignored!
  - Clears the lamp from `rescue_lamps` immediately (one-shot), then calls `light.turn_on` with saved `brightness_pct` + safely clamped `color_temp_kelvin` (or `hs_color`) and `transition: 1`.
- Watches `EVENT_CALL_SERVICE` (`light.turn_on` / `light.toggle`) for any explicit brightness/colour/effect/profile kwargs targeting a rescued `off` lamp (expanding groups, areas, floors, labels via HA registries) and clears its rescue entry so explicit commands are never overwritten.

### F. Scheduler Execution & One-Off Lifecycle (`scheduler.py`)
- Fires cleanly on each minute boundary via `async_track_time_change(hass, ..., second=0)` + daily recalculation at `00:01` (and immediately on HA startup / schedule mutation).
- **CRITICAL INVARIANT (No Async Race):** For One-Off schedules finishing their last leg, **await** execution dispatch (`_async_dispatch_leg`) BEFORE retiring the One-Off into `deleted_schedules` with label `Completed <d Mon HH:MM>`.
- Expired missed One-Off sweep retires past-due One-Offs (`one_off_date < yesterday` if overnight paired, else `< today`) into `deleted_schedules` as `Expired <d Mon HH:MM>`.
- Restoring a past One-Off bumps `one_off_date` smartly to `Today` (if resolved start time is still ahead) else `Tomorrow`, and enables it.

---

## 4. UI / UX Design System Requirements (`frontend/`)

- Native Home Assistant theme CSS variables (`--card-background-color`, `--primary-text-color`, `--divider-color`, `--rgb-*`) — works seamlessly in both Dark and Light themes, zero `card-mod` needed.
- **Responsive parity:** Verified on both desktop and mobile (`390px` viewport).
- **Editor 3-Card Flow:** `Basics`, `Timing & Repeat`, `Lighting & Fade` + floor/area-grouped **Device Picker** beside it on desktop (stacked on mobile).
- **Consistent Active Chips:** Translucent fill `rgba(var(--rgb-<color>), 0.20)` + border `0.58` + coloured icon; single-row `M T W T F S S` day pills (no orphan `5+2` wraps).
- **Rainbow Kelvin Sliders:** Warm-to-cool gradient track (`2000K–6500K`) on both the Editor custom Kelvin slider and the 4 Settings preset sliders.
- **Schedules Tab:** Time-of-Day buckets (`Morning`, `Afternoon`, `Evening`, `Bedtime`), Kelvin-tinted circular icon badges (tap icon to toggle enabled), tap row to edit, compact `48px` right-side Skip Next button with confirmation modal, collapsible **Deleted Automations** drawer (Restore for permitted users, Permanent Purge hidden for non-admins), collapsible **Recent Run Log**, and auto-hiding amber **Conflict** & **Shadow Mode** banners.

---

## 5. Build & Launch Roadmap

- **Phase 0 (Done):** Standalone git repo (`CondorUK/schedule-studio`), Python `.venv` (`pytest-homeassistant-custom-component` + `ruff`), TypeScript+Lit+Vite build, Docker dev HA config (`http://localhost:8124`), green GitHub Actions CI (`Python Lint & Pytest`, `Frontend TypeCheck & Bundle`, `Hassfest`).
- **Phase 1 (Next):** Python core engine (`models.py`, `store.py`, `sun_utils.py`, `conflicts.py`, `skip_utils.py`, `discovery.py`, `fade_engine.py`, `rescue.py`, `scheduler.py`) + comprehensive `pytest` suite.
- **Phase 2:** HA integration surface (`__init__.py`, `config_flow.py`, `websocket_api.py`, `switch.py`, `sensor.py`, `binary_sensor.py`, `diagnostics.py`, `services.yaml`, `strings.json`) + integration tests.
- **Phase 3:** Full TypeScript + Lit 3 frontend (`<schedule-studio-card>`, `<schedule-studio-panel>`, `<schedule-studio-card-editor>`) + live Chrome desktop & `390px` mobile QA against local Docker dev HA (`http://localhost:8124`).
- **Phase 4:** Standalone legacy YAML migration script (kept outside this repo), deploy via `scripts/deploy_to_ha.sh`, 24h Shadow Mode soak test, then cut over & retire legacy YAML.
- **Phase 5:** Brand icons (`brand/`), screenshots & README polish, flip GitHub repo public, tag `v1.0.0`, submit PRs to `home-assistant/brands` and `hacs/default`.
