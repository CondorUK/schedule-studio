"""WebSocket API with authoritative backend permission enforcement."""

from __future__ import annotations

import copy
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from . import ScheduleStudioRuntime, add_domain_update_listener, get_runtime
from .const import DOMAIN, ROLE_FULL_EDIT
from .models import generate_schedule_id


def _is_admin(connection: websocket_api.ActiveConnection) -> bool:
    return bool(connection.user and connection.user.is_admin)


def _get_rt(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg_id: int,
    *,
    admin: bool = False,
    edit: bool = False,
) -> ScheduleStudioRuntime | None:
    """Resolve active runtime and enforce Admin / household edit permissions."""
    if admin and not _is_admin(connection):
        connection.send_error(
            msg_id, websocket_api.ERR_UNAUTHORIZED, "Admin privileges are required for this action"
        )
        return None
    rt = get_runtime(hass)
    if rt is None:
        connection.send_error(msg_id, websocket_api.ERR_NOT_FOUND, "Schedule Studio is not loaded")
        return None
    if edit and not (_is_admin(connection) or rt.non_admin_role == ROLE_FULL_EDIT):
        connection.send_error(
            msg_id,
            websocket_api.ERR_UNAUTHORIZED,
            "Your household role only permits toggling and skipping schedules",
        )
        return None
    return rt


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/get_state",
        vol.Optional("include_devices", default=True): bool,
    }
)
@callback
def ws_get_state(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return full Schedule Studio state snapshot for the authenticated user."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    connection.send_result(
        msg["id"],
        rt.build_state_payload(
            is_admin=_is_admin(connection),
            include_devices=msg["include_devices"],
        ),
    )


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Subscribe to live Schedule Studio state updates (survives Options Flow reloads)."""
    if _get_rt(hass, connection, msg["id"]) is None:
        return

    is_admin = _is_admin(connection)
    msg_id = msg["id"]

    def _push() -> None:
        if (live_rt := get_runtime(hass)) is not None:
            connection.send_event(msg_id, live_rt.build_state_payload(is_admin=is_admin))

    connection.subscriptions[msg_id] = add_domain_update_listener(hass, _push)
    connection.send_result(msg_id)
    _push()


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/upsert_schedule",
        vol.Required("schedule"): dict,
    }
)
@websocket_api.async_response
async def ws_upsert_schedule(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Create or update a schedule."""
    if (rt := _get_rt(hass, connection, msg["id"], edit=True)) is None:
        return
    saved = await rt.store.async_upsert_schedule(msg["schedule"])
    await rt.scheduler.async_recalculate()
    connection.send_result(msg["id"], {"schedule": saved})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/duplicate_schedule",
        vol.Required("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_duplicate_schedule(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Duplicate an existing schedule with a fresh ID."""
    if (rt := _get_rt(hass, connection, msg["id"], edit=True)) is None:
        return
    src = rt.store.get_schedule(msg["schedule_id"])
    if src is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    dup = copy.deepcopy(src)
    dup["id"] = generate_schedule_id()
    dup["name"] = f"{src['name']} (Copy)"
    dup["skip_date"] = ""
    dup["skip_mode"] = ""
    dup["next_override"] = None
    saved = await rt.store.async_upsert_schedule(dup)
    connection.send_result(msg["id"], {"schedule": saved})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/set_enabled",
        vol.Required("schedule_id"): str,
        vol.Required("enabled"): bool,
    }
)
@websocket_api.async_response
async def ws_set_enabled(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Enable or disable a schedule (permitted for all household roles)."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    try:
        updated = await rt.store.async_set_enabled(msg["schedule_id"], msg["enabled"])
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    connection.send_result(msg["id"], {"schedule": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/skip_next",
        vol.Required("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_skip_next(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Skip the next occurrence of a recurring schedule (permitted for all household roles)."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    try:
        updated = await rt.scheduler.async_skip_next(msg["schedule_id"])
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    except ValueError as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    connection.send_result(msg["id"], {"schedule": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/clear_skip",
        vol.Required("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_clear_skip(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Clear an active skip on a schedule (permitted for all household roles)."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    try:
        updated = await rt.store.async_clear_skip(msg["schedule_id"])
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    connection.send_result(msg["id"], {"schedule": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/override_next",
        vol.Required("schedule_id"): str,
        vol.Optional("start_time"): vol.Any(None, str),
        vol.Optional("off_time"): vol.Any(None, str),
        vol.Optional("for_date"): vol.Any(None, str),
    }
)
@websocket_api.async_response
async def ws_override_next(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Apply a one-time time override on a recurring schedule (all household roles)."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    try:
        updated = await rt.scheduler.async_override_next(
            msg["schedule_id"],
            start_time=msg.get("start_time"),
            off_time=msg.get("off_time"),
            for_date=msg.get("for_date"),
        )
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    except ValueError as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    connection.send_result(msg["id"], {"schedule": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/clear_override",
        vol.Required("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_clear_override(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Clear an active one-time time override on a schedule (all household roles)."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    try:
        updated = await rt.store.async_clear_override(msg["schedule_id"])
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    connection.send_result(msg["id"], {"schedule": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/soft_delete_schedule",
        vol.Required("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_soft_delete_schedule(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Soft-delete a schedule into deleted_schedules."""
    if (rt := _get_rt(hass, connection, msg["id"], edit=True)) is None:
        return
    try:
        deleted = await rt.store.async_soft_delete_schedule(msg["schedule_id"])
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    connection.send_result(msg["id"], {"schedule": deleted})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/restore_schedule",
        vol.Required("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_restore_schedule(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Restore a soft-deleted schedule (bumping past One-Off dates smartly)."""
    if (rt := _get_rt(hass, connection, msg["id"], edit=True)) is None:
        return
    try:
        restored = await rt.scheduler.async_restore_schedule(msg["schedule_id"])
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Deleted schedule not found")
        return
    connection.send_result(msg["id"], {"schedule": restored})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/run_schedule",
        vol.Required("schedule_id"): str,
        vol.Optional("leg", default="start"): vol.In(("start", "off")),
        vol.Optional("force_preview", default=False): bool,
    }
)
@websocket_api.async_response
async def ws_run_schedule(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Manually run or preview a schedule leg."""
    if (rt := _get_rt(hass, connection, msg["id"], edit=True)) is None:
        return
    try:
        await rt.scheduler.async_run_schedule(
            msg["schedule_id"],
            leg=msg["leg"],
            force_preview=msg["force_preview"],
        )
    except KeyError:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Schedule not found")
        return
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/cancel_fade",
        vol.Optional("fade_id"): str,
        vol.Optional("entity_id"): str,
    }
)
@callback
def ws_cancel_fade(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Cancel one or all active smooth fades."""
    if (rt := _get_rt(hass, connection, msg["id"], edit=True)) is None:
        return
    cancelled = rt.fade_engine.cancel_fade(
        fade_id=msg.get("fade_id"),
        entity_id=msg.get("entity_id"),
    )
    connection.send_result(msg["id"], {"cancelled": cancelled})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/purge_deleted",
        vol.Optional("schedule_id"): str,
    }
)
@websocket_api.async_response
async def ws_purge_deleted(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Admin-only: permanently purge one or all soft-deleted schedules."""
    if (rt := _get_rt(hass, connection, msg["id"], admin=True)) is None:
        return
    purged = await rt.store.async_purge_deleted(msg.get("schedule_id"))
    connection.send_result(msg["id"], {"purged": purged})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/update_settings",
        vol.Required("settings"): dict,
    }
)
@websocket_api.async_response
async def ws_update_settings(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Admin-only: update global Schedule Studio settings."""
    if (rt := _get_rt(hass, connection, msg["id"], admin=True)) is None:
        return
    updated = await rt.store.async_update_settings(msg["settings"])
    await rt.scheduler.away_sim.async_tick()
    connection.send_result(msg["id"], {"settings": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/set_away_mode",
        vol.Required("enabled"): bool,
    }
)
@websocket_api.async_response
async def ws_set_away_mode(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Toggle Away Mode on or off (permitted for all household roles)."""
    if (rt := _get_rt(hass, connection, msg["id"])) is None:
        return
    updated = await rt.scheduler.async_set_away_mode(msg["enabled"])
    connection.send_result(msg["id"], {"settings": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/clear_rescue",
        vol.Optional("entity_id"): str,
    }
)
@websocket_api.async_response
async def ws_clear_rescue(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Admin-only: clear one or all persisted fade-out rescue entries."""
    if (rt := _get_rt(hass, connection, msg["id"], admin=True)) is None:
        return
    eid = msg.get("entity_id")
    cleared = (
        (1 if await rt.rescue.async_clear_lamp(eid) else 0)
        if eid
        else await rt.rescue.async_clear_all()
    )
    connection.send_result(msg["id"], {"cleared": cleared})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/export_json"})
@callback
def ws_export_json(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Admin-only: export full Schedule Studio JSON backup."""
    if (rt := _get_rt(hass, connection, msg["id"], admin=True)) is None:
        return
    connection.send_result(msg["id"], {"backup": rt.store.export_json()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import_json",
        vol.Required("backup"): dict,
    }
)
@websocket_api.async_response
async def ws_import_json(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Admin-only: validate and import a Schedule Studio JSON backup."""
    if (rt := _get_rt(hass, connection, msg["id"], admin=True)) is None:
        return
    try:
        imported = await rt.store.async_import_json(msg["backup"])
    except ValueError as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    await rt.scheduler.async_recalculate()
    connection.send_result(msg["id"], {"imported_count": len(imported["schedules"])})


_ALL_COMMANDS = (
    ws_get_state,
    ws_subscribe,
    ws_upsert_schedule,
    ws_duplicate_schedule,
    ws_set_enabled,
    ws_skip_next,
    ws_clear_skip,
    ws_override_next,
    ws_clear_override,
    ws_soft_delete_schedule,
    ws_restore_schedule,
    ws_run_schedule,
    ws_cancel_fade,
    ws_purge_deleted,
    ws_update_settings,
    ws_set_away_mode,
    ws_clear_rescue,
    ws_export_json,
    ws_import_json,
)


def async_register_websocket_api(hass: HomeAssistant) -> None:
    """Register all Schedule Studio WebSocket commands."""
    for cmd in _ALL_COMMANDS:
        websocket_api.async_register_command(hass, cmd)
