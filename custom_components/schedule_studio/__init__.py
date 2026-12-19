"""Schedule Studio integration for Home Assistant."""

from __future__ import annotations

import hashlib
import logging
from collections.abc import Callable, Mapping
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STOP, Platform
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, ServiceCall
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.typing import ConfigType
from homeassistant.util import dt as dt_util

from .away_mode import resolve_effective_schedule_times
from .conflicts import detect_conflicts
from .const import (
    ACTION_ON,
    CONF_EXPOSE_SCHEDULE_SWITCHES,
    CONF_NON_ADMIN_ROLE,
    CONF_SHADOW_MODE,
    CONF_SHOW_SIDEBAR_PANEL,
    DEFAULT_EXPOSE_SCHEDULE_SWITCHES,
    DEFAULT_FADE_DURATION,
    DEFAULT_NON_ADMIN_ROLE,
    DEFAULT_SHADOW_MODE,
    DEFAULT_SHOW_SIDEBAR_PANEL,
    DOMAIN,
    FRONTEND_BUNDLE_FILENAME,
    FRONTEND_URL_BASE,
    MAX_FADE_DURATION,
    MAX_KELVIN_BOUND,
    MIN_FADE_DURATION,
    MIN_KELVIN_BOUND,
    NAME,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    PANEL_WEBCOMPONENT_NAME,
    ROLE_FULL_EDIT,
    VALID_ACTIONS,
    VERSION,
)
from .discovery import async_discover_devices, resolve_schedule_entities
from .fade_engine import FadeEngine
from .models import format_hhmm
from .rescue import FadeRescueManager
from .scheduler import ScheduleStudioScheduler
from .store import ScheduleStore

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS: tuple[Platform, ...] = (Platform.SWITCH, Platform.SENSOR, Platform.BINARY_SENSOR)

_DATA_FRONTEND_REGISTERED = "frontend_registered"
_DATA_FRONTEND_TAG = "frontend_tag"
_DATA_PANEL_REGISTERED = "panel_registered"
_DATA_WS_REGISTERED = "ws_registered"
_DATA_RUNTIME = "runtime"
_DATA_LISTENERS = "listeners"

SERVICE_RUN_SCHEDULE = "run_schedule"
SERVICE_SMOOTH_FADE = "smooth_fade"
SERVICE_SKIP_NEXT = "skip_next"
SERVICE_OVERRIDE_NEXT = "override_next"
SERVICE_CANCEL_FADE = "cancel_fade"
_ALL_SERVICES = (
    SERVICE_RUN_SCHEDULE,
    SERVICE_SMOOTH_FADE,
    SERVICE_SKIP_NEXT,
    SERVICE_OVERRIDE_NEXT,
    SERVICE_CANCEL_FADE,
)

SCHEMA_RUN_SCHEDULE = vol.Schema(
    {
        vol.Required("schedule_id"): cv.string,
        vol.Optional("leg", default="start"): vol.In(("start", "off")),
        vol.Optional("force_preview", default=False): cv.boolean,
    }
)
SCHEMA_SMOOTH_FADE = vol.Schema(
    {
        vol.Required("entities"): vol.All(cv.ensure_list, [cv.entity_id]),
        vol.Optional("direction", default=ACTION_ON): vol.In(VALID_ACTIONS),
        vol.Optional("duration_minutes", default=DEFAULT_FADE_DURATION): vol.All(
            vol.Coerce(float), vol.Range(min=MIN_FADE_DURATION, max=MAX_FADE_DURATION)
        ),
        vol.Optional("brightness", default=100): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=100)
        ),
        vol.Optional("color_temp_kelvin"): vol.All(
            vol.Coerce(int), vol.Range(min=MIN_KELVIN_BOUND, max=MAX_KELVIN_BOUND)
        ),
        vol.Optional("include_already_on", default=True): cv.boolean,
    }
)
SCHEMA_SKIP_NEXT = vol.Schema({vol.Required("schedule_id"): cv.string})
SCHEMA_OVERRIDE_NEXT = vol.Schema(
    {
        vol.Required("schedule_id"): cv.string,
        vol.Optional("start_time"): cv.string,
        vol.Optional("off_time"): cv.string,
    }
)
SCHEMA_CANCEL_FADE = vol.Schema(
    {
        vol.Optional("fade_id"): cv.string,
        vol.Optional("entity_id"): cv.entity_id,
    }
)


