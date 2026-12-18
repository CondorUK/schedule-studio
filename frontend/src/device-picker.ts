import { html, nothing, type TemplateResult } from "lit";
import { resolveDraftEntities } from "./helpers.ts";
import type { AreaGroup, DeviceItem, FloorGroup, ScheduleItem, StudioState } from "./types.ts";

export interface DevicePickerCallbacks {
  onSearch: (query: string) => void;
  onPatchTargets: (
    patch: Pick<ScheduleItem, "entities" | "floors" | "areas" | "exclude_entities">,
  ) => void;
}

export interface TargetSelectionState {
  entities: readonly string[];
  floors: readonly string[];
  areas: readonly string[];
  exclude_entities: readonly string[];
}

function capTag(dev: DeviceItem): string {
  if (dev.domain === "switch") return "Plug";
  if (dev.supports_color_temp) return "CT";
  if (dev.supports_color) return "Color";
  if (dev.is_dimmable) return "Dim";
  return "On/Off";
}

function matchesSearch(dev: DeviceItem, q: string): boolean {
  if (!q) return true;
  return (
    dev.name.toLowerCase().includes(q) ||
    dev.entity_id.toLowerCase().includes(q) ||
    (dev.area_name ?? "").toLowerCase().includes(q) ||
    (dev.floor_name ?? "").toLowerCase().includes(q)
  );
}

function isInherited(
  dev: DeviceItem,
  floorSet: ReadonlySet<string>,
  areaSet: ReadonlySet<string>,
): boolean {
  return Boolean(
    (dev.floor_id && floorSet.has(dev.floor_id)) || (dev.area_id && areaSet.has(dev.area_id)),
  );
}

function renderDeviceChip(
  dev: DeviceItem,
  opts: {
    selected: boolean;
    inherited: boolean;
    excluded: boolean;
    readonly: boolean;
  },
  onToggle: (dev: DeviceItem) => void,
): TemplateResult {
  const offline = !dev.available;
  const isOn = dev.available && dev.state === "on";
  const icon = dev.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline";
  const capHint = dev.has_kelvin_bounds
    ? `${dev.entity_id} · ${dev.min_color_temp_kelvin}–${dev.max_color_temp_kelvin} K`
    : dev.entity_id;
  const title = opts.inherited
    ? opts.excluded
      ? `${capHint} — Excluded from dynamic room/floor (tap to re-include)`
      : `${capHint} — Auto-included by room/floor (tap to exclude)`
    : capHint;
  return html`
    <button
      type="button"
      class="dp-chip ${opts.selected ? "selected" : ""} ${opts.excluded ? "excluded" : ""} ${offline ? "offline" : ""}"
      ?disabled=${opts.readonly}
      @click=${() => onToggle(dev)}
      title=${title}
    >
      <span
        class="dp-state-dot ${offline ? "offline" : isOn ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${icon} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${dev.name}</span>
      ${opts.excluded
        ? html`<span class="dp-chip-tag excluded">Excluded</span>`
        : offline
          ? html`<span class="dp-chip-tag offline">${opts.selected ? "Included · Offline" : "Offline · Tap to add"}</span>`
          : html`
              <span class="dp-chip-tag">${capTag(dev)}</span>
              ${opts.inherited ? html`<span class="dp-chip-tag auto">Auto</span>` : nothing}
            `}
    </button>
  `;
}

