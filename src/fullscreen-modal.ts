import { mountForceGraph } from "./force-graph";
import { buildFilteredGraph } from "./graph";
import { fetchBaseGraphData } from "./ha-data";
import { COLORS, escapeHtml } from "./icons";
import {
  formatFloorLabel,
  getFloorLayoutKey,
  getFloorPositions,
  getPersistedFilters,
  normalizeFloorFilters,
  setFloorPositions,
  setPersistedBundleSimilar,
  setPersistedFloorFilters,
  setPersistedJunkFilter,
  setPersistedKindFilters,
} from "./storage";
import { buildTooltipHtml, TOOLTIP_STYLES } from "./tooltip";
import type {
  BaseGraphData,
  FilterDefaults,
  FilteredGraphData,
  ForceGraphController,
  GraphNode,
  Hass,
  KindFilters,
  LayoutStore,
  NodeKind,
  PersistedFilters,
} from "./types";

export const MODAL_TAG = "entity-graph-fullscreen";

export interface OpenModalOptions {
  title?: string;
  filterDefaults?: FilterDefaults;
  onSyncCollapsed?: (filters: PersistedFilters) => void;
}

export class EntityGraphFullscreen extends HTMLElement {
  private _controller: ForceGraphController | null = null;
  private _hass: Hass | null = null;
  private _baseData: BaseGraphData | null = null;
  private _layoutStore: LayoutStore | null = null;
  private _data: FilteredGraphData | null = null;
  private _title = "Entity Graph";
  private _onSyncCollapsed: ((filters: PersistedFilters) => void) | null = null;
  private _kindFilters: KindFilters = { area: true, entity: true, automation: true };
  private _junkFilter = true;
  private _bundleSimilar = true;
  private _floorFilters: string[] = [];
  private _floorOptions: string[] = [];
  private _floorMenuOpen = false;
  private _onKeyDown: (e: KeyboardEvent) => void;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (this._floorMenuOpen) {
          this._setFloorMenuOpen(false);
        } else {
          this.close();
        }
      }
    };
  }

  open(
    hass: Hass,
    baseData: BaseGraphData,
    layoutStore: LayoutStore,
    { title, filterDefaults, onSyncCollapsed }: OpenModalOptions = {},
  ): void {
    this._hass = hass;
    this._baseData = baseData;
    this._layoutStore = layoutStore;
    this._title = title || "Entity Graph";
    this._onSyncCollapsed = onSyncCollapsed || null;

    const persisted = getPersistedFilters(layoutStore, filterDefaults);
    this._kindFilters = { ...persisted.kindFilters };
    this._junkFilter = persisted.junkFilter;
    this._bundleSimilar = persisted.bundleSimilar;
    this._floorFilters = persisted.floorFilters;
    this._floorOptions = (baseData.floors || []).filter((o) => o && o !== "All");
    this._floorMenuOpen = false;

    this._data = buildFilteredGraph(baseData, {
      junkFilter: this._junkFilter,
      floorFilters: this._floorFilters,
      bundleSimilar: this._bundleSimilar,
    });

    this._render();
    document.addEventListener("keydown", this._onKeyDown);
    document.body.style.overflow = "hidden";
    this._mountGraph(this._data);
  }

  close(): void {
    document.removeEventListener("keydown", this._onKeyDown);
    document.body.style.overflow = "";
    if (this._controller) {
      const pos = this._controller.getPositions();
      if (pos && Object.keys(pos).length > 0 && this._layoutStore) {
        setFloorPositions(
          this._hass,
          this._layoutStore,
          getFloorLayoutKey(this._floorFilters),
          pos,
          true,
        );
      }
      this._controller.stop();
      this._controller = null;
    }
    if (this._onSyncCollapsed) {
      this._onSyncCollapsed(this._currentFilters());
    }
    if (this.parentNode) this.parentNode.removeChild(this);
  }

  private _currentFilters(): PersistedFilters {
    return {
      junkFilter: this._junkFilter,
      floorFilters: this._floorFilters,
      kindFilters: { ...this._kindFilters },
      bundleSimilar: this._bundleSimilar,
    };
  }

  private _updateStats(): void {
    const c = this._data?.counts || { area: 0, entity: 0, automation: 0, edges: 0 };
    const el = this.shadowRoot?.getElementById("stats");
    if (el) {
      el.textContent = `${c.area} areas · ${c.entity} entities · ${c.automation} automations · ${c.edges} links`;
    }
  }

  private _setFloorMenuOpen(open: boolean): void {
    this._floorMenuOpen = open;
    const menu = this.shadowRoot?.getElementById("floor-menu");
    const btn = this.shadowRoot?.getElementById("floor-btn");
    if (menu) menu.classList.toggle("open", open);
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  private _renderFloorMenuItems(): void {
    const menu = this.shadowRoot?.getElementById("floor-menu");
    if (!menu) return;
    const selectedSet = new Set(normalizeFloorFilters(this._floorFilters));
    const allChecked = selectedSet.size === 0 ? " checked" : "";
    const floorItemsHtml = (this._floorOptions || [])
      .map((opt) => {
        const checked = selectedSet.has(opt) ? " checked" : "";
        return `
          <button type="button" class="floor-opt${checked}" data-floor="${escapeHtml(opt)}">
            <span class="chk">✓</span>
            <span class="opt-label">${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");
    menu.innerHTML = `
      <button type="button" class="floor-opt${allChecked}" data-floor="__ALL__">
        <span class="chk">✓</span>
        <span class="opt-label">All Floors</span>
      </button>
      <div class="floor-divider"></div>
      ${floorItemsHtml}
    `;
  }

  private _updateFloorDropdownUI(): void {
    const btn = this.shadowRoot?.getElementById("floor-btn");
    const labelEl = this.shadowRoot?.getElementById("floor-btn-label");
    const menu = this.shadowRoot?.getElementById("floor-menu");
    const norm = normalizeFloorFilters(this._floorFilters);
    const selectedSet = new Set(norm);
    if (labelEl) labelEl.textContent = formatFloorLabel(norm);
    if (btn) {
      btn.classList.toggle("active-filter", norm.length > 0);
      btn.title = norm.length ? `Floors: ${norm.join(", ")}` : "Filter by floor";
    }
    if (menu) {
      menu.querySelectorAll(".floor-opt").forEach((el) => {
        const val = el.getAttribute("data-floor") || "";
        const isChecked = val === "__ALL__" ? norm.length === 0 : selectedSet.has(val);
        el.classList.toggle("checked", isChecked);
      });
    }
  }

  private _applyFiltersAndRemount(): void {
    if (!this._baseData) return;
    this._hidePinned();
    this._data = buildFilteredGraph(this._baseData, {
      junkFilter: this._junkFilter,
      floorFilters: this._floorFilters,
      bundleSimilar: this._bundleSimilar,
    });
    this._updateStats();
    this._mountGraph(this._data);
    if (this._onSyncCollapsed) {
      const sync = this._onSyncCollapsed;
      const snapshot = this._currentFilters();
      setTimeout(() => sync(snapshot), 60);
    }
  }

  private _render(): void {
    if (!this.shadowRoot) return;
    const c = this._data?.counts || { area: 0, entity: 0, automation: 0, edges: 0 };
    const selectedSet = new Set(normalizeFloorFilters(this._floorFilters));
    const floorItemsHtml = (this._floorOptions || [])
      .map((opt) => {
        const checked = selectedSet.has(opt) ? " checked" : "";
        return `
          <button type="button" class="floor-opt${checked}" data-floor="${escapeHtml(opt)}">
            <span class="chk">✓</span>
            <span class="opt-label">${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");
    const allChecked = selectedSet.size === 0 ? " checked" : "";
    const floorLabel = formatFloorLabel(this._floorFilters);
    const floorActiveClass = selectedSet.size > 0 ? " active-filter" : "";

    this.shadowRoot.innerHTML = `
      <style>
        :host { position: fixed; inset: 0; z-index: 99999; display: block; }
        .overlay {
          position: fixed; inset: 0;
          background: radial-gradient(circle at 50% 45%, #111827, #070b14);
          display: flex; flex-direction: column; color: #f8fafc;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          isolation: isolate;
        }
        .topbar {
          position: absolute; top: 14px; left: 16px; right: 16px; z-index: 10;
          display: flex; flex-wrap: wrap; align-items: center; gap: 8px; pointer-events: none;
        }
        .bar-group {
          display: flex; align-items: center; gap: 6px;
          background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px; padding: 5px 10px; pointer-events: auto;
        }
        .title { font-weight: 600; font-size: 13.5px; padding: 0 4px; white-space: nowrap; }
        .stats { font-size: 11.5px; color: #94a3b8; padding-right: 4px; white-space: nowrap; }
        .search {
          background: transparent; border: none; outline: none; color: #f8fafc;
          font-size: 16px; width: 140px; padding: 2px 4px;
        }
        .search::placeholder { color: #64748b; }
        .floor-dropdown {
          position: relative; display: inline-flex; align-items: center;
        }
        .floor-btn {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(255, 255, 255, 0.08); color: #f8fafc;
          border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 999px;
          padding: 4px 10px; font-size: 12px; outline: none; cursor: pointer;
          white-space: nowrap; transition: background 0.15s, border-color 0.15s;
        }
        .floor-btn:hover { background: rgba(255, 255, 255, 0.14); }
        .floor-btn.active-filter {
          background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0;
        }
        .floor-btn .chev { font-size: 10px; opacity: 0.75; }
        .floor-menu {
          position: absolute; top: calc(100% + 8px); left: 0; min-width: 190px;
          background: #0f172a; border: 1px solid rgba(148, 163, 184, 0.28);
          border-radius: 12px; padding: 6px; z-index: 30;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65);
          display: none; flex-direction: column; gap: 2px;
        }
        .floor-menu.open { display: flex; }
        .floor-divider {
          height: 1px; background: rgba(148, 163, 184, 0.16); margin: 4px 2px;
        }
        .floor-opt {
          display: flex; align-items: center; gap: 8px; width: 100%;
          background: transparent; border: none; color: #cbd5e1;
          border-radius: 8px; padding: 6px 8px; font-size: 12.5px;
          text-align: left; cursor: pointer; transition: background 0.12s, color 0.12s;
        }
        .floor-opt:hover { background: rgba(255, 255, 255, 0.08); color: #f8fafc; }
        .floor-opt .chk {
          width: 16px; height: 16px; border-radius: 4px;
          border: 1px solid rgba(148, 163, 184, 0.45);
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 11px; color: transparent; flex-shrink: 0;
          transition: background 0.12s, border-color 0.12s, color 0.12s;
        }
        .floor-opt.checked { color: #f8fafc; font-weight: 500; }
        .floor-opt.checked .chk {
          background: #10b981; border-color: #34d399; color: #052e16; font-weight: 700;
        }
        .pill {
          display: inline-flex; align-items: center; gap: 5px;
          border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.06);
          color: #e2e8f0; border-radius: 999px; padding: 4px 10px; font-size: 12px;
          cursor: pointer; transition: opacity 0.15s, background 0.15s, border-color 0.15s; white-space: nowrap;
        }
        .pill.off { opacity: 0.38; background: transparent; }
        .pill.active-filter {
          background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0;
        }
        .pill:hover { background: rgba(255, 255, 255, 0.14); }
        .pill.active-filter:hover { background: rgba(16, 185, 129, 0.32); }
        .dot { width: 8px; height: 8px; border-radius: 50%; }
        .spacer { flex: 1; }
        .btn {
          border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.07);
          color: #f8fafc; border-radius: 999px; padding: 5px 11px; font-size: 12px;
          cursor: pointer; white-space: nowrap;
        }
        .btn:hover { background: rgba(255, 255, 255, 0.16); }
        .btn-close {
          width: 32px; height: 32px; padding: 0;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 16px; font-weight: 600;
        }
        svg.canvas { position: relative; z-index: 1; width: 100%; height: 100%; display: block; }
        .legend {
          position: absolute; left: 16px; bottom: 16px; z-index: 10;
          display: flex; align-items: center; gap: 12px;
          background: rgba(15, 23, 42, 0.82); border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 999px; padding: 6px 14px; font-size: 11.5px; color: #cbd5e1;
        }
        .leg-item { display: inline-flex; align-items: center; gap: 6px; }
        .inspector-stack {
          position: absolute; right: 16px; top: 68px; width: 300px;
          max-height: calc(100vh - 96px); z-index: 12;
          display: flex; flex-direction: column; gap: 10px;
          pointer-events: none;
        }
        .pinned {
          width: 100%; box-sizing: border-box;
          flex: 0 1 auto; min-height: 0; overflow-y: auto;
          background: #0f172a; border: 1px solid rgba(148, 163, 184, 0.28);
          border-radius: 14px; padding: 12px; box-shadow: 0 18px 42px rgba(0, 0, 0, 0.65);
          display: none; pointer-events: auto;
        }
        .pinned.open { display: block; }
        .pinned-bar {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 6px; font-size: 10.5px; text-transform: uppercase;
          letter-spacing: 0.05em; color: #94a3b8;
        }
        .pinned-close { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 14px; padding: 0 4px; }
        .pinned-close:hover { color: #fff; }
        ${TOOLTIP_STYLES}
        .inspector-stack .tooltip {
          position: static; width: 100%; max-width: none; box-sizing: border-box;
          flex: 0 1 auto; min-height: 0; overflow-y: auto;
          pointer-events: none;
        }
      </style>
      <div class="overlay">
        <div class="topbar">
          <div class="bar-group">
            <span class="title">${escapeHtml(this._title)}</span>
            <span class="stats" id="stats">${c.area} areas · ${c.entity} entities · ${c.automation} automations · ${c.edges} links</span>
          </div>
          <div class="bar-group">
            <div class="floor-dropdown" id="floor-dropdown">
              <button type="button" class="floor-btn${floorActiveClass}" id="floor-btn" aria-haspopup="listbox" aria-expanded="false" title="Filter by floor">
                <span id="floor-btn-label">${escapeHtml(floorLabel)}</span>
                <span class="chev">▾</span>
              </button>
              <div class="floor-menu" id="floor-menu" role="listbox" aria-multiselectable="true">
                <button type="button" class="floor-opt${allChecked}" data-floor="__ALL__">
                  <span class="chk">✓</span>
                  <span class="opt-label">All Floors</span>
                </button>
                <div class="floor-divider"></div>
                ${floorItemsHtml}
              </div>
            </div>
            <button class="pill ${this._junkFilter ? "active-filter" : "off"}" id="btn-junk" title="Hide secondary device entities that have no relationships other than their area">
              Hide Junk
            </button>
            <button class="pill ${this._bundleSimilar ? "active-filter" : "off"}" id="btn-bundle" title="Bundle entities that share the exact same set of relationships into Nx circles">
              Bundle
            </button>
          </div>
          <div class="bar-group">
            <input class="search" id="search" type="text" placeholder="Search…" />
          </div>
          <div class="bar-group">
            <button class="pill ${this._kindFilters.area ? "" : "off"}" data-kind="area"><span class="dot" style="background:${COLORS.area.fill}"></span>Areas</button>
            <button class="pill ${this._kindFilters.entity ? "" : "off"}" data-kind="entity"><span class="dot" style="background:${COLORS.entity.fill}"></span>Entities</button>
            <button class="pill ${this._kindFilters.automation ? "" : "off"}" data-kind="automation"><span class="dot" style="background:${COLORS.automation.fill}"></span>Automations</button>
          </div>
          <div class="spacer"></div>
          <div class="bar-group">
            <button class="btn" id="btn-fit">Fit</button>
            <button class="btn" id="btn-reset" title="Clear saved node positions for this floor and re-layout">Reset Layout</button>
            <button class="btn" id="btn-refresh">Refresh</button>
            <button class="btn btn-close" id="btn-close" title="Close (Esc)">✕</button>
          </div>
        </div>
        <svg class="canvas" id="svg"></svg>
        <div class="legend">
          <span class="leg-item"><span class="dot" style="background:${COLORS.area.fill}"></span>Area</span>
          <span class="leg-item"><span class="dot" style="background:${COLORS.entity.fill}"></span>Entity</span>
          <span class="leg-item"><span class="dot" style="background:${COLORS.automation.fill}"></span>Automation</span>
          <span style="color:#64748b">· Drag nodes (auto-saved) · Scroll to zoom · Click node to inspect</span>
        </div>
        <div class="inspector-stack">
          <div class="pinned" id="pinned"></div>
          <div class="tooltip" id="tooltip"></div>
        </div>
      </div>
    `;

    const root = this.shadowRoot;
    root.getElementById("btn-close")?.addEventListener("click", () => this.close());
    root.getElementById("btn-fit")?.addEventListener("click", () => this._controller?.fit());

    root.getElementById("btn-reset")?.addEventListener("click", () => {
      if (!this._layoutStore || !this._data) return;
      const floorKey = getFloorLayoutKey(this._floorFilters);
      setFloorPositions(this._hass, this._layoutStore, floorKey, null, true);
      this._mountGraph(this._data);
      const freshPos = this._controller?.getPositions();
      if (freshPos) setFloorPositions(this._hass, this._layoutStore, floorKey, freshPos, true);
      if (this._onSyncCollapsed) {
        this._onSyncCollapsed(this._currentFilters());
      }
    });

    const floorDropdown = root.getElementById("floor-dropdown");
    const floorBtn = root.getElementById("floor-btn");
    const floorMenu = root.getElementById("floor-menu");
    floorBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this._setFloorMenuOpen(!this._floorMenuOpen);
    });
    floorMenu?.addEventListener("click", (e) => {
      const target = e.target as HTMLElement | null;
      const optBtn = target?.closest(".floor-opt");
      if (!optBtn) return;
      e.stopPropagation();
      const val = optBtn.getAttribute("data-floor") || "";
      if (this._controller && this._layoutStore) {
        const prevPos = this._controller.getPositions();
        if (prevPos && Object.keys(prevPos).length) {
          setFloorPositions(
            this._hass,
            this._layoutStore,
            getFloorLayoutKey(this._floorFilters),
            prevPos,
            false,
          );
        }
      }
      if (val === "__ALL__") {
        this._floorFilters = [];
      } else {
        const set = new Set(normalizeFloorFilters(this._floorFilters));
        if (set.has(val)) {
          set.delete(val);
        } else {
          set.add(val);
        }
        this._floorFilters = normalizeFloorFilters([...set]);
      }
      this._updateFloorDropdownUI();
      if (this._layoutStore) {
        setPersistedFloorFilters(this._hass, this._layoutStore, this._floorFilters);
      }
      this._applyFiltersAndRemount();
    });
    root.querySelector(".overlay")?.addEventListener("click", (e) => {
      const target = e.target as Node | null;
      if (this._floorMenuOpen && floorDropdown && target && !floorDropdown.contains(target)) {
        this._setFloorMenuOpen(false);
      }
    });

    const junkBtn = root.getElementById("btn-junk");
    junkBtn?.addEventListener("click", () => {
      this._junkFilter = !this._junkFilter;
      junkBtn.classList.toggle("active-filter", this._junkFilter);
      junkBtn.classList.toggle("off", !this._junkFilter);
      if (this._layoutStore) {
        setPersistedJunkFilter(this._hass, this._layoutStore, this._junkFilter);
      }
      this._applyFiltersAndRemount();
    });

    const bundleBtn = root.getElementById("btn-bundle");
    bundleBtn?.addEventListener("click", () => {
      this._bundleSimilar = !this._bundleSimilar;
      bundleBtn.classList.toggle("active-filter", this._bundleSimilar);
      bundleBtn.classList.toggle("off", !this._bundleSimilar);
      if (this._layoutStore) {
        setPersistedBundleSimilar(this._hass, this._layoutStore, this._bundleSimilar);
      }
      this._applyFiltersAndRemount();
    });

    root.getElementById("btn-refresh")?.addEventListener("click", async () => {
      if (!this._hass) return;
      const statsEl = root.getElementById("stats");
      if (statsEl) statsEl.textContent = "Refreshing…";
      this._baseData = await fetchBaseGraphData(this._hass, true);
      this._floorOptions = (this._baseData.floors || []).filter((o) => o && o !== "All");
      this._renderFloorMenuItems();
      this._updateFloorDropdownUI();
      this._applyFiltersAndRemount();
    });

    const searchEl = root.getElementById("search") as HTMLInputElement | null;
    searchEl?.addEventListener("input", () => {
      this._controller?.setSearch(searchEl.value);
    });
    searchEl?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const hit = this._controller?.findFirstMatch(searchEl.value);
        if (hit) {
          this._controller?.focusNode(hit.id);
          this._showPinned(hit);
        }
      }
    });

    root.querySelectorAll(".pill[data-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-kind") as NodeKind | null;
        if (!k) return;
        this._kindFilters[k] = !this._kindFilters[k];
        btn.classList.toggle("off", !this._kindFilters[k]);
        if (this._layoutStore) {
          setPersistedKindFilters(this._hass, this._layoutStore, this._kindFilters);
        }
        this._controller?.setFilters(this._kindFilters);
        if (this._onSyncCollapsed) {
          this._onSyncCollapsed(this._currentFilters());
        }
      });
    });

    root.getElementById("svg")?.addEventListener("click", () => this._hidePinned());
  }

  private _showPinned(node: GraphNode): void {
    const el = this.shadowRoot?.getElementById("pinned");
    if (!el) return;
    el.innerHTML = `
      <div class="pinned-bar"><span>Selected Node</span><button class="pinned-close" id="p-close">✕</button></div>
      ${buildTooltipHtml(node, 100, true)}
    `;
    el.classList.add("open");
    el.querySelector("#p-close")?.addEventListener("click", () => this._hidePinned());
    el.querySelectorAll(".tt-conn-btn").forEach((item) => {
      item.addEventListener("click", () => {
        const targetId = item.getAttribute("data-node-id");
        if (!targetId) return;
        const targetNode = this._data?.nodes.find((n) => n.id === targetId);
        if (targetNode) {
          this._controller?.focusNode(targetId);
          this._showPinned(targetNode);
        }
      });
    });
  }

  private _hidePinned(): void {
    const el = this.shadowRoot?.getElementById("pinned");
    if (el) el.classList.remove("open");
  }

  private _mountGraph(data: FilteredGraphData): void {
    if (this._controller) {
      this._controller.stop();
      this._controller = null;
    }
    const svgEl = this.shadowRoot?.getElementById("svg") as SVGSVGElement | null;
    if (!svgEl) return;
    const tooltipEl = this.shadowRoot?.getElementById("tooltip") ?? null;
    const floorKey = getFloorLayoutKey(this._floorFilters);
    const savedPositions = getFloorPositions(this._layoutStore, floorKey);

    this._controller = mountForceGraph({
      svgEl,
      tooltipEl,
      rawData: data,
      isFullscreen: true,
      savedPositions,
      initialKindFilters: this._kindFilters,
      onNodeClick: (node) => this._showPinned(node),
      onPositionsSaved: (positions, immediate) => {
        if (this._layoutStore) {
          setFloorPositions(this._hass, this._layoutStore, floorKey, positions, immediate);
        }
        if (this._onSyncCollapsed) {
          this._onSyncCollapsed(this._currentFilters());
        }
      },
    });
    const searchEl = this.shadowRoot?.getElementById("search") as HTMLInputElement | null;
    if (searchEl?.value) this._controller.setSearch(searchEl.value);
  }
}

export function registerEntityGraphModal(): void {
  if (!customElements.get(MODAL_TAG)) {
    customElements.define(MODAL_TAG, EntityGraphFullscreen);
  }
}
