"""Constants for the Schedule Studio integration."""

from __future__ import annotations

DOMAIN = "schedule_studio"
NAME = "Schedule Studio"
VERSION = "0.1.0"

# Options Flow keys
CONF_SHOW_SIDEBAR_PANEL = "show_sidebar_panel"
CONF_EXPOSE_SCHEDULE_SWITCHES = "expose_schedule_switches"
CONF_NON_ADMIN_ROLE = "non_admin_role"
CONF_SHADOW_MODE = "shadow_mode"

ROLE_FULL_EDIT = "full_edit"
ROLE_TOGGLE_SKIP_ONLY = "toggle_skip_only"
VALID_NON_ADMIN_ROLES = (ROLE_FULL_EDIT, ROLE_TOGGLE_SKIP_ONLY)

DEFAULT_SHOW_SIDEBAR_PANEL = False
DEFAULT_EXPOSE_SCHEDULE_SWITCHES = True
DEFAULT_NON_ADMIN_ROLE = ROLE_FULL_EDIT
DEFAULT_SHADOW_MODE = False

# Frontend static serving
FRONTEND_URL_BASE = "/schedule_studio_static"
FRONTEND_BUNDLE_FILENAME = "schedule-studio-card.js"
PANEL_URL_PATH = "schedule-studio"
PANEL_TITLE = "Schedule Studio"
PANEL_ICON = "mdi:calendar-clock"
PANEL_WEBCOMPONENT_NAME = "schedule-studio-panel"

# Storage
STORAGE_VERSION = 1
STORAGE_KEY = f"{DOMAIN}.store"

# Bus events
EVENT_TRIGGERED = f"{DOMAIN}_triggered"
EVENT_FADE_COMPLETED = f"{DOMAIN}_fade_completed"

# Schedule enums & defaults
WEEKDAYS: tuple[str, ...] = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
DAY_TO_INDEX: dict[str, int] = {day: idx for idx, day in enumerate(WEEKDAYS)}

TRIGGER_TIME = "time"
TRIGGER_SUNRISE = "sunrise"
TRIGGER_SUNSET = "sunset"
VALID_TRIGGER_TYPES: tuple[str, ...] = (TRIGGER_TIME, TRIGGER_SUNRISE, TRIGGER_SUNSET)

ACTION_ON = "on"
ACTION_OFF = "off"
VALID_ACTIONS: tuple[str, ...] = (ACTION_ON, ACTION_OFF)

FADE_FAST = "fast"
FADE_SLOW = "slow"
VALID_FADE_TYPES: tuple[str, ...] = (FADE_FAST, FADE_SLOW)

SKIP_MODE_NONE = ""
SKIP_MODE_CYCLE = "cycle"
SKIP_MODE_OFF_ONLY = "off_only"
VALID_SKIP_MODES: tuple[str, ...] = (SKIP_MODE_NONE, SKIP_MODE_CYCLE, SKIP_MODE_OFF_ONLY)

AWAY_STAY_SHORT = "short"
AWAY_STAY_NORMAL = "normal"
AWAY_STAY_LONG = "long"
VALID_AWAY_STAY_PRESETS: tuple[str, ...] = (AWAY_STAY_SHORT, AWAY_STAY_NORMAL, AWAY_STAY_LONG)
VALID_AWAY_WINDOWS: tuple[int, ...] = (15, 30, 45, 60)
AWAY_START_SUNSET = "sunset"
AWAY_START_TIME = "time"
VALID_AWAY_START_TYPES: tuple[str, ...] = (AWAY_START_SUNSET, AWAY_START_TIME)

# Hardware & timing defaults
MIN_KELVIN_BOUND = 1000
MAX_KELVIN_BOUND = 10000
DEFAULT_MIN_KELVIN = 2000
DEFAULT_MAX_KELVIN = 6500
DEFAULT_COLOR_TEMP = 3000
DEFAULT_BRIGHTNESS = 100
DEFAULT_FADE_DURATION = 5
MIN_FADE_DURATION = 0.25
MAX_FADE_DURATION = 60
FADE_KELVIN_OVERRIDE_TOLERANCE = 250
FADE_HS_OVERRIDE_TOLERANCE = 15.0
MIN_SUN_OFFSET = -180
MAX_SUN_OFFSET = 180
FALLBACK_SUNRISE_MIN = 7 * 60
FALLBACK_SUNSET_MIN = 18 * 60
FADE_IGNITION_TIMEOUT_SECONDS = 10.0
FADE_ON_GAMMA = 1.8
FADE_OFF_GAMMA = 1.6
MAX_RUN_LOG_ENTRIES = 50
