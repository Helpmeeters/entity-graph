import { EDITOR_TAG, registerEntityGraphEditor } from "./card-editor";
import { mountForceGraph } from "./force-graph";
import {
  EntityGraphFullscreen,
  MODAL_TAG,
  registerEntityGraphModal,
} from "./fullscreen-modal";
import { buildFilteredGraph } from "./graph";
import { fetchBaseGraphData } from "./ha-data";
import { COLORS, escapeHtml } from "./icons";
import {
  formatFloorLabel,
  getFloorLayoutKey,
  getFloorPositions,
  getPersistedFilters,
  loadLayoutStore,
  normalizeFloorFilters,
} from "./storage";
import { TOOLTIP_STYLES } from "./tooltip";
import type {
  BaseGraphData,
  CustomCardDefinition,
  EntityGraphCardConfig,
  FilterDefaults,
  FilteredGraphData,
  ForceGraphController,
  Hass,
  LayoutStore,
  PersistedFilters,
} from "./types";

export const CARD_TAG = "entity-graph-card";

declare global {
  interface Window {
    customCards?: CustomCardDefinition[];
  }
}

export class EntityGraphCard extends HTMLElement {
  private _config: EntityGraphCardConfig = {};
  private _hass: Hass | null = null;
  private _initialized = false;
  private _loading = false;
  private _baseData: BaseGraphData | null = null;
  private _layoutStore: LayoutStore | null = null;
  private _data: FilteredGraphData | null = null;
  private _controller: ForceGraphController | null = null;
  private _lastFilterKey: string | null = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static getStubConfig(): EntityGraphCardConfig {
    return { title: "Entity Graph" };
  }

  static getConfigElement(): HTMLElement {
    registerEntityGraphEditor();
    return document.createElement(EDITOR_TAG);
  }

  setConfig(config: EntityGraphCardConfig): void {
    this._config = { ...(config || {}) };
    this._renderShell();
    if (this._initialized && this._baseData) {
      const filters = getPersistedFilters(this._layoutStore, this._filterDefaults());
      this._renderFilteredMini(filters);
    }
  }

  getCardSize(): number {
    return 7;
  }

  getGridOptions(): {
    columns: number;
    rows: number;
    min_columns: number;
    min_rows: number;
  } {
    return {
      columns: 12,
      rows: 7,
      min_columns: 6,
      min_rows: 5,
    };
  }

  set hass(hass: Hass | null) {
    this._hass = hass;
    if (!hass) return;
    if (!this._initialized && !this._loading) {
      void this._loadAndRender();
      return;
    }
    if (this._initialized && this._baseData) {
      const f = getPersistedFilters(this._layoutStore, this._filterDefaults());
      const key = `${f.junkFilter}|${getFloorLayoutKey(f.floorFilters)}|${f.bundleSimilar}|${f.kindFilters.area},${f.kindFilters.entity},${f.kindFilters.automation}`;
      if (key !== this._lastFilterKey) {
        this._renderFilteredMini(f);
      }
    }
  }

  get hass(): Hass | null {
    return this._hass;
  }

  disconnectedCallback(): void {
    if (this._controller) {
      this._controller.stop();
      this._controller = null;
    }
  }

  private _filterDefaults(): FilterDefaults {
    return {
      junkFilterDefault:
        typeof this._config.junk_filter_default === "boolean"
          ? this._config.junk_filter_default
          : true,
      bundleSimilarDefault:
        typeof this._config.bundle_similar_default === "boolean"
          ? this._config.bundle_similar_default
          : true,
    };
  }

