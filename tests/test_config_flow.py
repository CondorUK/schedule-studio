"""Tests for Schedule Studio config flow and options flow."""

from __future__ import annotations

from homeassistant import config_entries
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType

from custom_components.schedule_studio.const import (
    CONF_EXPOSE_SCHEDULE_SWITCHES,
    CONF_NON_ADMIN_ROLE,
    CONF_SHADOW_MODE,
    CONF_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    ROLE_FULL_EDIT,
    ROLE_TOGGLE_SKIP_ONLY,
)


async def test_user_config_flow_creates_entry(hass: HomeAssistant) -> None:
    """Test zero-config setup creates a single Schedule Studio entry."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"

    result2 = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        {
            CONF_SHOW_SIDEBAR_PANEL: True,
            CONF_EXPOSE_SCHEDULE_SWITCHES: True,
            CONF_NON_ADMIN_ROLE: ROLE_FULL_EDIT,
        },
    )
    assert result2["type"] is FlowResultType.CREATE_ENTRY
    assert result2["title"] == "Schedule Studio"
    assert result2["options"][CONF_SHOW_SIDEBAR_PANEL] is True
    assert result2["options"][CONF_EXPOSE_SCHEDULE_SWITCHES] is True
    assert result2["options"][CONF_NON_ADMIN_ROLE] == ROLE_FULL_EDIT
    assert result2["options"][CONF_SHADOW_MODE] is False


async def test_single_instance_aborts_second_setup(hass: HomeAssistant) -> None:
    """Test Schedule Studio enforces a single integration instance."""
    first = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    await hass.config_entries.flow.async_configure(first["flow_id"], {})

    second = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert second["type"] is FlowResultType.ABORT
    assert second["reason"] == "already_configured"


async def test_options_flow_updates_options(hass: HomeAssistant) -> None:
    """Test updating Options Flow persists Shadow Mode and role changes."""
    init = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    created = await hass.config_entries.flow.async_configure(init["flow_id"], {})
    entry = created["result"]

    opt_init = await hass.config_entries.options.async_init(entry.entry_id)
    assert opt_init["type"] is FlowResultType.FORM

    opt_done = await hass.config_entries.options.async_configure(
        opt_init["flow_id"],
        {
            CONF_SHOW_SIDEBAR_PANEL: True,
            CONF_EXPOSE_SCHEDULE_SWITCHES: False,
            CONF_NON_ADMIN_ROLE: ROLE_TOGGLE_SKIP_ONLY,
            CONF_SHADOW_MODE: True,
        },
    )
    assert opt_done["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options[CONF_SHADOW_MODE] is True
    assert entry.options[CONF_NON_ADMIN_ROLE] == ROLE_TOGGLE_SKIP_ONLY
    assert entry.options[CONF_EXPOSE_SCHEDULE_SWITCHES] is False
