"""Config flow and Options flow for Schedule Studio."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    BooleanSelector,
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)

from .const import (
    CONF_EXPOSE_SCHEDULE_SWITCHES,
    CONF_NON_ADMIN_ROLE,
    CONF_SHADOW_MODE,
    CONF_SHOW_SIDEBAR_PANEL,
    DEFAULT_EXPOSE_SCHEDULE_SWITCHES,
    DEFAULT_NON_ADMIN_ROLE,
    DEFAULT_SHADOW_MODE,
    DEFAULT_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    NAME,
    ROLE_FULL_EDIT,
    ROLE_TOGGLE_SKIP_ONLY,
)


class ScheduleStudioConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a single-instance config flow for Schedule Studio."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Handle the initial zero-config setup step."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        if user_input is not None:
            return self.async_create_entry(
                title=NAME,
                data={},
                options={
                    CONF_SHOW_SIDEBAR_PANEL: user_input.get(
                        CONF_SHOW_SIDEBAR_PANEL, DEFAULT_SHOW_SIDEBAR_PANEL
                    ),
                    CONF_EXPOSE_SCHEDULE_SWITCHES: user_input.get(
                        CONF_EXPOSE_SCHEDULE_SWITCHES, DEFAULT_EXPOSE_SCHEDULE_SWITCHES
                    ),
                    CONF_NON_ADMIN_ROLE: user_input.get(
                        CONF_NON_ADMIN_ROLE, DEFAULT_NON_ADMIN_ROLE
                    ),
                    CONF_SHADOW_MODE: DEFAULT_SHADOW_MODE,
                },
            )

        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_SHOW_SIDEBAR_PANEL, default=DEFAULT_SHOW_SIDEBAR_PANEL
                ): BooleanSelector(),
                vol.Optional(
                    CONF_EXPOSE_SCHEDULE_SWITCHES, default=DEFAULT_EXPOSE_SCHEDULE_SWITCHES
                ): BooleanSelector(),
                vol.Optional(CONF_NON_ADMIN_ROLE, default=DEFAULT_NON_ADMIN_ROLE): SelectSelector(
                    SelectSelectorConfig(
                        options=[
                            SelectOptionDict(
                                value=ROLE_FULL_EDIT,
                                label="Full Schedule Editing (Permanent Purge & Settings Admin-only)",
                            ),
                            SelectOptionDict(
                                value=ROLE_TOGGLE_SKIP_ONLY,
                                label="Toggle & Skip Only (Editing requires Admin)",
                            ),
                        ],
                        mode=SelectSelectorMode.DROPDOWN,
                    )
                ),
            }
        )
        return self.async_show_form(step_id="user", data_schema=schema)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Return the Options flow handler."""
        return ScheduleStudioOptionsFlow()


class ScheduleStudioOptionsFlow(OptionsFlow):
    """Handle Schedule Studio options."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manage Schedule Studio options."""
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        opts = self.config_entry.options
        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_SHOW_SIDEBAR_PANEL,
                    default=opts.get(CONF_SHOW_SIDEBAR_PANEL, DEFAULT_SHOW_SIDEBAR_PANEL),
                ): BooleanSelector(),
                vol.Optional(
                    CONF_EXPOSE_SCHEDULE_SWITCHES,
                    default=opts.get(
                        CONF_EXPOSE_SCHEDULE_SWITCHES, DEFAULT_EXPOSE_SCHEDULE_SWITCHES
                    ),
                ): BooleanSelector(),
                vol.Optional(
                    CONF_NON_ADMIN_ROLE,
                    default=opts.get(CONF_NON_ADMIN_ROLE, DEFAULT_NON_ADMIN_ROLE),
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=[
                            SelectOptionDict(
                                value=ROLE_FULL_EDIT,
                                label="Full Schedule Editing (Permanent Purge & Settings Admin-only)",
                            ),
                            SelectOptionDict(
                                value=ROLE_TOGGLE_SKIP_ONLY,
                                label="Toggle & Skip Only (Editing requires Admin)",
                            ),
                        ],
                        mode=SelectSelectorMode.DROPDOWN,
                    )
                ),
                vol.Optional(
                    CONF_SHADOW_MODE,
                    default=opts.get(CONF_SHADOW_MODE, DEFAULT_SHADOW_MODE),
                ): BooleanSelector(),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
