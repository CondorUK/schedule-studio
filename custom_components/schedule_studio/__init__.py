"""Schedule Studio integration for Home Assistant."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import (
    CONF_SHOW_SIDEBAR_PANEL,
    DEFAULT_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    FRONTEND_BUNDLE_FILENAME,
    FRONTEND_URL_BASE,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    PANEL_WEBCOMPONENT_NAME,
    VERSION,
)

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
_DATA_FRONTEND_REGISTERED = "frontend_registered"
_DATA_PANEL_REGISTERED = "panel_registered"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the Schedule Studio component."""
    hass.data.setdefault(DOMAIN, {})
    return True


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve and auto-register the bundled Schedule Studio card JS once."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if domain_data.get(_DATA_FRONTEND_REGISTERED):
        return

    if getattr(hass, "http", None) is None:
        return

    bundle_path = Path(__file__).parent / "frontend" / FRONTEND_BUNDLE_FILENAME
    if not bundle_path.is_file():
        _LOGGER.warning("Schedule Studio frontend bundle missing at %s", bundle_path)
        return

    static_url = f"{FRONTEND_URL_BASE}/{FRONTEND_BUNDLE_FILENAME}"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(static_url, str(bundle_path), cache_headers=False)]
    )
    frontend.add_extra_js_url(hass, f"{static_url}?v={VERSION}")
    domain_data[_DATA_FRONTEND_REGISTERED] = True


async def _async_sync_sidebar_panel(hass: HomeAssistant, show_panel: bool) -> None:
    """Register or remove the optional native sidebar panel."""
    if getattr(hass, "http", None) is None or "frontend" not in hass.config.components:
        return

    domain_data = hass.data.setdefault(DOMAIN, {})
    is_registered = bool(domain_data.get(_DATA_PANEL_REGISTERED))

    if show_panel and not is_registered:
        module_url = f"{FRONTEND_URL_BASE}/{FRONTEND_BUNDLE_FILENAME}?v={VERSION}"
        await panel_custom.async_register_panel(
            hass,
            frontend_url_path=PANEL_URL_PATH,
            webcomponent_name=PANEL_WEBCOMPONENT_NAME,
            sidebar_title=PANEL_TITLE,
            sidebar_icon=PANEL_ICON,
            module_url=module_url,
            require_admin=False,
            embed_iframe=False,
        )
        domain_data[_DATA_PANEL_REGISTERED] = True
    elif not show_panel and is_registered:
        frontend.async_remove_panel(hass, PANEL_URL_PATH)
        domain_data[_DATA_PANEL_REGISTERED] = False


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Schedule Studio from a config entry."""
    hass.data.setdefault(DOMAIN, {})
    await _async_register_frontend(hass)

    show_panel = entry.options.get(CONF_SHOW_SIDEBAR_PANEL, DEFAULT_SHOW_SIDEBAR_PANEL)
    await _async_sync_sidebar_panel(hass, show_panel)

    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    return True


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload Schedule Studio when options change."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a Schedule Studio config entry."""
    await _async_sync_sidebar_panel(hass, False)
    return True
