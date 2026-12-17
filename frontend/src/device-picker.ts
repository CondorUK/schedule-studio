import { html, nothing, type TemplateResult } from "lit";
import type { AreaGroup, DeviceItem, FloorGroup, StudioState } from "./types.ts";

export interface DevicePickerCallbacks {
  onSearch: (query: string) => void;
  onToggleEntity: (entityId: string) => void;
  onSetEntities: (entities: string[]) => void;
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

function renderDeviceChip(
  dev: DeviceItem,
  selected: boolean,
  readonly: boolean,
  onToggle: (eid: string) => void,
): TemplateResult {
  const offline = !dev.available;
  const isOn = dev.available && dev.state === "on";
  const icon = dev.domain === "switch" ? "mdi:power-socket-uk" : "mdi:lightbulb-outline";
  const title = dev.has_kelvin_bounds
    ? `${dev.entity_id} · ${dev.min_color_temp_kelvin}–${dev.max_color_temp_kelvin} K`
    : dev.entity_id;
  return html`
    <button
      type="button"
      class="dp-chip ${selected ? "selected" : ""} ${offline ? "offline" : ""}"
      ?disabled=${readonly}
      @click=${() => onToggle(dev.entity_id)}
      title=${title}
    >
      <span
        class="dp-state-dot ${offline ? "offline" : isOn ? "on" : ""}"
        aria-hidden="true"
      ></span>
      <ha-icon icon=${icon} style="--mdc-icon-size:15px;"></ha-icon>
      <span>${dev.name}</span>
      ${offline
        ? html`<span class="dp-chip-tag offline">${selected ? "Included · Offline" : "Offline · Tap to add"}</span>`
        : html`<span class="dp-chip-tag">${capTag(dev)}</span>`}
    </button>
  `;
}

function toggleGroup(
  groupDevices: readonly DeviceItem[],
  selectedSet: ReadonlySet<string>,
  current: readonly string[],
  onSet: (next: string[]) => void,
): void {
  const ids = groupDevices.map((d) => d.entity_id);
  const allSelected = ids.length > 0 && ids.every((id) => selectedSet.has(id));
  if (allSelected) {
    const drop = new Set(ids);
    onSet(current.filter((id) => !drop.has(id)));
  } else {
    const merged = [...current];
    for (const id of ids) {
      if (!selectedSet.has(id)) merged.push(id);
    }
    onSet(merged);
  }
}

function renderAreaBlock(
  area: AreaGroup,
  q: string,
  selectedSet: ReadonlySet<string>,
  selectedList: readonly string[],
  readonly: boolean,
  cb: DevicePickerCallbacks,
): TemplateResult | typeof nothing {
  const filtered = area.devices.filter((d) => matchesSearch(d, q));
  if (filtered.length === 0) return nothing;
  const allOn = filtered.every((d) => selectedSet.has(d.entity_id));
  return html`
    <div class="dp-area">
      <div class="dp-area-hdr">
        <span>${area.name}</span>
        ${!readonly && filtered.length > 1
          ? html`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => toggleGroup(filtered, selectedSet, selectedList, cb.onSetEntities)}
              >
                ${allOn ? "Clear" : "All"}
              </button>
            `
          : nothing}
      </div>
      <div class="dp-grid">
        ${filtered.map((dev) =>
          renderDeviceChip(dev, selectedSet.has(dev.entity_id), readonly, cb.onToggleEntity),
        )}
      </div>
    </div>
  `;
}

export function renderDevicePicker(
  state: StudioState,
  selectedEntities: readonly string[],
  search: string,
  readonly: boolean,
  cb: DevicePickerCallbacks,
  invalid = false,
): TemplateResult {
  const q = search.trim().toLowerCase();
  const selectedSet = new Set(selectedEntities);
  const visibleIds = new Set(state.devices.devices.map((d) => d.entity_id));
  const orphanIds = selectedEntities.filter((id) => !visibleIds.has(id));

  return html`
    <div id="ss-devices-card" class="ed-card ${invalid ? "invalid" : ""}">
      <div class="ed-inline">
        <div class="ed-card-title">
          <ha-icon icon="mdi:lightbulb-group"></ha-icon>
          <span>Devices (${selectedEntities.length})</span>
        </div>
        ${!readonly && selectedEntities.length > 0
          ? html`
              <button
                type="button"
                class="ss-btn sm"
                @click=${() => cb.onSetEntities([])}
              >
                Clear All
              </button>
            `
          : nothing}
      </div>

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
                      @click=${() => cb.onToggleEntity(eid)}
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

      ${state.devices.devices.length === 0
        ? html`<div class="ss-empty">No lights or smart plugs discovered.</div>`
        : state.devices.grouping === "floor"
          ? (state.devices.groups as FloorGroup[]).map((floor) => {
              const allFloorDevs = floor.areas
                .flatMap((a) => a.devices)
                .filter((d) => matchesSearch(d, q));
              if (allFloorDevs.length === 0) return nothing;
              const allOn = allFloorDevs.every((d) => selectedSet.has(d.entity_id));
              return html`
                <div class="dp-floor">
                  <div class="dp-floor-hdr">
                    <span>${floor.name}</span>
                    ${!readonly && allFloorDevs.length > 1
                      ? html`
                          <button
                            type="button"
                            class="ss-btn sm"
                            @click=${() =>
                              toggleGroup(allFloorDevs, selectedSet, selectedEntities, cb.onSetEntities)}
                          >
                            ${allOn ? "Clear Floor" : "All Floor"}
                          </button>
                        `
                      : nothing}
                  </div>
                  ${floor.areas.map((area) =>
                    renderAreaBlock(area, q, selectedSet, selectedEntities, readonly, cb),
                  )}
                </div>
              `;
            })
          : (state.devices.groups as AreaGroup[]).map((area) =>
              renderAreaBlock(area, q, selectedSet, selectedEntities, readonly, cb),
            )}
    </div>
  `;
}
