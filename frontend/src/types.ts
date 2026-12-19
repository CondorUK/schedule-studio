export type WeekdayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type TriggerType = "time" | "sunrise" | "sunset";
export type ScheduleAction = "on" | "off";
export type FadeType = "fast" | "slow";
export type SkipMode = "" | "cycle" | "off_only";
export type StudioTab = "schedules" | "timeline" | "editor" | "settings";

export interface NextOverride {
  for_date: string;
  mode: "cycle" | "off_only";
  start_date: string;
  start_time: string;
  off_date: string;
  off_time: string;
}

export interface ScheduleItem {
  id: string;
  name: string;
  enabled: boolean;
  is_one_off: boolean;
  one_off_date: string;
  skip_date: string;
  skip_mode: SkipMode;
  next_override?: NextOverride | null;
  trigger_type: TriggerType;
  time: string;
  sun_offset: number;
  has_earliest: boolean;
  earliest_time: string;
  has_latest: boolean;
  latest_time: string;
  has_off_time: boolean;
  off_trigger_type: TriggerType;
  off_time: string;
  off_sun_offset: number;
  off_has_earliest: boolean;
  off_earliest_time: string;
  off_has_latest: boolean;
  off_latest_time: string;
  days: WeekdayKey[];
  action: ScheduleAction;
  fade_type: FadeType;
  fade_duration: number;
  brightness: number;
  color_preset: string;
  color_temp: number;
  include_already_on: boolean;
  entities: string[];
  floors?: string[];
  areas?: string[];
  exclude_entities?: string[];
  // Enriched runtime fields from build_schedule_meta
  resolved_start_time?: string;
  resolved_off_time?: string | null;
  resolved_entities?: string[];
  away_jitter_start_min?: number;
  away_jitter_off_min?: number;
  clamp_warning?: boolean;
  next_run?: string | null;
  next_run_leg?: "start" | "off" | null;
  skip_active?: boolean;
  override_active?: boolean;
}

export interface DeletedScheduleItem extends ScheduleItem {
  deleted_at?: string;
  deleted_reason?: string;
}

export interface AwayModeSettings {
  enabled: boolean;
  randomize_enabled: boolean;
  randomize_window_min: number;
  excluded_schedule_ids: string[];
  activity_enabled: boolean;
  activity_start_type: "sunset" | "time";
  activity_start_time: string;
  activity_end_time: string;
  activity_stay_preset: "short" | "normal" | "long";
  activity_entities: string[];
  seed?: string;
}

export interface StudioSettings {
  buckets: {
    morning: string;
    afternoon: string;
    evening: string;
    night: string;
  };
  presets: {
    cosy: number;
    warm: number;
    neutral: number;
    daylight: number;
  };
  default_transition: number;
  enable_sun_triggers: boolean;
  include_all_switches: boolean;
  hidden_entities: string[];
  fade_rescue_enabled: boolean;
  fade_step_seconds: number;
  fade_override_tolerance_pct: number;
  rescue_off_dwell_seconds: number;
  kelvin_range_override?: boolean;
  kelvin_min?: number | null;
  kelvin_max?: number | null;
  away_mode?: AwayModeSettings;
}

export interface ConflictItem {
  schedule_a_id: string;
  schedule_a_name: string;
  leg_a: "start" | "off";
  schedule_b_id: string;
  schedule_b_name: string;
  leg_b: "start" | "off";
  is_self_conflict: boolean;
  shared_entities: string[];
  days: WeekdayKey[];
  message: string;
}

export interface ActiveFadeItem {
  fade_id: string;
  schedule_id: string | null;
  direction: ScheduleAction;
  entities: string[];
  started_at: string;
}

export interface RescueLampSnapshot {
  brightness_pct: number;
  color_temp_kelvin?: number;
  hs_color?: [number, number];
  xy_color?: [number, number];
  rgb_color?: [number, number, number];
  rgbw_color?: [number, number, number, number];
  rgbww_color?: [number, number, number, number, number];
  white?: boolean;
  saved_at?: string;
}

export interface RunLogEntry {
  timestamp: string;
  schedule_id: string;
  schedule_name: string;
  leg: "start" | "off";
  action: ScheduleAction;
  entities: string[];
  shadow: boolean;
  skipped: boolean;
  force_preview: boolean;
  overridden?: boolean;
  away_sim?: boolean;
  away_jitter_min?: number;
}

export interface DeviceItem {
  entity_id: string;
  name: string;
  domain: "light" | "switch";
  state: string;
  available: boolean;
  area_id: string | null;
  area_name: string | null;
  floor_id: string | null;
  floor_name: string | null;
  floor_level: number | null;
  is_dimmable: boolean;
  supports_color_temp: boolean;
  supports_color?: boolean;
  supports_white?: boolean;
  supports_transition?: boolean;
  can_apply_kelvin?: boolean;
  has_kelvin_bounds?: boolean;
  min_color_temp_kelvin: number;
  max_color_temp_kelvin: number;
  hidden: boolean;
}

export interface KelvinRangeInfo {
  detected: boolean;
  workable_min: number;
  workable_max: number;
  full_min: number;
  full_max: number;
  has_disjoint_ranges: boolean;
  light_count: number;
}

export interface AreaGroup {
  id: string | null;
  name: string;
  devices: DeviceItem[];
}

export interface FloorGroup {
  id: string | null;
  name: string;
  level: number | null;
  areas: AreaGroup[];
}

export interface DeviceDiscovery {
  grouping: "floor" | "area";
  groups: FloorGroup[] | AreaGroup[];
  devices: DeviceItem[];
  hidden_devices: DeviceItem[];
  kelvin_range?: KelvinRangeInfo;
}

export interface SunDayTimes {
  sunrise: string;
  sunset: string;
}

export interface SunTimesInfo extends SunDayTimes {
  date: string;
  source: string;
}

export interface StudioOptions {
  shadow_mode: boolean;
  non_admin_role: "full_edit" | "toggle_skip_only";
  expose_schedule_switches: boolean;
  show_sidebar_panel: boolean;
}

export interface StudioPermissions {
  is_admin: boolean;
  can_edit: boolean;
  can_admin_actions: boolean;
}

export interface StudioState {
  schedules: ScheduleItem[];
  deleted_schedules: DeletedScheduleItem[];
  settings: StudioSettings;
  rescue_lamps: Record<string, RescueLampSnapshot>;
  run_log: RunLogEntry[];
  conflicts: ConflictItem[];
  active_fades: ActiveFadeItem[];
  away_sim_active_entities?: string[];
  next_run: {
    schedule_id: string;
    schedule_name: string;
    leg: "start" | "off";
    time: string;
  } | null;
  sun_times: SunTimesInfo;
  sun_times_by_date?: Record<string, SunDayTimes>;
  options: StudioOptions;
  permissions: StudioPermissions;
  devices: DeviceDiscovery;
}

export interface ScheduleStudioCardConfig {
  type: string;
  title?: string;
  default_tab?: StudioTab;
  hide_settings?: boolean;
  compact?: boolean;
}

export interface HassConnection {
  sendMessagePromise<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  subscribeMessage<T = unknown>(
    callback: (ev: T) => void,
    msg: Record<string, unknown>,
  ): Promise<() => void>;
}

export interface HomeAssistant {
  connection: HassConnection;
  user?: {
    id: string;
    name: string;
    is_admin: boolean;
  };
  themes?: {
    darkMode?: boolean;
  };
}
