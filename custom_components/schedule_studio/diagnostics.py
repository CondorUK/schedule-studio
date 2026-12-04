"""Diagnostics support for Schedule Studio."""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

from . import ScheduleStudioConfigEntry


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant,
    entry: ScheduleStudioConfigEntry,
) -> dict[str, Any]:
    """Return diagnostics snapshot for a Schedule Studio config entry."""
    return entry.runtime_data.build_state_payload(is_admin=True, include_devices=False)