  private _renderShell(): void {
    if (!this.shadowRoot) return;
    const title = this._config.title || "Entity Graph";
    if (this._controller) {
      this._controller.stop();
      this._controller = null;
    }
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; width: 100%; height: 100%; }
        ha-card {
          position: relative; width: 100%; height: 100%;
          box-sizing: border-box; overflow: hidden; cursor: pointer;
          display: flex; flex-direction: column;
          background: var(--ha-card-background, rgba(15, 23, 42, 0.72));
          border-radius: var(--ha-card-border-radius, 16px);
        }
        .canvas-wrap {
          position: relative; flex: 1; min-height: 0; width: 100%; height: 100%;
          background: radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.55), rgba(7, 11, 20, 0.82));
        }
        svg.mini { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
        .hdr {
          position: absolute; top: 10px; left: 10px; right: 10px;
          display: flex; align-items: center; justify-content: space-between;
          gap: 6px; pointer-events: none; z-index: 3;
        }
        .hdr-left { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px; padding: 4px 10px; color: #f8fafc;
          font-size: 12px; font-weight: 600; white-space: nowrap;
        }
        .filter-tag {
          display: none; align-items: center; gap: 4px;
          background: rgba(16, 185, 129, 0.22); border: 1px solid rgba(52, 211, 153, 0.45);
          border-radius: 999px; padding: 3px 8px; color: #a7f3d0;
          font-size: 11px; font-weight: 600; white-space: nowrap;
        }
        .filter-tag.show { display: inline-flex; }
        .expand-btn {
          width: 30px; height: 30px; border-radius: 50%;
          background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(255, 255, 255, 0.14);
          color: #e2e8f0; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .expand-btn svg { width: 16px; height: 16px; }
        .footer {
          position: absolute; left: 10px; right: 10px; bottom: 10px;
          display: flex; align-items: center; justify-content: space-between;
          pointer-events: none; z-index: 3;
        }
        .counts {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(15, 23, 42, 0.78); border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 999px; padding: 3px 10px; font-size: 11px; color: #cbd5e1;
        }
        .c-item { display: inline-flex; align-items: center; gap: 4px; }
        .dot { width: 7px; height: 7px; border-radius: 50%; }
        .loading {
          position: absolute; inset: 0; display: flex; align-items: center;
          justify-content: center; color: #94a3b8; font-size: 13px;
        }
        ${TOOLTIP_STYLES}
      </style>
      <ha-card id="card">
        <div class="canvas-wrap">
          <div class="hdr">
            <div class="hdr-left">
              <span class="badge">${escapeHtml(title)}</span>
              <span class="filter-tag" id="floor-tag"></span>
            </div>
            <span class="expand-btn" title="Open Full Screen">
              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z"/></svg>
            </span>
          </div>
          <svg class="mini" id="svg"></svg>
          <div class="loading" id="loading" style="${this._initialized ? "display:none" : ""}">Building graph…</div>
          <div class="footer">
            <span class="counts" id="counts">Loading…</span>
            <span style="display:inline-flex;align-items:center;gap:6px">
              <span class="filter-tag" id="bundle-tag">Bundled</span>
              <span class="filter-tag" id="junk-tag">Clean</span>
            </span>
          </div>
        </div>
        <div class="tooltip" id="tooltip"></div>
      </ha-card>
    `;

    this.shadowRoot.getElementById("card")?.addEventListener("click", () => {
      if (this._baseData && this._hass) this._openFullscreen();
    });
  }

  private _renderFilteredMini(filters: PersistedFilters): void {
    if (!this._baseData || !this.shadowRoot) return;
    const floorFilters = normalizeFloorFilters(filters.floorFilters);
    const floorKey = getFloorLayoutKey(floorFilters);
    const kindFilters = filters.kindFilters;
    const bundleSimilar = Boolean(filters.bundleSimilar);
    this._lastFilterKey = `${filters.junkFilter}|${floorKey}|${bundleSimilar}|${kindFilters.area},${kindFilters.entity},${kindFilters.automation}`;
    this._data = buildFilteredGraph(this._baseData, {
      junkFilter: filters.junkFilter,
      floorFilters,
      bundleSimilar,
    });

    const floorTag = this.shadowRoot.getElementById("floor-tag");
    if (floorTag) {
      if (floorFilters.length > 0) {
        floorTag.textContent = formatFloorLabel(floorFilters);
        floorTag.title = floorFilters.join(", ");
        floorTag.classList.add("show");
      } else {
        floorTag.classList.remove("show");
      }
    }
    const bundleTag = this.shadowRoot.getElementById("bundle-tag");
    if (bundleTag) {
      bundleTag.classList.toggle("show", bundleSimilar);
    }
    const junkTag = this.shadowRoot.getElementById("junk-tag");
    if (junkTag) {
      junkTag.classList.toggle("show", Boolean(filters.junkFilter));
    }

    const countsEl = this.shadowRoot.getElementById("counts");
    if (countsEl) {
      countsEl.innerHTML = `
        <span class="c-item"><span class="dot" style="background:${COLORS.area.fill}"></span>${this._data.counts.area}</span>
        <span class="c-item"><span class="dot" style="background:${COLORS.entity.fill}"></span>${this._data.counts.entity}</span>
        <span class="c-item"><span class="dot" style="background:${COLORS.automation.fill}"></span>${this._data.counts.automation}</span>
      `;
    }

    if (this._controller) {
      this._controller.stop();
      this._controller = null;
    }
    const svgEl = this.shadowRoot.getElementById("svg") as SVGSVGElement | null;
    if (!svgEl) return;
    const tooltipEl = this.shadowRoot.getElementById("tooltip") ?? null;
    const savedPositions = getFloorPositions(this._layoutStore, floorKey);
    this._controller = mountForceGraph({
      svgEl,
      tooltipEl,
      rawData: this._data,
      isFullscreen: false,
      savedPositions,
      initialKindFilters: kindFilters,
      onNodeClick: () => this._openFullscreen(),
    });
  }

  private async _loadAndRender(): Promise<void> {
    if (!this._hass) return;
    this._loading = true;
    try {
      const [baseData, layoutStore] = await Promise.all([
        fetchBaseGraphData(this._hass, false),
        loadLayoutStore(this._hass, false),
      ]);
      this._baseData = baseData;
      this._layoutStore = layoutStore;
      this._initialized = true;

      const loadingEl = this.shadowRoot?.getElementById("loading");
      if (loadingEl) loadingEl.style.display = "none";

      const filters = getPersistedFilters(layoutStore, this._filterDefaults());
      this._renderFilteredMini(filters);
    } catch (err) {
      const loadingEl = this.shadowRoot?.getElementById("loading");
      if (loadingEl) {
        const msg = err instanceof Error ? err.message : String(err);
        loadingEl.textContent = `Graph error: ${msg}`;
      }
    } finally {
      this._loading = false;
    }
  }

  private _openFullscreen(): void {
    if (!this._hass || !this._baseData || !this._layoutStore) return;
    const tooltipEl = this.shadowRoot?.getElementById("tooltip");
    if (tooltipEl) tooltipEl.classList.remove("visible");
    const existing = document.querySelector(MODAL_TAG);
    if (existing) existing.remove();
    registerEntityGraphModal();
    const modal = document.createElement(MODAL_TAG) as EntityGraphFullscreen;
    document.body.appendChild(modal);
    modal.open(this._hass, this._baseData, this._layoutStore, {
      title: this._config.title || "Entity Graph",
      filterDefaults: this._filterDefaults(),
      onSyncCollapsed: (filters) => {
        this._renderFilteredMini(filters);
      },
    });
  }
}

registerEntityGraphModal();
registerEntityGraphEditor();

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, EntityGraphCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: "Helpmeet: Entity Graph",
    description: "Interactive force-directed graph of Home Assistant areas, entities, and automations.",
    preview: true,
    documentationURL: "https://github.com/Helpmeeters/entity-graph",
  });
}
