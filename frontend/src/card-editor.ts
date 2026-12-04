import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { HomeAssistant, ScheduleStudioCardConfig, StudioTab } from "./types.ts";

@customElement("schedule-studio-card-editor")
export class ScheduleStudioCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config: ScheduleStudioCardConfig = {
    type: "custom:schedule-studio-card",
  };

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    label {
      font-size: 0.82rem;
      color: var(--secondary-text-color);
    }
    input[type="text"],
    select {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font: inherit;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.88rem;
      color: var(--primary-text-color);
      cursor: pointer;
    }
  `;

  public setConfig(config: ScheduleStudioCardConfig): void {
    this.config = { ...config };
  }

  private _update(patch: Partial<ScheduleStudioCardConfig>): void {
    const next: ScheduleStudioCardConfig = { ...this.config, ...patch };
    this.config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render() {
    return html`
      <div class="form">
        <div class="field">
          <label for="ss-ed-title">Card Title</label>
          <input
            id="ss-ed-title"
            type="text"
            .value=${this.config.title ?? "Schedule Studio"}
            @input=${(e: Event) => this._update({ title: (e.target as HTMLInputElement).value })}
          />
        </div>
        <div class="field">
          <label for="ss-ed-tab">Default Tab</label>
          <select
            id="ss-ed-tab"
            .value=${this.config.default_tab ?? "schedules"}
            @change=${(e: Event) =>
              this._update({ default_tab: (e.target as HTMLSelectElement).value as StudioTab })}
          >
            <option value="schedules">Schedules</option>
            <option value="timeline">Timeline</option>
            <option value="editor">Editor</option>
            <option value="settings">Settings</option>
          </select>
        </div>
        <label class="check">
          <input
            type="checkbox"
            .checked=${Boolean(this.config.hide_settings)}
            @change=${(e: Event) =>
              this._update({ hide_settings: (e.target as HTMLInputElement).checked })}
          />
          <span>Hide Settings tab</span>
        </label>
        <label class="check">
          <input
            type="checkbox"
            .checked=${Boolean(this.config.compact)}
            @change=${(e: Event) => this._update({ compact: (e.target as HTMLInputElement).checked })}
          />
          <span>Compact spacing</span>
        </label>
      </div>
    `;
  }
}
