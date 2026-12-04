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