export function renderDevicePicker(
  state: StudioState,
  selection: TargetSelectionState,
  search: string,
  readonly: boolean,
  cb: DevicePickerCallbacks,
  invalid = false,
): TemplateResult {
  const q = search.trim().toLowerCase();
  const explicitList = [...selection.entities];
  const floorList = [...selection.floors];
  const areaList = [...selection.areas];
  const excludeList = [...selection.exclude_entities];

  const explicitSet = new Set(explicitList);
  const floorSet = new Set(floorList);
  const areaSet = new Set(areaList);
  const excludeSet = new Set(excludeList);

  const allDevices = state.devices.devices;
  const visibleIds = new Set(allDevices.map((d) => d.entity_id));
  const orphanIds = explicitList.filter((id) => !visibleIds.has(id));
  const resolvedCount = resolveDraftEntities(
    {
      entities: explicitList,
      floors: floorList,
      areas: areaList,
      exclude_entities: excludeList,
    },
    allDevices,
  ).length;

  const floorNames = new Map<string, string>();
  const areaNames = new Map<string, string>();
  for (const d of allDevices) {
    if (d.floor_id && d.floor_name) floorNames.set(d.floor_id, d.floor_name);
    if (d.area_id && d.area_name) areaNames.set(d.area_id, d.area_name);
  }

  const pruneOrphanExclusions = (nextFloors: string[], nextAreas: string[], curExcl: string[]) => {
    const nf = new Set(nextFloors);
    const na = new Set(nextAreas);
    const covered = new Set(
      allDevices
        .filter((d) => (d.floor_id && nf.has(d.floor_id)) || (d.area_id && na.has(d.area_id)))
        .map((d) => d.entity_id),
    );
    return curExcl.filter((eid) => covered.has(eid));
  };

  const toggleFloor = (floorId: string) => {
    const active = floorSet.has(floorId);
    const nextFloors = active ? floorList.filter((f) => f !== floorId) : [...floorList, floorId];
    const floorDevs = new Set(
      allDevices.filter((d) => d.floor_id === floorId).map((d) => d.entity_id),
    );
    const nextEntities = active
      ? explicitList
      : explicitList.filter((eid) => !floorDevs.has(eid));
    const nextExclude = active
      ? pruneOrphanExclusions(nextFloors, areaList, excludeList)
      : excludeList.filter((eid) => !floorDevs.has(eid));
    cb.onPatchTargets({
      entities: nextEntities,
      floors: nextFloors,
      areas: areaList,
      exclude_entities: nextExclude,
    });
  };

  const toggleArea = (areaId: string) => {
    const active = areaSet.has(areaId);
    const nextAreas = active ? areaList.filter((a) => a !== areaId) : [...areaList, areaId];
    const areaDevs = new Set(
      allDevices.filter((d) => d.area_id === areaId).map((d) => d.entity_id),
    );
    const nextEntities = active ? explicitList : explicitList.filter((eid) => !areaDevs.has(eid));
    const nextExclude = active
      ? pruneOrphanExclusions(floorList, nextAreas, excludeList)
      : excludeList.filter((eid) => !areaDevs.has(eid));
    cb.onPatchTargets({
      entities: nextEntities,
      floors: floorList,
      areas: nextAreas,
      exclude_entities: nextExclude,
    });
  };

  const toggleStaticGroup = (groupDevices: readonly DeviceItem[]) => {
    const ids = groupDevices.map((d) => d.entity_id);
    const allOn = ids.length > 0 && ids.every((id) => explicitSet.has(id));
    const nextEntities = allOn
      ? explicitList.filter((id) => !ids.includes(id))
      : [...explicitList, ...ids.filter((id) => !explicitSet.has(id))];
    cb.onPatchTargets({
      entities: nextEntities,
      floors: floorList,
      areas: areaList,
      exclude_entities: excludeList.filter((id) => !ids.includes(id)),
    });
  };

  const toggleDevice = (dev: DeviceItem) => {
    const inherited = isInherited(dev, floorSet, areaSet);
    if (inherited) {
      const nextExclude = excludeSet.has(dev.entity_id)
        ? excludeList.filter((id) => id !== dev.entity_id)
        : [...excludeList, dev.entity_id];
      cb.onPatchTargets({
        entities: explicitList.filter((id) => id !== dev.entity_id),
        floors: floorList,
        areas: areaList,
        exclude_entities: nextExclude,
      });
      return;
    }
    const nextEntities = explicitSet.has(dev.entity_id)
      ? explicitList.filter((id) => id !== dev.entity_id)
      : [...explicitList, dev.entity_id];
    cb.onPatchTargets({
      entities: nextEntities,
      floors: floorList,
      areas: areaList,
      exclude_entities: excludeList.filter((id) => id !== dev.entity_id),
    });
  };

  const hasAnySelection =
    explicitList.length > 0 || floorList.length > 0 || areaList.length > 0;

  const renderAreaBlock = (area: AreaGroup, parentFloorTargeted: boolean): TemplateResult | typeof nothing => {
    const filtered = area.devices.filter((d) => matchesSearch(d, q));
    if (filtered.length === 0) return nothing;
    const isDynamicArea = Boolean(area.id && areaSet.has(area.id));
    const allStaticOn =
      area.id === null && filtered.every((d) => explicitSet.has(d.entity_id));

    return html`
      <div class="dp-area">
        <div class="dp-area-hdr">
          <span>${area.name}</span>
          ${!readonly
            ? area.id !== null
              ? parentFloorTargeted && !isDynamicArea
                ? html`<span class="dp-chip-tag auto">Via Floor</span>`
                : html`
                    <button
                      type="button"
                      class="ss-btn ${isDynamicArea ? "tonal" : ""} sm"
                      title="Dynamically include all lights & plugs in ${area.name} (new devices auto-join)"
                      @click=${() => toggleArea(area.id!)}
                    >
                      <ha-icon icon=${isDynamicArea ? "mdi:check-circle-outline" : "mdi:auto-fix"}></ha-icon>
                      <span>Entire Room</span>
                    </button>
                  `
              : filtered.length > 1
                ? html`
                    <button
                      type="button"
                      class="ss-btn sm"
                      @click=${() => toggleStaticGroup(filtered)}
                    >
                      ${allStaticOn ? "Clear" : "All"}
                    </button>
                  `
                : nothing
            : nothing}
        </div>
        <div class="dp-grid">
          ${filtered.map((dev) => {
            const inherited = isInherited(dev, floorSet, areaSet);
            const excluded = inherited && excludeSet.has(dev.entity_id);
            const selected = (inherited && !excluded) || (!inherited && explicitSet.has(dev.entity_id));
            return renderDeviceChip(
              dev,
              { selected, inherited, excluded, readonly },
              toggleDevice,
            );
          })}
        </div>
      </div>
    `;
  };

  return html`
    <div id="ss-devices-card" class="ed-card ${invalid ? "invalid" : ""}">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${resolvedCount})</span>
        </div>
        ${!readonly && hasAnySelection
          ? html`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() =>
                  cb.onPatchTargets({
                    entities: [],
                    floors: [],
                    areas: [],
                    exclude_entities: [],
                  })}
              >
                Clear All
              </button>
            `
          : nothing}
      </div>

      ${floorList.length > 0 || areaList.length > 0
        ? html`
            <div class="dp-dynamic-bar">
              <span class="sc-meta" style="font-weight:600;">Dynamic:</span>
              ${floorList.map(
                (fid) => html`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${readonly}
                    title="Click to remove dynamic floor"
                    @click=${() => toggleFloor(fid)}
                  >
                    <ha-icon icon="mdi:floor-plan"></ha-icon>
                    <span>${floorNames.get(fid) ?? fid}</span>
                    ${!readonly ? html`<span aria-hidden="true">×</span>` : nothing}
                  </button>
                `,
              )}
              ${areaList.map(
                (aid) => html`
                  <button
                    type="button"
                    class="dp-dyn-pill"
                    ?disabled=${readonly}
                    title="Click to remove dynamic room"
                    @click=${() => toggleArea(aid)}
                  >
                    <ha-icon icon="mdi:home-outline"></ha-icon>
                    <span>${areaNames.get(aid) ?? aid}</span>
                    ${!readonly ? html`<span aria-hidden="true">×</span>` : nothing}
                  </button>
                `,
              )}
              ${excludeList.length > 0
                ? html`
                    <span class="dp-chip-tag excluded">
                      ${excludeList.length} excluded
                    </span>
                  `
                : nothing}
            </div>
          `
        : nothing}

      <input
        class="ed-input"
        type="search"
        placeholder="Search lights, plugs, rooms…"
        .value=${search}
        @input=${(e: Event) => cb.onSearch((e.target as HTMLInputElement).value)}
      />

      ${orphanIds.length > 0
        ? html`
            <div class="dp-area">
              <div class="dp-area-hdr"><span>Hidden or Unavailable Entities</span></div>
              <div class="dp-grid">
                ${orphanIds.map(
                  (eid) => html`
                    <button
                      type="button"
                      class="dp-chip selected offline"
                      ?disabled=${readonly}
                      @click=${() =>
                        cb.onPatchTargets({
                          entities: explicitList.filter((id) => id !== eid),
                          floors: floorList,
                          areas: areaList,
                          exclude_entities: excludeList,
                        })}
                      title="Click to remove from schedule"
                    >
                      <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px;"></ha-icon>
                      <span>${eid}</span>
                      <span class="dp-chip-tag offline">Included · Hidden/Missing</span>
                    </button>
                  `,
                )}
              </div>
            </div>
          `
        : nothing}

      ${allDevices.length === 0
        ? html`<div class="ss-empty">No lights or smart plugs discovered.</div>`
        : state.devices.grouping === "floor"
          ? (state.devices.groups as FloorGroup[]).map((floor) => {
              const allFloorDevs = floor.areas
                .flatMap((a) => a.devices)
                .filter((d) => matchesSearch(d, q));
              if (allFloorDevs.length === 0) return nothing;
              const isDynamicFloor = Boolean(floor.id && floorSet.has(floor.id));
              return html`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${floor.name}</span>
                    ${!readonly && floor.id !== null
                      ? html`
                          <button
                            type="button"
                            class="ss-btn ${isDynamicFloor ? "tonal" : ""} sm"
                            title="Dynamically include all lights & plugs on ${floor.name} (new devices auto-join)"
                            @click=${() => toggleFloor(floor.id!)}
                          >
                            <ha-icon icon=${isDynamicFloor ? "mdi:check-circle-outline" : "mdi:floor-plan"}></ha-icon>
                            <span>Entire Floor</span>
                          </button>
                        `
                      : nothing}
                  </div>
                  ${floor.areas.map((area) => renderAreaBlock(area, isDynamicFloor))}
                </div>
              `;
            })
          : (state.devices.groups as AreaGroup[]).map((area) => renderAreaBlock(area, false))}
    </div>
  `;
}
