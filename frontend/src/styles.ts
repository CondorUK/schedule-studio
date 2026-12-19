import { css } from "lit";

export const studioStyles = css`
  :host {
    display: block;
    color: var(--primary-text-color);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    box-sizing: border-box;
    --ss-pad: 16px;
    --ss-gap: 14px;
    --ss-radius: 16px;
    --ss-amber-rgb: var(--rgb-amber-color, 255, 152, 0);
    --ss-primary-rgb: var(--rgb-primary-color, 14, 165, 233);
    --ss-green-rgb: var(--rgb-green-color, 16, 185, 129);
    --ss-red-rgb: var(--rgb-red-color, 239, 68, 68);
    --ss-blue-rgb: var(--rgb-blue-color, 33, 150, 243);
    --ss-indigo-rgb: 129, 140, 248;
    --ss-surface: color-mix(in srgb, var(--card-background-color) 58%, var(--secondary-background-color));
    --ss-surface-soft: color-mix(in srgb, var(--card-background-color) 76%, var(--secondary-background-color));
    --ss-track: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    --ss-border: color-mix(in srgb, var(--divider-color) 55%, transparent);
    --ss-shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.08);
    --ss-shadow-md: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
  :host([compact]) {
    --ss-pad: 10px;
    --ss-gap: 8px;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  ha-card {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    overflow: clip;
  }

  .ss-tabular {
    font-variant-numeric: tabular-nums;
  }

  /* Header & Segmented Navigation Tabs */
  .ss-accent-bar {
    height: 3px;
    width: 100%;
    background: linear-gradient(90deg, #ff8c24 0%, #ffd275 42%, #7dd3fc 76%, #0ea5e9 100%);
  }
  .ss-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 14px var(--ss-pad) 10px;
    background:
      radial-gradient(circle at 12% 0%, rgba(255, 158, 44, 0.11), transparent 46%),
      radial-gradient(circle at 88% 0%, rgba(56, 189, 248, 0.09), transparent 46%);
  }
  .ss-brand-mark {
    flex-shrink: 0;
    border-radius: 9px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
  }
  .ss-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.16rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    min-width: 0;
  }
  .ss-title span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ss-tabs-wrap {
    padding: 0 var(--ss-pad) 12px;
  }
  :host([panel-mode]) .ss-tabs-wrap {
    padding-top: 12px;
  }
  .ss-tabs {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 14px;
    background: var(--ss-track);
    overflow-x: auto;
  }
  .ss-tab {
    flex: 1 1 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 10px;
    border: 0;
    border-radius: 10px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.16s, color 0.16s, box-shadow 0.16s, transform 0.12s;
  }
  .ss-tab:active {
    transform: scale(0.97);
  }
  .ss-tab:hover:not(.active) {
    color: var(--primary-text-color);
  }
  .ss-tab ha-icon {
    --mdc-icon-size: 18px;
  }
  .ss-tab.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  }
  .ss-tab.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }

  /* Banners & Toast */
  .ss-banners {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 2px var(--ss-pad) 6px;
  }
  .ss-banner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 13px;
    border-radius: 12px;
    font-size: 0.84rem;
    line-height: 1.38;
  }
  .ss-banner-main {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    min-width: 0;
    flex: 1;
  }
  .ss-banner ha-icon {
    --mdc-icon-size: 18px;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .ss-banner.amber {
    background: rgba(var(--ss-amber-rgb), 0.16);
    border: 1px solid rgba(var(--ss-amber-rgb), 0.36);
  }
  .ss-banner.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-banner.blue {
    background: rgba(var(--ss-blue-rgb), 0.16);
    border: 1px solid rgba(var(--ss-blue-rgb), 0.36);
  }
  .ss-banner.blue ha-icon {
    color: rgb(var(--ss-blue-rgb));
  }
  .ss-banner.error {
    background: rgba(var(--ss-red-rgb), 0.16);
    border: 1px solid rgba(var(--ss-red-rgb), 0.36);
  }
  .ss-banner.error ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-banner.indigo {
    background: rgba(var(--ss-indigo-rgb), 0.16);
    border: 1px solid rgba(var(--ss-indigo-rgb), 0.45);
  }
  .ss-banner.indigo ha-icon {
    color: rgb(var(--ss-indigo-rgb));
  }
  .ss-banner.clickable {
    cursor: pointer;
    transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
  }
  .ss-banner.clickable:hover {
    border-color: rgba(var(--ss-indigo-rgb), 0.72);
    background: rgba(var(--ss-indigo-rgb), 0.22);
  }
  .ss-banner.clickable:active {
    transform: scale(0.99);
  }
  .ss-conflict-list {
    margin: 6px 0 0;
    padding-left: 16px;
    font-size: 0.8rem;
  }

  .ss-body {
    padding: 4px var(--ss-pad) var(--ss-pad);
  }

  /* Animated iOS / HA Pill Toggle Switch (accessible native checkbox) */
  .ss-switch {
    -webkit-appearance: none;
    appearance: none;
    position: relative;
    width: 44px;
    height: 26px;
    margin: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--secondary-text-color) 28%, transparent);
    border: 0;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.18s ease, box-shadow 0.18s ease, opacity 0.15s ease;
  }
  .ss-switch::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 999px;
    background: #ffffff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    transition: transform 0.2s cubic-bezier(0.34, 1.35, 0.64, 1);
  }
  .ss-switch:checked {
    background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.32);
  }
  .ss-switch:checked::after {
    transform: translateX(18px);
  }
  .ss-switch:focus-visible {
    outline: 2px solid rgb(var(--ss-primary-rgb));
    outline-offset: 2px;
  }
  .ss-switch:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  /* Shared Tactile Buttons */
  .ss-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 15px;
    border-radius: 999px;
    border: 0;
    background: var(--ss-track);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: transform 0.12s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.16s, background 0.16s, filter 0.16s;
  }
  .ss-btn:hover:not(:disabled) {
    filter: brightness(1.06);
  }
  .ss-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .ss-btn ha-icon {
    --mdc-icon-size: 17px;
  }
  .ss-btn.primary {
    background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    color: #ffffff;
    box-shadow: 0 4px 14px rgba(14, 165, 233, 0.34);
  }
  .ss-btn.primary ha-icon {
    color: #ffffff;
  }
  .ss-btn.tonal {
    background: rgba(var(--ss-primary-rgb), 0.14);
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-btn.tonal ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-btn.ghost {
    background: transparent;
    color: var(--secondary-text-color);
  }
  .ss-btn.ghost:hover:not(:disabled) {
    background: var(--ss-track);
    color: var(--primary-text-color);
  }
  .ss-btn.danger {
    background: rgba(var(--ss-red-rgb), 0.13);
    color: rgb(var(--ss-red-rgb));
  }
  .ss-btn.danger ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-btn.amber {
    background: rgba(var(--ss-amber-rgb), 0.18);
    color: var(--primary-text-color);
  }
  .ss-btn.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-btn.sm {
    padding: 6px 12px;
    font-size: 0.78rem;
  }
  .ss-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
  }

  /* Unified Segmented Controls */
  .ss-seg {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 4px;
    border-radius: 12px;
    background: var(--ss-track);
  }
  .ss-seg.equal {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
  }
  .ss-seg-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 7px 11px;
    border: 0;
    border-radius: 9px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.81rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    min-width: 0;
    transition: background 0.16s, color 0.16s, box-shadow 0.16s, transform 0.12s;
  }
  .ss-seg-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .ss-seg-btn:hover:not(.active):not(:disabled) {
    color: var(--primary-text-color);
  }
  .ss-seg-btn ha-icon {
    --mdc-icon-size: 16px;
  }
  .ss-seg-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }
  .ss-seg-btn.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-seg-btn.active.green {
    color: rgb(var(--ss-green-rgb));
  }
  .ss-seg-btn.active.green ha-icon {
    color: rgb(var(--ss-green-rgb));
  }
  .ss-seg-btn.active.amber ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .ss-seg-btn:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  .ss-chip-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }

  /* Schedules Tab */
  .sc-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  .sc-meta {
    font-size: 0.81rem;
    color: var(--secondary-text-color);
  }
  .sc-bucket {
    margin-bottom: 16px;
  }
  .sc-bucket-hdr {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.73rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
    margin: 0 0 8px 4px;
  }
  .sc-bucket-hdr ha-icon {
    --mdc-icon-size: 15px;
  }
  .sc-bucket-hdr.morning {
    color: #f59e0b;
  }
  .sc-bucket-hdr.afternoon {
    color: #0ea5e9;
  }
  .sc-bucket-hdr.evening {
    color: #f97316;
  }
  .sc-bucket-hdr.night {
    color: #818cf8;
  }
  .sc-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
  }
  .sc-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 14px;
    border-radius: var(--ss-radius);
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    transition: transform 0.14s ease, box-shadow 0.16s ease, opacity 0.16s ease, border-color 0.16s ease;
  }
  .sc-row.enabled {
    background:
      linear-gradient(100deg, rgba(var(--row-rgb), 0.15) 0%, transparent 46%),
      var(--ss-surface-soft);
  }
  .sc-row.enabled:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 16px rgba(var(--row-rgb), 0.14);
    border-color: rgba(var(--row-rgb), 0.35);
  }
  :host([compact]) .sc-row {
    padding: 8px 10px;
  }
  .sc-row.disabled {
    opacity: 0.56;
  }
  .sc-icon-badge {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--ss-track);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--secondary-text-color);
    transition: box-shadow 0.16s, background 0.16s;
  }
  .sc-row.enabled .sc-icon-badge {
    background: radial-gradient(
      circle at 35% 30%,
      rgba(var(--row-rgb), 0.44),
      rgba(var(--row-rgb), 0.2)
    );
    color: color-mix(in srgb, rgb(var(--row-rgb)) 72%, var(--primary-text-color));
    box-shadow: 0 0 16px rgba(var(--row-rgb), 0.3);
  }
  .sc-icon-badge ha-icon {
    --mdc-icon-size: 21px;
  }
  .sc-row-body {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    text-align: left;
    background: transparent;
    border: 0;
    padding: 0;
    color: inherit;
    font: inherit;
  }
  .sc-row-text {
    flex: 1;
    min-width: 0;
  }
  .sc-row-title-line {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
  }
  .sc-row-name {
    font-size: 0.94rem;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .sc-row-sub {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-top: 3px;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .sc-row-time {
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .sc-specs {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .sc-spec-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 600;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    white-space: nowrap;
  }
  .sc-spec-pill.muted {
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .sc-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.71rem;
    font-weight: 600;
    background: rgba(var(--ss-primary-rgb), 0.15);
    color: rgb(var(--ss-primary-rgb));
    white-space: nowrap;
  }
  .sc-pill.green {
    background: rgba(var(--ss-green-rgb), 0.16);
    color: rgb(var(--ss-green-rgb));
  }
  .sc-pill.amber {
    background: rgba(var(--ss-amber-rgb), 0.2);
    color: color-mix(in srgb, rgb(var(--ss-amber-rgb)) 82%, var(--primary-text-color));
  }
  .sc-pill.indigo {
    background: rgba(var(--ss-indigo-rgb), 0.2);
    color: color-mix(in srgb, rgb(var(--ss-indigo-rgb)) 82%, var(--primary-text-color));
  }
  .sc-pill.muted {
    background: rgba(100, 116, 139, 0.16);
    color: var(--secondary-text-color);
  }
  @keyframes ssPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.82); }
  }
  .sc-live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: rgb(var(--ss-primary-rgb));
    animation: ssPulse 1.8s ease-in-out infinite;
  }
  .sc-row-controls {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .sc-skip-btn {
    height: 34px;
    min-width: 34px;
    padding: 0 8px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 999px;
    border: 0;
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.12s, background 0.15s, color 0.15s;
  }
  .sc-skip-btn:hover {
    color: var(--primary-text-color);
  }
  .sc-skip-btn:active {
    transform: scale(0.95);
  }
  .sc-skip-btn ha-icon {
    --mdc-icon-size: 17px;
  }
  .sc-skip-btn.active {
    background: rgba(var(--ss-amber-rgb), 0.22);
    color: color-mix(in srgb, rgb(var(--ss-amber-rgb)) 82%, var(--primary-text-color));
  }
  .sc-skip-btn.override-active {
    background: rgba(var(--ss-primary-rgb), 0.2);
    color: rgb(var(--ss-primary-rgb));
  }

  .sc-drawer {
    margin-top: 12px;
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    overflow: hidden;
    box-shadow: var(--ss-shadow-sm);
  }
  .sc-drawer-hdr {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 14px;
    background: var(--ss-surface-soft);
    border: 0;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
  }
  .sc-drawer-body {
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: var(--card-background-color);
  }
  .sc-drawer-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.82rem;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--ss-border);
  }
  .sc-drawer-row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  /* Timeline Tab */
  .tl-days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 4px;
    padding: 4px;
    border-radius: 14px;
    background: var(--ss-track);
    margin-bottom: 12px;
  }
  .tl-day-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 7px 2px;
    border-radius: 10px;
    border: 0;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    min-width: 0;
    transition: background 0.15s, color 0.15s, box-shadow 0.15s, transform 0.12s;
  }
  .tl-day-btn:active {
    transform: scale(0.96);
  }
  .tl-day-btn small {
    font-size: 0.66rem;
    font-weight: 400;
    opacity: 0.85;
  }
  .tl-day-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }
  .tl-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    font-size: 0.78rem;
    color: var(--secondary-text-color);
    margin-bottom: 8px;
    font-variant-numeric: tabular-nums;
  }
  .tl-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .tl-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .tl-dot.sunrise {
    background: #fb923c;
    box-shadow: 0 0 6px rgba(251, 146, 60, 0.7);
  }
  .tl-dot.sunset {
    background: #f97316;
    box-shadow: 0 0 6px rgba(249, 115, 22, 0.7);
  }
  .tl-dot.now {
    background: rgb(var(--ss-red-rgb));
    box-shadow: 0 0 6px rgba(var(--ss-red-rgb), 0.7);
  }
  .tl-board {
    position: relative;
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    padding: 36px 10px 12px;
    overflow: hidden;
  }
  .tl-sky-ribbon {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    opacity: 0.94;
  }
  .tl-ruler {
    position: absolute;
    top: 11px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    font-size: 0.7rem;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
    pointer-events: none;
  }
  .tl-marker {
    position: absolute;
    top: 30px;
    bottom: 0;
    width: 1px;
    border-left: 1px dashed rgba(var(--ss-amber-rgb), 0.75);
    opacity: 0.45;
    pointer-events: none;
  }
  .tl-marker.sunrise {
    border-left-color: rgba(251, 146, 60, 0.85);
  }
  .tl-marker.sunset {
    border-left-color: rgba(249, 115, 22, 0.85);
  }
  .tl-marker.now {
    border-left: 2px solid rgb(var(--ss-red-rgb));
    opacity: 0.65;
  }
  .tl-lanes {
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: relative;
    z-index: 1;
  }
  .tl-lane {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tl-lane-hdr {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
  }
  .tl-lane-hdr > span {
    background: color-mix(in srgb, var(--ss-surface-soft) 88%, transparent);
    padding: 0 4px;
    border-radius: 5px;
  }
  .tl-track {
    position: relative;
    height: 24px;
    border-radius: 999px;
    background: var(--card-background-color);
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }
  .tl-bar {
    position: absolute;
    top: 2px;
    bottom: 2px;
    border-radius: 999px;
    border: 1px solid rgba(var(--ss-primary-rgb), 0.6);
    background: rgba(var(--ss-primary-rgb), 0.24);
    cursor: pointer;
    padding: 0;
    overflow: hidden;
    transition: filter 0.14s;
  }
  .tl-bar:hover {
    filter: brightness(1.12);
  }
  .tl-bar.conflict {
    border: 2px solid rgb(var(--ss-amber-rgb));
  }
  .tl-fade-cap {
    position: absolute;
    top: 0;
    bottom: 0;
    pointer-events: none;
  }

  /* Editor Tab */
  .ed-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(270px, 0.95fr);
    gap: var(--ss-gap);
    align-items: start;
  }
  .ed-col {
    display: flex;
    flex-direction: column;
    gap: var(--ss-gap);
    min-width: 0;
  }
  .ed-card {
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ed-card-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .ed-card-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.92rem;
    font-weight: 700;
  }
  .ed-card-title ha-icon {
    --mdc-icon-size: 17px;
    color: rgb(var(--ss-primary-rgb));
    background: rgba(var(--ss-primary-rgb), 0.14);
    padding: 5px;
    border-radius: 9px;
  }
  .ed-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ed-field label,
  .ed-row-label {
    font-size: 0.79rem;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .ed-input,
  .ed-select {
    width: 100%;
    padding: 9px 12px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.88rem;
    font-variant-numeric: tabular-nums;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .ed-input:focus,
  .ed-select:focus {
    outline: none;
    border-color: rgba(var(--ss-primary-rgb), 0.65);
    box-shadow: 0 0 0 3px rgba(var(--ss-primary-rgb), 0.14);
  }
  .ed-inline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .ed-two-col {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .ed-divider {
    padding-top: 10px;
    border-top: 1px solid var(--ss-border);
  }

  /* Circular Weekday Pills — Single Row down to 390px */
  .ed-days {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }
  .ed-day-pill {
    width: 100%;
    max-width: 40px;
    height: 38px;
    margin: 0 auto;
    border-radius: 999px;
    border: 0;
    background: var(--ss-track);
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    padding: 0;
    min-width: 0;
    transition: background 0.15s, color 0.15s, box-shadow 0.15s, transform 0.12s;
  }
  .ed-day-pill:active:not(:disabled) {
    transform: scale(0.93);
  }
  .ed-day-pill.active {
    background: linear-gradient(135deg, #38bdf8 0%, #0284c7 100%);
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(14, 165, 233, 0.32);
  }
  .ed-day-pill:disabled {
    opacity: 0.48;
    cursor: not-allowed;
  }

  /* Live Lighting Preview Card (Editor right column) */
  .ed-preview-card {
    border-radius: var(--ss-radius);
    border: 1px solid rgba(var(--glow-rgb), 0.28);
    background:
      radial-gradient(circle at 18% 22%, rgba(var(--glow-rgb), 0.22), transparent 68%),
      var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    padding: 15px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .ed-preview-orb {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, rgb(var(--glow-rgb)) 72%);
    color: #1a1205;
    transition: opacity 0.14s, box-shadow 0.14s;
  }
  .ed-preview-orb.off {
    background: var(--ss-track);
    color: var(--secondary-text-color);
    box-shadow: none !important;
  }
  .ed-preview-orb ha-icon {
    --mdc-icon-size: 24px;
  }
  .ed-preview-body {
    min-width: 0;
    flex: 1;
  }
  .ed-preview-kicker {
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
  }
  .ed-preview-spec {
    font-size: 0.92rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
  }
  .ed-preview-sub {
    font-size: 0.79rem;
    color: var(--secondary-text-color);
    margin-top: 2px;
    line-height: 1.35;
  }

  /* Tactile Sliders: Chunky Glow Brightness, Styled Range & Rainbow Kelvin */
  .ss-glow-slider {
    position: relative;
    height: 40px;
    border-radius: 14px;
    background: var(--ss-track);
    overflow: hidden;
    cursor: ew-resize;
    user-select: none;
    touch-action: none;
  }
  .ss-glow-slider.disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .ss-glow-fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: linear-gradient(90deg, rgba(var(--glow-rgb), 0.5) 0%, rgba(var(--glow-rgb), 0.92) 100%);
    box-shadow: 0 0 18px rgba(var(--glow-rgb), 0.3);
    pointer-events: none;
    transition: width 50ms linear;
  }
  .ss-glow-overlay {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    pointer-events: none;
    font-size: 0.82rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .ss-glow-overlay-left {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ss-glow-overlay-left ha-icon {
    --mdc-icon-size: 16px;
  }
  .ss-glow-slider input[type="range"] {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    margin: 0;
    cursor: ew-resize;
  }

  .ss-range {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 8px;
    border-radius: 999px;
    background: var(--ss-track);
    outline: none;
    cursor: pointer;
  }
  .ss-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid rgb(var(--ss-primary-rgb));
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    cursor: pointer;
  }
  .ss-range::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid rgb(var(--ss-primary-rgb));
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    cursor: pointer;
  }
  .ss-kelvin-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 11px;
    border-radius: 999px;
    background: linear-gradient(90deg, #ff8c3b 0%, #ffd28a 35%, #fff5e6 65%, #cfe5ff 100%);
    outline: none;
    cursor: pointer;
  }
  .ss-kelvin-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid #141821;
    box-shadow: 0 2px 7px rgba(0, 0, 0, 0.3);
    cursor: pointer;
  }
  .ss-kelvin-slider::-moz-range-thumb {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #ffffff;
    border: 2.5px solid #141821;
    box-shadow: 0 2px 7px rgba(0, 0, 0, 0.3);
    cursor: pointer;
  }
  .ss-k-dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    vertical-align: middle;
    margin-right: 4px;
  }

  /* Sticky Frosted Editor Action Bar */
  .ed-actions {
    position: sticky;
    bottom: 0;
    z-index: 5;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin: 14px calc(var(--ss-pad) * -1) calc(var(--ss-pad) * -1);
    padding: 12px var(--ss-pad);
    background: color-mix(in srgb, var(--card-background-color) 86%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid var(--ss-border);
  }
  .ed-actions-btns {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }

  /* Device Picker Tiles */
  .dp-floor {
    margin-top: 6px;
  }
  .dp-floor-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.76rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--secondary-text-color);
    margin-bottom: 6px;
  }
  .dp-area {
    margin: 0 0 8px;
  }
  .dp-area-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.76rem;
    font-weight: 600;
    color: var(--secondary-text-color);
    margin-bottom: 6px;
  }
  .dp-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }
  .dp-chip {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    padding: 7px 11px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    max-width: 100%;
    text-align: left;
    overflow-wrap: anywhere;
    transition: background 0.15s, border-color 0.15s, transform 0.12s;
  }
  .dp-chip:active:not(:disabled) {
    transform: scale(0.97);
  }
  .dp-chip.selected {
    background: rgba(var(--ss-primary-rgb), 0.15);
    border-color: rgba(var(--ss-primary-rgb), 0.52);
  }
  .dp-chip.excluded {
    border-style: dashed;
    border-color: rgba(var(--ss-amber-rgb), 0.55);
    opacity: 0.72;
  }
  .dp-chip.offline {
    border-style: dashed;
  }
  .dp-dynamic-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding: 8px 10px;
    border-radius: 12px;
    background: rgba(var(--ss-primary-rgb), 0.1);
    font-size: 0.76rem;
  }
  .dp-dyn-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 999px;
    border: 0;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  }
  .dp-dyn-pill ha-icon {
    --mdc-icon-size: 14px;
    color: rgb(var(--ss-primary-rgb));
  }
  .dp-chip-tag.auto {
    background: rgba(var(--ss-primary-rgb), 0.18);
    color: rgb(var(--ss-primary-rgb));
  }
  .dp-chip-tag.excluded {
    background: rgba(var(--ss-amber-rgb), 0.22);
    color: color-mix(in srgb, rgb(var(--ss-amber-rgb)) 82%, var(--primary-text-color));
  }
  .dp-state-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
  }
  .dp-state-dot.on {
    background: rgb(var(--ss-green-rgb));
    box-shadow: 0 0 6px rgba(var(--ss-green-rgb), 0.55);
  }
  .dp-state-dot.offline {
    background: rgb(var(--ss-amber-rgb));
  }
  .dp-chip-tag {
    font-size: 0.68rem;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 999px;
    background: var(--ss-track);
    color: var(--secondary-text-color);
  }
  .dp-chip-tag.offline {
    background: rgba(var(--ss-amber-rgb), 0.2);
    color: var(--primary-text-color);
  }

  /* Settings Tab */
  .st-grid {
    display: flex;
    flex-direction: column;
    gap: var(--ss-gap);
  }
  .st-toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 4px 0;
    cursor: pointer;
  }
  .st-away-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    padding: 9px 12px;
    border-radius: 12px;
    background: var(--ss-track);
    font-size: 0.82rem;
    color: var(--secondary-text-color);
  }
  .st-away-summary strong {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  .st-away-panel {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    transition: opacity 0.16s ease, border-color 0.16s ease;
  }
  .st-away-panel.active {
    border-color: rgba(99, 102, 241, 0.35);
    background: rgba(99, 102, 241, 0.05);
  }
  .st-away-panel.paused {
    border-style: dashed;
    background: var(--ss-track);
  }
  .st-away-panel.paused .ss-switch:checked {
    background: #64748b;
    box-shadow: none;
  }
  .st-away-panel-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .st-away-panel-hdr-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .st-preset-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 18px;
  }
  .st-four-col {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }
  .st-three-col {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  @media (max-width: 680px) {
    .st-preset-grid,
    .st-three-col {
      grid-template-columns: 1fr;
    }
    .st-four-col {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .st-divider {
    height: 1px;
    background: var(--ss-border);
    margin: 2px 0;
  }
  .st-subpanel {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 11px 13px;
    border-radius: 12px;
    border: 1px solid var(--ss-border);
    background: var(--ss-track);
  }
  .st-sublabel {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .st-backup-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding: 12px 16px;
    border-radius: var(--ss-radius);
    border: 1px solid var(--ss-border);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
  }
  .st-adv-section {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .st-drawer-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .st-drawer-title ha-icon {
    --mdc-icon-size: 18px;
    color: rgb(var(--ss-primary-rgb));
  }

  .ed-input.invalid {
    border-color: rgb(var(--ss-red-rgb));
    box-shadow: 0 0 0 3px rgba(var(--ss-red-rgb), 0.15);
  }
  .ed-card.invalid {
    border-color: rgba(var(--ss-red-rgb), 0.65);
    box-shadow: 0 0 0 2px rgba(var(--ss-red-rgb), 0.12);
  }
  .ed-validation-msg {
    font-size: 0.8rem;
    font-weight: 600;
    color: rgb(var(--ss-red-rgb));
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ed-validation-msg ha-icon {
    --mdc-icon-size: 16px;
  }
  .ed-dimmed {
    opacity: 0.52;
    transition: opacity 0.16s ease;
  }
  .ed-onoff-note {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 11px;
    border-radius: 10px;
    background: rgba(var(--ss-primary-rgb), 0.1);
    color: var(--secondary-text-color);
    font-size: 0.78rem;
    line-height: 1.35;
  }
  .ed-onoff-note ha-icon {
    --mdc-icon-size: 16px;
    color: rgb(var(--ss-primary-rgb));
    flex-shrink: 0;
  }

  /* Floating Toast */
  .ss-toast-wrap {
    position: fixed;
    left: 50%;
    bottom: 20px;
    transform: translateX(-50%);
    z-index: 1001;
    width: max-content;
    max-width: calc(100vw - 24px);
    pointer-events: none;
  }
  .ss-toast {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 999px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--ss-border);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
    font-size: 0.84rem;
    font-weight: 500;
  }
  .ss-toast.error {
    border-color: rgba(var(--ss-red-rgb), 0.6);
    background: color-mix(in srgb, rgb(var(--ss-red-rgb)) 14%, var(--card-background-color));
  }
  .ss-toast ha-icon {
    --mdc-icon-size: 18px;
    flex-shrink: 0;
    color: rgb(var(--ss-primary-rgb));
  }
  .ss-toast.error ha-icon {
    color: rgb(var(--ss-red-rgb));
  }
  .ss-toast-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  /* Modal */
  .ss-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 999;
  }
  .ss-modal {
    width: 100%;
    max-width: 430px;
    border-radius: 18px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    border: 1px solid var(--ss-border);
    box-shadow: var(--ss-shadow-md);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ss-modal-preview {
    padding: 10px 12px;
    border-radius: 12px;
    background: rgba(var(--ss-primary-rgb), 0.1);
    color: var(--primary-text-color);
    font-size: 0.82rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .ss-nudge-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
  }
  .ss-modal h3 {
    margin: 0;
    font-size: 1rem;
  }
  .ss-modal p {
    margin: 0;
    font-size: 0.88rem;
    color: var(--secondary-text-color);
    line-height: 1.45;
  }
  .ss-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
  .ss-empty {
    text-align: center;
    padding: 24px 12px;
    color: var(--secondary-text-color);
    font-size: 0.88rem;
  }

  @media (max-width: 760px) {
    .ed-grid {
      grid-template-columns: 1fr;
    }
    .ss-tab {
      padding: 7px 6px;
      font-size: 0.8rem;
    }
    .ss-tab ha-icon {
      --mdc-icon-size: 16px;
    }
  }

  @media (max-width: 640px) {
    .sc-specs {
      display: none;
    }
    .sc-row {
      padding: 10px 11px;
      gap: 10px;
    }
    .sc-row-controls {
      gap: 7px;
    }
  }
`;
