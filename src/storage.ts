import type {
  FilterDefaults,
  Hass,
  KindFilters,
  LayoutStore,
  NodePositions,
  PersistedFilters,
} from "./types";

export const LAYOUT_STORAGE_KEY = "entity_graph_layouts";

const DEFAULT_KIND_FILTERS: KindFilters = {
  area: true,
  entity: true,
  automation: true,
};

let cachedLayoutStore: LayoutStore | null = null;
let saveLayoutTimer: ReturnType<typeof setTimeout> | null = null;

export function resetStorageCache(): void {
  cachedLayoutStore = null;
  if (saveLayoutTimer) {
    clearTimeout(saveLayoutTimer);
    saveLayoutTimer = null;
  }
}

export function normalizeFloorFilters(floorFilters: unknown): string[] {
  if (!Array.isArray(floorFilters)) {
    if (typeof floorFilters === "string" && floorFilters && floorFilters !== "All") {
      return [floorFilters];
    }
    return [];
  }
  return [
    ...new Set(
      floorFilters.filter((f): f is string => typeof f === "string" && f.length > 0 && f !== "All"),
    ),
  ].sort();
}

export function getFloorLayoutKey(floorFilters: unknown): string {
  const norm = normalizeFloorFilters(floorFilters);
  return norm.length ? norm.join("+") : "All";
}

export function formatFloorLabel(floorFilters: unknown): string {
  const norm = normalizeFloorFilters(floorFilters);
  if (norm.length === 0) return "All Floors";
  if (norm.length <= 2) return norm.join(", ");
  return `${norm.length} floors`;
}

export function getPersistedFilters(
  layoutStore: LayoutStore | null | undefined,
  defaults: FilterDefaults = {},
): PersistedFilters {
  const junkDefault = defaults.junkFilterDefault ?? true;
  const bundleDefault = defaults.bundleSimilarDefault ?? true;
  return {
    junkFilter:
      typeof layoutStore?.junkFilter === "boolean" ? layoutStore.junkFilter : junkDefault,
    floorFilters: normalizeFloorFilters(layoutStore?.floorFilters),
    kindFilters: {
      ...DEFAULT_KIND_FILTERS,
      ...(layoutStore?.kindFilters ?? {}),
    },
    bundleSimilar:
      typeof layoutStore?.bundleSimilar === "boolean" ? layoutStore.bundleSimilar : bundleDefault,
  };
}

function normalizeStoreShape(raw: unknown): LayoutStore {
  const obj = raw && typeof raw === "object" ? (raw as Partial<LayoutStore>) : {};
  const store: LayoutStore = {
    kindFilters: {
      ...DEFAULT_KIND_FILTERS,
      ...(obj.kindFilters && typeof obj.kindFilters === "object" ? obj.kindFilters : {}),
    },
    floors: obj.floors && typeof obj.floors === "object" ? obj.floors : {},
  };
  if (typeof obj.junkFilter === "boolean") store.junkFilter = obj.junkFilter;
  if (typeof obj.bundleSimilar === "boolean") store.bundleSimilar = obj.bundleSimilar;
  if (Array.isArray(obj.floorFilters)) store.floorFilters = normalizeFloorFilters(obj.floorFilters);
  return store;
}

export async function loadLayoutStore(hass: Hass | null | undefined, force = false): Promise<LayoutStore> {
  if (!force && cachedLayoutStore) {
    return cachedLayoutStore;
  }
  let rawStore: unknown = null;
  if (hass?.callWS) {
    try {
      const res = await hass.callWS<{ value?: unknown }>({
        type: "frontend/get_user_data",
        key: LAYOUT_STORAGE_KEY,
      });
      if (res?.value && typeof res.value === "object") {
        rawStore = res.value;
      }
    } catch (e) {
      console.warn("frontend/get_user_data failed:", e);
    }
  }
  if (!rawStore && typeof localStorage !== "undefined") {
    try {
      const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
      if (raw) rawStore = JSON.parse(raw);
    } catch {
      // Ignore storage errors (private browsing / quota / parse error)
    }
  }
  const store = normalizeStoreShape(rawStore);
  cachedLayoutStore = store;
  return store;
}

export function scheduleSaveLayoutStore(
  hass: Hass | null | undefined,
  store: LayoutStore,
  immediate = false,
): void {
  cachedLayoutStore = store;
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage errors
    }
  }

  const doSave = async (): Promise<void> => {
    if (!hass?.callWS) return;
    try {
      await hass.callWS({
        type: "frontend/set_user_data",
        key: LAYOUT_STORAGE_KEY,
        value: store,
      });
    } catch (e) {
      console.warn("frontend/set_user_data failed:", e);
    }
  };

  if (saveLayoutTimer) {
    clearTimeout(saveLayoutTimer);
    saveLayoutTimer = null;
  }
  if (immediate) {
    void doSave();
  } else {
    saveLayoutTimer = setTimeout(() => {
      saveLayoutTimer = null;
      void doSave();
    }, 350);
  }
}

export function getFloorPositions(
  store: LayoutStore | null | undefined,
  floorKey: string,
): NodePositions | null {
  return store?.floors?.[floorKey]?.positions || null;
}

export function setFloorPositions(
  hass: Hass | null | undefined,
  store: LayoutStore,
  floorKey: string,
  positions: NodePositions | null,
  immediate = false,
): void {
  if (!store.floors) store.floors = {};
  if (positions) {
    store.floors[floorKey] = { positions };
  } else {
    delete store.floors[floorKey];
  }
  scheduleSaveLayoutStore(hass, store, immediate);
}

export function setPersistedJunkFilter(
  hass: Hass | null | undefined,
  store: LayoutStore,
  enabled: boolean,
): void {
  store.junkFilter = Boolean(enabled);
  scheduleSaveLayoutStore(hass, store, true);
}

export function setPersistedFloorFilters(
  hass: Hass | null | undefined,
  store: LayoutStore,
  floorFilters: string[],
): void {
  store.floorFilters = normalizeFloorFilters(floorFilters);
  scheduleSaveLayoutStore(hass, store, true);
}

export function setPersistedBundleSimilar(
  hass: Hass | null | undefined,
  store: LayoutStore,
  enabled: boolean,
): void {
  store.bundleSimilar = Boolean(enabled);
  scheduleSaveLayoutStore(hass, store, true);
}

export function setPersistedKindFilters(
  hass: Hass | null | undefined,
  store: LayoutStore,
  kindFilters: KindFilters,
): void {
  store.kindFilters = { ...kindFilters };
  scheduleSaveLayoutStore(hass, store, true);
}