@dataclass
class ScheduleStudioRuntime:
    """Live runtime container attached to the active Schedule Studio config entry."""

    hass: HomeAssistant
    entry: ConfigEntry
    store: ScheduleStore
    rescue: FadeRescueManager
    fade_engine: FadeEngine
    scheduler: ScheduleStudioScheduler
    _broadcast_cache: dict[str, Any] | None = field(default=None, init=False, repr=False)

    @property
    def device_info(self) -> DeviceInfo:
        """Return shared integration DeviceInfo for all Schedule Studio entities."""
        return DeviceInfo(
            identifiers={(DOMAIN, self.entry.entry_id)},
            name=NAME,
            manufacturer=NAME,
            model="Lighting & Smart Plug Scheduler",
            sw_version=VERSION,
            entry_type=DeviceEntryType.SERVICE,
        )

    @property
    def shadow_mode(self) -> bool:
        """Return True if Shadow / Dry-Run Mode is enabled in Options Flow."""
        return bool(self.entry.options.get(CONF_SHADOW_MODE, DEFAULT_SHADOW_MODE))

    @property
    def non_admin_role(self) -> str:
        """Return configured non-admin household permission role."""
        return str(self.entry.options.get(CONF_NON_ADMIN_ROLE, DEFAULT_NON_ADMIN_ROLE))

    @property
    def expose_schedule_switches(self) -> bool:
        """Return True if per-schedule switch entities should be created."""
        return bool(
            self.entry.options.get(CONF_EXPOSE_SCHEDULE_SWITCHES, DEFAULT_EXPOSE_SCHEDULE_SWITCHES)
        )

    @property
    def show_sidebar_panel(self) -> bool:
        """Return True if the optional native sidebar panel is enabled."""
        return bool(self.entry.options.get(CONF_SHOW_SIDEBAR_PANEL, DEFAULT_SHOW_SIDEBAR_PANEL))

    def add_update_listener(self, listener: Callable[[], None]) -> CALLBACK_TYPE:
        """Register a listener invoked on store, fade, or daily-refresh changes."""
        return add_domain_update_listener(self.hass, listener)

    def notify_update(self) -> None:
        """Notify all domain-level listeners (entities + reload-surviving WS subscribers)."""
        notify_domain_update(self.hass)

    async def async_stop(self) -> None:
        """Stop scheduler, rescue listeners, and active fade tasks."""
        self.scheduler.async_stop()
        self.rescue.async_stop()
        await self.fade_engine.async_stop()

    def get_discovery(self) -> dict[str, Any]:
        """Return device discovery, reusing a per-broadcast snapshot when available."""
        if self._broadcast_cache is not None and "discovery" in self._broadcast_cache:
            return self._broadcast_cache["discovery"]
        discovery = async_discover_devices(self.hass, self.store.settings)
        if self._broadcast_cache is not None:
            self._broadcast_cache["discovery"] = discovery
        return discovery

    def get_conflicts(self, *, ref_date: Any = None) -> list[dict[str, Any]]:
        """Return schedule conflicts, reusing a per-broadcast snapshot when available."""
        target_date = ref_date or dt_util.now().date()
        cache_key = f"conflicts:{target_date.isoformat()}"
        if self._broadcast_cache is not None and cache_key in self._broadcast_cache:
            return self._broadcast_cache[cache_key]
        conflicts = detect_conflicts(
            self.hass,
            self.store.schedules,
            ref_date=target_date,
            sun_cache=self.scheduler.sun_cache,
            settings=self.store.settings,
            discovered_devices=self.get_discovery()["devices"],
        )
        if self._broadcast_cache is not None:
            self._broadcast_cache[cache_key] = conflicts
        return conflicts

    def build_schedule_meta(
        self,
        schedule: Mapping[str, Any],
        *,
        now: datetime | None = None,
        discovered_devices: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        """Compute resolved start/off times, clamp warning, next_run, and resolved entities."""
        now_local = dt_util.as_local(now or dt_util.now())
        today = now_local.date()
        start_res, off_res, start_jit, off_jit = resolve_effective_schedule_times(
            self.hass, schedule, today, self.store.settings, self.scheduler.sun_cache
        )
        nxt = self.scheduler.get_schedule_next_run(schedule, now=now_local)
        devices = (
            discovered_devices
            if discovered_devices is not None
            else self.get_discovery()["devices"]
        )
        resolved_entities = resolve_schedule_entities(
            self.hass,
            schedule,
            self.store.settings,
            discovered_devices=devices,
        )
        return {
            "resolved_start_time": start_res.hhmm,
            "resolved_off_time": off_res.hhmm if off_res is not None else None,
            "away_jitter_start_min": start_jit,
            "away_jitter_off_min": off_jit,
            "clamp_warning": bool(
                start_res.clamp_warning or (off_res is not None and off_res.clamp_warning)
            ),
            "next_run": nxt[0].isoformat() if nxt is not None else None,
            "next_run_leg": nxt[1] if nxt is not None else None,
            "skip_active": bool(schedule.get("skip_date") and schedule.get("skip_mode")),
            "override_active": bool(schedule.get("next_override")),
            "resolved_entities": resolved_entities,
        }

    def _build_base_state_payload(self) -> dict[str, Any]:
        if self._broadcast_cache is not None and "base_payload" in self._broadcast_cache:
            return self._broadcast_cache["base_payload"]
        now_local = dt_util.now()
        today = now_local.date()
        sun_times = self.scheduler.sun_cache.get_sun_times(self.hass, today)
        sun_times_by_date: dict[str, dict[str, str]] = {}
        for offset in range(-1, 7):
            day = today + timedelta(days=offset)
            day_sun = self.scheduler.sun_cache.get_sun_times(self.hass, day)
            sun_times_by_date[day.isoformat()] = {
                "sunrise": format_hhmm(day_sun.sunrise_min),
                "sunset": format_hhmm(day_sun.sunset_min),
            }
        discovery = self.get_discovery()
        discovered_devices = discovery["devices"]
        conflicts = self.get_conflicts(ref_date=today)
        enriched_schedules = [
            {
                **sched,
                **self.build_schedule_meta(
                    sched, now=now_local, discovered_devices=discovered_devices
                ),
            }
            for sched in self.store.schedules
        ]
        base: dict[str, Any] = {
            "schedules": enriched_schedules,
            "deleted_schedules": list(self.store.deleted_schedules),
            "settings": dict(self.store.settings),
            "rescue_lamps": dict(self.store.rescue_lamps),
            "run_log": list(self.store.run_log),
            "conflicts": conflicts,
            "active_fades": self.fade_engine.active_fades,
            "away_sim_active_entities": self.scheduler.away_sim.active_entities,
            "next_run": self.scheduler.get_global_next_run(now=now_local),
            "sun_times": {
                "date": today.isoformat(),
                "sunrise": format_hhmm(sun_times.sunrise_min),
                "sunset": format_hhmm(sun_times.sunset_min),
                "source": sun_times.source,
            },
            "sun_times_by_date": sun_times_by_date,
            "options": {
                CONF_SHADOW_MODE: self.shadow_mode,
                CONF_NON_ADMIN_ROLE: self.non_admin_role,
                CONF_EXPOSE_SCHEDULE_SWITCHES: self.expose_schedule_switches,
                CONF_SHOW_SIDEBAR_PANEL: self.show_sidebar_panel,
            },
            "devices": discovery,
        }
        if self._broadcast_cache is not None:
            self._broadcast_cache["base_payload"] = base
        return base

    def build_state_payload(
        self, *, is_admin: bool, include_devices: bool = True
    ) -> dict[str, Any]:
        """Build the full JSON snapshot consumed by the WebSocket API and diagnostics."""
        base = self._build_base_state_payload()
        can_edit = is_admin or self.non_admin_role == ROLE_FULL_EDIT
        payload: dict[str, Any] = {
            **base,
            "permissions": {
                "is_admin": is_admin,
                "can_edit": can_edit,
                "can_admin_actions": is_admin,
            },
        }
        if not include_devices:
            payload.pop("devices", None)
        return payload


type ScheduleStudioConfigEntry = ConfigEntry[ScheduleStudioRuntime]


def get_runtime(hass: HomeAssistant) -> ScheduleStudioRuntime | None:
    """Return the active ScheduleStudioRuntime if loaded."""
    return hass.data.get(DOMAIN, {}).get(_DATA_RUNTIME)


def add_domain_update_listener(hass: HomeAssistant, listener: Callable[[], None]) -> CALLBACK_TYPE:
    """Register a domain-level listener that survives Options Flow entry reloads."""
    listeners: list[Callable[[], None]] = hass.data.setdefault(DOMAIN, {}).setdefault(
        _DATA_LISTENERS, []
    )
    listeners.append(listener)

    def _remove() -> None:
        if listener in listeners:
            listeners.remove(listener)

    return _remove


def notify_domain_update(hass: HomeAssistant) -> None:
    """Notify all domain-level listeners, sharing one discovery/conflict cache per broadcast."""
    listeners: list[Callable[[], None]] = hass.data.get(DOMAIN, {}).get(_DATA_LISTENERS, [])
    rt = get_runtime(hass)
    if rt is not None and rt._broadcast_cache is None:
        rt._broadcast_cache = {}
        try:
            for listener in list(listeners):
                listener()
        finally:
            rt._broadcast_cache = None
    else:
        for listener in list(listeners):
            listener()


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Set up the Schedule Studio component."""
    hass.data.setdefault(DOMAIN, {})
    return True


def _compute_bundle_tag(bundle_path: Path) -> str:
    """Return a deterministic cache-busting tag '<VERSION>-<sha256[:8]>' for the JS bundle."""
    try:
        digest = hashlib.sha256(bundle_path.read_bytes()).hexdigest()[:8]
        return f"{VERSION}-{digest}"
    except OSError:
        return VERSION


async def _async_get_frontend_tag(hass: HomeAssistant, bundle_path: Path) -> str:
    """Compute and cache the bundle cache-busting tag in hass.data."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    tag: str | None = domain_data.get(_DATA_FRONTEND_TAG)
    if tag is None:
        tag = await hass.async_add_executor_job(_compute_bundle_tag, bundle_path)
        domain_data[_DATA_FRONTEND_TAG] = tag
    return tag


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve and auto-register the bundled Schedule Studio card JS once."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    if (
        domain_data.get(_DATA_FRONTEND_REGISTERED)
        or getattr(hass, "http", None) is None
        or "frontend" not in hass.config.components
    ):
        return

    bundle_path = Path(__file__).parent / "frontend" / FRONTEND_BUNDLE_FILENAME
    if not bundle_path.is_file():
        _LOGGER.warning("Schedule Studio frontend bundle missing at %s", bundle_path)
        return

    tag = await _async_get_frontend_tag(hass, bundle_path)
    static_url = f"{FRONTEND_URL_BASE}/{FRONTEND_BUNDLE_FILENAME}"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(static_url, str(bundle_path), cache_headers=False)]
    )
    frontend.add_extra_js_url(hass, f"{static_url}?v={tag}")
    domain_data[_DATA_FRONTEND_REGISTERED] = True


