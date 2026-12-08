import { escapeHtml } from "./icons";
import type { EntityGraphCardConfig, Hass } from "./types";

export const EDITOR_TAG = "entity-graph-card-editor";

export class EntityGraphCardEditor extends HTMLElement {
  private _config: EntityGraphCardConfig = {};
  private _hass?: Hass;
  private _rendered = false;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set hass(hass: Hass | undefined) {
    this._hass = hass;
  }

  get hass(): Hass | undefined {
    return this._hass;
  }

  setConfig(config: EntityGraphCardConfig): void {
    this._config = { ...(config || {}) };
    if (!this._rendered) {
      this._render();
    } else {
      this._syncInputs();
    }
  }

  private _render(): void {
    if (!this.shadowRoot) return;
    this._rendered = true;
    const titleVal = typeof this._config.title === "string" ? this._config.title : "";
    const junkDefault = this._config.junk_filter_default !== false;
    const bundleDefault = this._config.bundle_similar_default !== false;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
          color: var(--primary-text-color, #e2e8f0);
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 4px 0;
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .field label {
          font-size: 13px;
          font-weight: 500;
          color: var(--primary-text-color, #e2e8f0);
        }
        .text-input {
          width: 100%;
          box-sizing: border-box;
          padding: 10px 12px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.35));
          background: var(--secondary-background-color, rgba(15, 23, 42, 0.06));
          color: var(--primary-text-color, inherit);
          font-size: 14px;
          outline: none;
        }
        .text-input:focus {
          border-color: var(--primary-color, #0ea5e9);
        }
        .toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 8px 0;
          border-top: 1px solid var(--divider-color, rgba(148, 163, 184, 0.2));
          cursor: pointer;
        }
        .toggle-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .toggle-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--primary-text-color, #e2e8f0);
        }
        .toggle-desc {
          font-size: 12px;
          color: var(--secondary-text-color, #94a3b8);
        }
        .toggle-input {
          width: 18px;
          height: 18px;
          accent-color: var(--primary-color, #0ea5e9);
          cursor: pointer;
          flex-shrink: 0;
        }
      </style>
      <div class="form">
        <div class="field">
          <label for="ed-title">Title</label>
          <input
            id="ed-title"
            class="text-input"
            type="text"
            placeholder="Entity Graph"
            value="${escapeHtml(titleVal)}"
          />
        </div>
        <label class="toggle-row" for="ed-junk">
          <span class="toggle-text">
            <span class="toggle-title">Hide secondary device entities by default</span>
            <span class="toggle-desc">Default state for the Hide Junk filter before per-user preferences are saved.</span>
          </span>
          <input id="ed-junk" class="toggle-input" type="checkbox"${junkDefault ? " checked" : ""} />
        </label>
        <label class="toggle-row" for="ed-bundle">
          <span class="toggle-text">
            <span class="toggle-title">Bundle similar entities by default</span>
            <span class="toggle-desc">Default state for grouping entities with identical relationships into packed circles.</span>
          </span>
          <input id="ed-bundle" class="toggle-input" type="checkbox"${bundleDefault ? " checked" : ""} />
        </label>
      </div>
    `;

    const titleEl = this.shadowRoot.getElementById("ed-title") as HTMLInputElement | null;
    const junkEl = this.shadowRoot.getElementById("ed-junk") as HTMLInputElement | null;
    const bundleEl = this.shadowRoot.getElementById("ed-bundle") as HTMLInputElement | null;

    titleEl?.addEventListener("input", () => {
      const val = titleEl.value.trim();
      const next: EntityGraphCardConfig = { ...this._config };
      if (val) {
        next.title = val;
      } else {
        delete next.title;
      }
      this._emitChange(next);
    });

    junkEl?.addEventListener("change", () => {
      this._emitChange({
        ...this._config,
        junk_filter_default: junkEl.checked,
      });
    });

    bundleEl?.addEventListener("change", () => {
      this._emitChange({
        ...this._config,
        bundle_similar_default: bundleEl.checked,
      });
    });
  }

  private _syncInputs(): void {
    if (!this.shadowRoot) return;
    const titleEl = this.shadowRoot.getElementById("ed-title") as HTMLInputElement | null;
    const junkEl = this.shadowRoot.getElementById("ed-junk") as HTMLInputElement | null;
    const bundleEl = this.shadowRoot.getElementById("ed-bundle") as HTMLInputElement | null;
    const titleVal = typeof this._config.title === "string" ? this._config.title : "";
    if (titleEl && titleEl.value !== titleVal) titleEl.value = titleVal;
    if (junkEl) junkEl.checked = this._config.junk_filter_default !== false;
    if (bundleEl) bundleEl.checked = this._config.bundle_similar_default !== false;
  }

  private _emitChange(nextConfig: EntityGraphCardConfig): void {
    this._config = nextConfig;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: nextConfig },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

export function registerEntityGraphEditor(): void {
  if (!customElements.get(EDITOR_TAG)) {
    customElements.define(EDITOR_TAG, EntityGraphCardEditor);
  }
}
