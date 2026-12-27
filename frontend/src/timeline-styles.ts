import { css } from "lit";

export const timelineStyles = css`
  /* Timeline Day Strip */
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
  .tl-day-btn:hover:not(.active) {
    color: var(--primary-text-color);
  }
  .tl-day-btn small {
    font-size: 0.67rem;
    font-weight: 500;
    opacity: 0.85;
  }
  .tl-day-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }

  /* Timeline Toolbar: View Switcher + Drag Mode Switcher */
  .tl-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .tl-toolbar-group {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .tl-seg {
    display: inline-flex;
    gap: 3px;
    padding: 3px;
    border-radius: 11px;
    background: var(--ss-track);
  }
  .tl-seg-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 11px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.15s, color 0.15s, box-shadow 0.15s, transform 0.12s;
  }
  .tl-seg-btn:active:not(:disabled) {
    transform: scale(0.97);
  }
  .tl-seg-btn:hover:not(.active):not(:disabled) {
    color: var(--primary-text-color);
  }
  .tl-seg-btn ha-icon {
    --mdc-icon-size: 15px;
  }
  .tl-seg-btn.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
  }
  .tl-seg-btn.active ha-icon {
    color: rgb(var(--ss-primary-rgb));
  }
  .tl-seg-btn.active.mode-once ha-icon {
    color: rgb(var(--ss-amber-rgb));
  }
  .tl-hint {
    font-size: 0.76rem;
    color: var(--secondary-text-color);
  }

  /* Board Container & Circadian Header */
  .tl-board {
    position: relative;
    border: 1px solid var(--ss-border);
    border-radius: var(--ss-radius);
    background: var(--ss-surface-soft);
    box-shadow: var(--ss-shadow-sm);
    overflow: hidden;
  }
  .tl-sky-header {
    padding: 11px 13px 8px;
    border-bottom: 1px solid var(--ss-border);
    background:
      linear-gradient(
        90deg,
        rgba(49, 46, 129, 0.08) 0%,
        rgba(251, 146, 60, 0.08) 32%,
        rgba(56, 189, 248, 0.07) 52%,
        rgba(249, 115, 22, 0.08) 72%,
        rgba(49, 46, 129, 0.09) 100%
      );
  }
  .tl-status-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 9px;
  }
  .tl-status-pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    font-variant-numeric: tabular-nums;
  }
  .tl-stat-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .tl-stat-pill ha-icon {
    --mdc-icon-size: 14px;
  }
  .tl-stat-pill.sunrise {
    background: rgba(251, 146, 60, 0.16);
    color: color-mix(in srgb, #fb923c 85%, var(--primary-text-color));
  }
  .tl-stat-pill.sunset {
    background: rgba(249, 115, 22, 0.16);
    color: color-mix(in srgb, #f97316 85%, var(--primary-text-color));
  }
  .tl-stat-pill.now {
    background: rgba(var(--ss-red-rgb), 0.15);
    color: rgb(var(--ss-red-rgb));
  }
  .tl-stat-pill.away {
    background: rgba(var(--ss-indigo-rgb), 0.18);
    color: color-mix(in srgb, rgb(var(--ss-indigo-rgb)) 85%, var(--primary-text-color));
  }
  .tl-sky-ribbon {
    height: 6px;
    border-radius: 999px;
    width: 100%;
    opacity: 0.95;
  }

  /* Shared 24-hour Ruler */
  .tl-ruler-wrap {
    position: relative;
    height: 18px;
    margin-top: 6px;
    font-size: 0.69rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
    pointer-events: none;
  }
  .tl-ruler-tick {
    position: absolute;
    top: 1px;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .tl-ruler-tick.start {
    transform: translateX(0);
  }
  .tl-ruler-tick.end {
    transform: translateX(-100%);
  }

  /* Gridlines, Sun/Now Markers, Away Band & Active Drag Guide */
  .tl-overlay-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }
  .tl-grid-line {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 1px dashed color-mix(in srgb, var(--divider-color) 42%, transparent);
  }
  .tl-grid-line.major {
    border-left-style: solid;
    border-left-color: color-mix(in srgb, var(--divider-color) 62%, transparent);
  }
  .tl-away-band {
    position: absolute;
    top: 0;
    bottom: 0;
    background: linear-gradient(
      180deg,
      rgba(var(--ss-indigo-rgb), 0.24) 0%,
      rgba(var(--ss-indigo-rgb), 0.15) 100%
    );
    border-left: 1.5px dashed rgba(var(--ss-indigo-rgb), 0.68);
    border-right: 1.5px dashed rgba(var(--ss-indigo-rgb), 0.68);
  }
  .tl-away-tag {
    position: absolute;
    top: 2px;
    left: 5px;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    background: rgba(var(--ss-indigo-rgb), 0.28);
    color: color-mix(in srgb, rgb(var(--ss-indigo-rgb)) 88%, var(--primary-text-color));
    white-space: nowrap;
  }
  .tl-marker {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    border-left: 1px dashed rgba(var(--ss-amber-rgb), 0.72);
    opacity: 0.6;
  }
  .tl-marker.sunrise {
    border-left-color: rgba(251, 146, 60, 0.8);
  }
  .tl-marker.sunset {
    border-left-color: rgba(249, 115, 22, 0.8);
  }
  .tl-marker.now {
    border-left: 2px solid rgb(var(--ss-red-rgb));
    opacity: 0.8;
    z-index: 2;
  }
  .tl-marker.now::before {
    content: "";
    position: absolute;
    top: -3px;
    left: -4.5px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: rgb(var(--ss-red-rgb));
    box-shadow: 0 0 8px rgba(var(--ss-red-rgb), 0.75);
  }
  .tl-guide-line {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 1.5px dashed rgb(var(--ss-primary-rgb));
    z-index: 6;
    opacity: 0.95;
  }

  /* CARDS LAYOUT (Option A — Tactile Studio Lanes) */
  .tl-cards-sky-inset {
    margin-inline: 12px;
  }
  .tl-cards-body {
    position: relative;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .tl-cards-body.has-away {
    padding-top: 24px;
  }
  .tl-cards-overlay {
    left: 25px;
    right: 25px;
  }
  .tl-card {
    position: relative;
    z-index: 2;
    border-radius: 15px;
    border: 1px solid var(--ss-border);
    background:
      linear-gradient(100deg, rgba(var(--row-rgb), 0.13) 0%, transparent 45%),
      color-mix(in srgb, var(--card-background-color) 84%, transparent);
    padding: 10px 12px 11px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .tl-card.is-dragging {
    z-index: 15;
    border-color: rgba(var(--ss-primary-rgb), 0.6);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }
  .tl-card.is-skipped {
    opacity: 0.62;
  }
  .tl-card-hdr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 8px;
  }
  .tl-card-id {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    flex: 1;
  }
  .tl-icon-badge {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(
      circle at 35% 30%,
      rgba(var(--row-rgb), 0.42),
      rgba(var(--row-rgb), 0.17)
    );
    color: color-mix(in srgb, rgb(var(--row-rgb)) 76%, var(--primary-text-color));
    box-shadow: 0 0 12px rgba(var(--row-rgb), 0.26);
  }
  .tl-icon-badge ha-icon {
    --mdc-icon-size: 18px;
  }
  .tl-card-text {
    min-width: 0;
    flex: 1;
  }
  .tl-card-title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 0.89rem;
    font-weight: 600;
  }
  .tl-card-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-card-sub {
    margin-top: 2px;
    font-size: 0.76rem;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-card-actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .tl-time-chip {
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--ss-surface);
    font-size: 0.77rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .tl-icon-btn {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 0;
    background: var(--ss-track);
    color: var(--secondary-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    transition: background 0.14s, color 0.14s, transform 0.12s;
  }
  .tl-icon-btn:hover {
    background: rgba(var(--ss-primary-rgb), 0.16);
    color: rgb(var(--ss-primary-rgb));
  }
  .tl-icon-btn:active {
    transform: scale(0.94);
  }
  .tl-icon-btn ha-icon {
    --mdc-icon-size: 16px;
  }

  /* Interactive Track Surface */
  .tl-track {
    position: relative;
    height: 34px;
    border-radius: 999px;
    background: var(--ss-track);
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.12);
    overflow: visible;
  }
  .tl-track-inner {
    position: absolute;
    inset: 0;
    border-radius: 999px;
    overflow: hidden;
    pointer-events: none;
  }

  /* COMPACT LAYOUT (Option B — High-Density Gantt Grid) */
  .tl-compact-hdr {
    display: grid;
    grid-template-columns: 205px minmax(0, 1fr);
    align-items: center;
    border-bottom: 1px solid var(--ss-border);
    background: var(--ss-surface);
  }
  .tl-compact-hdr-label {
    padding: 6px 12px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
    border-right: 1px solid var(--ss-border);
  }
  .tl-compact-hdr-ruler {
    padding: 4px 12px 6px;
  }
  .tl-compact-body {
    position: relative;
  }
  .tl-compact-overlay {
    left: 217px;
    right: 12px;
  }
  .tl-compact-row {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 205px minmax(0, 1fr);
    align-items: center;
    border-bottom: 1px solid var(--ss-border);
    transition: background 0.14s;
  }
  .tl-compact-row:last-child {
    border-bottom: 0;
  }
  .tl-compact-row:hover {
    background: color-mix(in srgb, var(--primary-text-color) 2.5%, transparent);
  }
  .tl-compact-row.is-dragging {
    z-index: 15;
    background: rgba(var(--ss-primary-rgb), 0.06);
  }
  .tl-compact-row.is-skipped {
    opacity: 0.62;
  }
  .tl-compact-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    padding: 8px 10px 8px 12px;
    border-right: 1px solid var(--ss-border);
    min-width: 0;
  }
  .tl-compact-meta-main {
    min-width: 0;
    flex: 1;
  }
  .tl-compact-name-line {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .tl-color-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex-shrink: 0;
    background: rgb(var(--row-rgb));
    box-shadow: 0 0 7px rgba(var(--row-rgb), 0.7);
  }
  .tl-compact-name {
    font-size: 0.81rem;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-compact-time {
    margin-top: 2px;
    padding-left: 15px;
    font-size: 0.72rem;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
  }
  .tl-compact-track-cell {
    padding: 7px 12px;
  }
  .tl-compact-row .tl-track {
    height: 28px;
    border-radius: 10px;
  }
  .tl-compact-row .tl-track-inner {
    border-radius: 10px;
  }

  /* Draggable Schedule Bar & Handles */
  .tl-bar {
    position: absolute;
    top: 3px;
    bottom: 3px;
    border-radius: 999px;
    border: 1.5px solid color-mix(in srgb, rgb(var(--row-rgb)) 76%, var(--primary-text-color));
    background: linear-gradient(
      90deg,
      rgba(var(--row-rgb), 0.56),
      rgba(var(--row-rgb), 0.38)
    );
    box-shadow: 0 2px 10px rgba(var(--row-rgb), 0.28);
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
    z-index: 3;
    transition: filter 0.14s, box-shadow 0.14s;
  }
  .tl-bar.is-off-action {
    background: linear-gradient(
      90deg,
      rgba(var(--row-rgb), 0.72),
      rgba(var(--row-rgb), 0.22)
    );
  }
  .tl-bar.can-move {
    cursor: grab;
  }
  .tl-bar:hover {
    filter: brightness(1.08);
  }
  .tl-bar.is-dragging {
    cursor: grabbing;
    z-index: 25;
    filter: brightness(1.12);
    box-shadow:
      0 6px 18px rgba(0, 0, 0, 0.32),
      0 0 0 2px rgba(255, 255, 255, 0.72);
  }
  .tl-bar.conflict {
    border: 2px solid rgb(var(--ss-amber-rgb));
  }
  .tl-bar.is-override {
    border-style: dashed;
  }
  .tl-bar.non-draggable {
    cursor: default;
  }
  .tl-bar-fill {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    overflow: hidden;
    pointer-events: none;
  }
  .tl-fade-cap {
    position: absolute;
    top: 0;
    bottom: 0;
    pointer-events: none;
  }
  .tl-point-dot {
    position: absolute;
    top: 50%;
    left: 6px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    transform: translateY(-50%);
    background: rgb(var(--row-rgb));
    box-shadow: 0 0 8px rgba(var(--row-rgb), 0.9);
    pointer-events: none;
  }

  /* Tactile Resize Handles (24px hit area, touch-action: none) */
  .tl-handle {
    position: absolute;
    top: -4px;
    bottom: -4px;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: ew-resize;
    touch-action: none;
    z-index: 6;
  }
  .tl-handle-left {
    left: -8px;
  }
  .tl-handle-right {
    right: -8px;
  }
  .tl-handle-pill {
    width: 4px;
    height: 52%;
    min-height: 11px;
    max-height: 17px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.92);
    border: 0.5px solid rgba(15, 23, 42, 0.25);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    opacity: 0.78;
    transition: transform 0.13s ease, opacity 0.13s ease;
  }
  .tl-track-inner .tl-marker.now::before {
    display: none;
  }
  .tl-bar:hover .tl-handle-pill,
  .tl-bar.is-dragging .tl-handle-pill {
    opacity: 1;
    transform: scaleX(1.25) scaleY(1.08);
  }

  /* Live Floating Drag Tooltip */
  .tl-drag-tooltip {
    position: absolute;
    bottom: calc(100% + 9px);
    left: 50%;
    transform: translateX(-50%);
    padding: 5px 10px;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    background: #0f172a;
    color: #f8fafc;
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.36);
    pointer-events: none;
    z-index: 30;
  }
  .tl-drag-tooltip.align-left {
    left: 0;
    transform: translateX(0);
  }
  .tl-drag-tooltip.align-right {
    left: auto;
    right: 0;
    transform: translateX(0);
  }
  .tl-drag-tooltip.clamped {
    border-color: rgba(var(--ss-amber-rgb), 0.75);
  }

  /* Mobile (<= 640px) Responsiveness */
  @media (max-width: 640px) {
    .tl-ruler-tick.odd {
      display: none;
    }
    .tl-grid-line.odd {
      display: none;
    }
    .tl-toolbar {
      gap: 6px;
    }
    .tl-seg-btn {
      padding: 6px 9px;
      font-size: 0.75rem;
    }
    .tl-cards-sky-inset {
      margin-inline: 8px;
    }
    .tl-cards-body {
      padding: 8px;
      gap: 8px;
    }
    .tl-cards-overlay {
      left: 19px;
      right: 19px;
    }
    .tl-card {
      padding: 9px 10px 10px;
    }
    .tl-icon-badge {
      width: 30px;
      height: 30px;
    }
    .tl-icon-badge ha-icon {
      --mdc-icon-size: 16px;
    }
    .tl-time-chip {
      padding: 3px 8px;
      font-size: 0.73rem;
    }

    /* Compact stacks cleanly on narrow screens */
    .tl-compact-hdr {
      grid-template-columns: 1fr;
    }
    .tl-compact-hdr-label {
      display: none;
    }
    .tl-compact-hdr-ruler {
      padding: 4px 10px 6px;
    }
    .tl-compact-overlay {
      left: 10px;
      right: 10px;
    }
    .tl-compact-row {
      grid-template-columns: 1fr;
    }
    .tl-compact-meta {
      border-right: 0;
      padding: 8px 10px 4px;
      background: var(--ss-surface-soft);
    }
    .tl-compact-track-cell {
      padding: 4px 10px 9px;
    }
  }
`;