async def _async_sync_sidebar_panel(hass: HomeAssistant, show_panel: bool) -> None:
    """Register or remove the optional native sidebar panel."""
    if getattr(hass, "http", None) is None or "frontend" not in hass.config.components:
        return

    domain_data = hass.data.setdefault(DOMAIN, {})
    is_registered = bool(domain_data.get(_DATA_PANEL_REGISTERED))

    if show_panel and not is_registered:
        bundle_path = Path(__file__).parent / "frontend" / FRONTEND_BUNDLE_FILENAME
        tag = await _async_get_frontend_tag(hass, bundle_path)
        module_url = f"{FRONTEND_URL_BASE}/{FRONTEND_BUNDLE_FILENAME}?v={tag}"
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


def _register_services(hass: HomeAssistant) -> None:
    """Register Schedule Studio HA services."""
    if hass.services.has_service(DOMAIN, SERVICE_RUN_SCHEDULE):
        return

    def _require_runtime() -> ScheduleStudioRuntime:
        rt = get_runtime(hass)
        if rt is None:
            raise ServiceValidationError("Schedule Studio is not loaded")
        return rt

    async def _handle_run_schedule(call: ServiceCall) -> None:
        rt = _require_runtime()
        try:
            await rt.scheduler.async_run_schedule(
                call.data["schedule_id"],
                leg=call.data["leg"],
                force_preview=call.data["force_preview"],
            )
        except KeyError as err:
            raise ServiceValidationError(str(err)) from err

    async def _handle_smooth_fade(call: ServiceCall) -> None:
        rt = _require_runtime()
        await rt.fade_engine.async_start_fade(
            entities=call.data["entities"],
            direction=call.data["direction"],
            duration_minutes=call.data["duration_minutes"],
            target_brightness=call.data["brightness"],
            target_kelvin=call.data.get("color_temp_kelvin"),
            include_already_on=call.data["include_already_on"],
            settings=rt.store.settings,
        )

    async def _handle_skip_next(call: ServiceCall) -> None:
        rt = _require_runtime()
        try:
            await rt.scheduler.async_skip_next(call.data["schedule_id"])
        except (KeyError, ValueError) as err:
            raise ServiceValidationError(str(err)) from err

    async def _handle_override_next(call: ServiceCall) -> None:
        rt = _require_runtime()
        try:
            await rt.scheduler.async_override_next(
                call.data["schedule_id"],
                start_time=call.data.get("start_time"),
                off_time=call.data.get("off_time"),
            )
        except (KeyError, ValueError) as err:
            raise ServiceValidationError(str(err)) from err

    async def _handle_cancel_fade(call: ServiceCall) -> None:
        rt = _require_runtime()
        rt.fade_engine.cancel_fade(
            fade_id=call.data.get("fade_id"),
            entity_id=call.data.get("entity_id"),
        )

    hass.services.async_register(
        DOMAIN, SERVICE_RUN_SCHEDULE, _handle_run_schedule, schema=SCHEMA_RUN_SCHEDULE
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SMOOTH_FADE, _handle_smooth_fade, schema=SCHEMA_SMOOTH_FADE
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SKIP_NEXT, _handle_skip_next, schema=SCHEMA_SKIP_NEXT
    )
    hass.services.async_register(
        DOMAIN, SERVICE_OVERRIDE_NEXT, _handle_override_next, schema=SCHEMA_OVERRIDE_NEXT
    )
    hass.services.async_register(
        DOMAIN, SERVICE_CANCEL_FADE, _handle_cancel_fade, schema=SCHEMA_CANCEL_FADE
    )


