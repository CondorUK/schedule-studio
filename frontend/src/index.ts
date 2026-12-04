import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

export interface ScheduleStudioCardConfig {
  type: string;
  title?: string;
  default_tab?: "schedules" | "timeline" | "editor" | "settings";
  hide_settings?: boolean;
  compact?: boolean;
}

@customElement("schedule-studio-card")
export class ScheduleStudioCard extends LitElement {
  @property({ attribute: false }) public hass?: unknown;
  @property({ attribute: false }) public config?: ScheduleStudioCardConfig;

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 16px;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.15rem;
      font-weight: 600;
    }
    .sub {
      margin-top: 6px;
      color: var(--secondary-text-color);
      font-size: 0.9rem;
    }
  `;

  public setConfig(config: ScheduleStudioCardConfig): void {
    this.config = { ...config };
  }

  public getCardSize(): number {
    return 6;
  }

  protected render() {
    return html`
      <ha-card>
        <div class="header">
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span>${this.config?.title || "Schedule Studio"}</span>
        </div>
        <div class="sub">
          Schedule Studio v0.1.0 bootstrap loaded successfully.
        </div>
      </ha-card>
    `;
  }
}

@customElement("schedule-studio-panel")
export class ScheduleStudioPanel extends LitElement {
  @property({ attribute: false }) public hass?: unknown;
  @property({ type: Boolean }) public narrow = false;

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 56px;
      padding: 0 16px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
      font-size: 20px;
      font-weight: 500;
    }
    .content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 16px;
    }
  `;

  protected render() {
    return html`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <span>Schedule Studio</span>
      </div>
      <div class="content">
        <schedule-studio-card .hass=${this.hass}></schedule-studio-card>
      </div>
    `;
  }
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "schedule-studio-card")) {
  window.customCards.push({
    type: "schedule-studio-card",
    name: "Schedule Studio",
    description: "Lighting & smart plug schedule studio with smooth fades, sun clamps & conflict detection.",
    preview: false,
  });
}