def _unregister_services(hass: HomeAssistant) -> None:
    for svc in _ALL_SERVICES:
        if hass.services.has_service(DOMAIN, svc):
            hass.services.async_remove(DOMAIN, svc)


async def async_setup_entry(hass: HomeAssistant, entry: ScheduleStudioConfigEntry) -> bool:
    """Set up Schedule Studio from a config entry."""
    from .websocket_api import async_register_websocket_api

    domain_data = hass.data.setdefault(DOMAIN, {})
    store = ScheduleStore(hass)
    await store.async_load()

    rescue = FadeRescueManager(hass, store)
    rescue.async_start()

    fade_engine = FadeEngine(hass, rescue, on_change=lambda: notify_domain_update(hass))
    scheduler = ScheduleStudioScheduler(
        hass,
        store,
        fade_engine,
        is_shadow_mode=lambda: bool(entry.options.get(CONF_SHADOW_MODE, DEFAULT_SHADOW_MODE)),
        on_recalculate=lambda: notify_domain_update(hass),
    )
    runtime = ScheduleStudioRuntime(
        hass=hass,
        entry=entry,
        store=store,
        rescue=rescue,
        fade_engine=fade_engine,
        scheduler=scheduler,
    )
    entry.runtime_data = runtime
    domain_data[_DATA_RUNTIME] = runtime

    entry.async_on_unload(store.add_listener(runtime.notify_update))
    entry.async_on_unload(rescue.async_stop)
    await scheduler.async_start()
    entry.async_on_unload(scheduler.async_stop)

    async def _async_on_stop(_event: Event) -> None:
        await runtime.async_stop()

    entry.async_on_unload(hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, _async_on_stop))

    if not domain_data.get(_DATA_WS_REGISTERED):
        async_register_websocket_api(hass)
        domain_data[_DATA_WS_REGISTERED] = True

    _register_services(hass)
    await _async_register_frontend(hass)
    await _async_sync_sidebar_panel(hass, runtime.show_sidebar_panel)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    entry.async_on_unload(entry.add_update_listener(_async_update_listener))
    # Push updated options/state to any WS subscribers that survived a config entry reload
    runtime.notify_update()
    return True


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload Schedule Studio when options change."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ScheduleStudioConfigEntry) -> bool:
    """Unload a Schedule Studio config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    runtime: ScheduleStudioRuntime | None = getattr(entry, "runtime_data", None)
    if runtime is not None:
        await runtime.async_stop()

    domain_data = hass.data.get(DOMAIN, {})
    if domain_data.get(_DATA_RUNTIME) is runtime:
        domain_data.pop(_DATA_RUNTIME, None)
    _unregister_services(hass)
    await _async_sync_sidebar_panel(hass, False)
    return unload_ok
