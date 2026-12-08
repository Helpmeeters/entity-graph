import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import {
  getFloorPositions,
  getPersistedFilters,
  LAYOUT_STORAGE_KEY,
  loadLayoutStore,
  resetStorageCache,
  setFloorPositions,
  setPersistedBundleSimilar,
  setPersistedFloorFilters,
  setPersistedJunkFilter,
  setPersistedKindFilters,
} from "../src/storage";
import type { Hass } from "../src/types";

class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  key(index: number): string | null {
    return [...this.map.keys()][index] ?? null;
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

beforeEach(() => {
  resetStorageCache();
  Object.defineProperty(globalThis, "localStorage", {
    value: new MemoryStorage(),
    configurable: true,
    writable: true,
  });
});

describe("storage persistence (HA user_data + localStorage fallback)", () => {
  it("loads from HA frontend/get_user_data using entity_graph_layouts key", async () => {
    const calls: Array<Record<string, unknown>> = [];
    const hass: Hass = {
      callWS: async <T = unknown>(msg: Record<string, unknown>) => {
        calls.push(msg);
        return {
          value: {
            junkFilter: false,
            bundleSimilar: false,
            floorFilters: ["Upstairs"],
            kindFilters: { area: true, entity: false, automation: true },
            floors: { Upstairs: { positions: { "area:bed": [10, 20] } } },
          },
        } as T;
      },
    };

    const store = await loadLayoutStore(hass, true);
    assert.deepEqual(calls, [{ type: "frontend/get_user_data", key: LAYOUT_STORAGE_KEY }]);
    assert.equal(LAYOUT_STORAGE_KEY, "entity_graph_layouts");
    const filters = getPersistedFilters(store);
    assert.equal(filters.junkFilter, false);
    assert.equal(filters.bundleSimilar, false);
    assert.deepEqual(filters.floorFilters, ["Upstairs"]);
    assert.deepEqual(filters.kindFilters, { area: true, entity: false, automation: true });
    assert.deepEqual(getFloorPositions(store, "Upstairs"), { "area:bed": [10, 20] });
  });

  it("falls back to localStorage when HA WS fails or is unavailable", async () => {
    localStorage.setItem(
      LAYOUT_STORAGE_KEY,
      JSON.stringify({
        junkFilter: true,
        floorFilters: ["Basement", "Main"],
        bundleSimilar: false,
        kindFilters: { area: true, entity: true, automation: false },
        floors: {},
      }),
    );

    const hass: Hass = {
      callWS: async () => {
        throw new Error("ws offline");
      },
    };

    const store = await loadLayoutStore(hass, true);
    const filters = getPersistedFilters(store);
    assert.equal(filters.junkFilter, true);
    assert.equal(filters.bundleSimilar, false);
    assert.deepEqual(filters.floorFilters, ["Basement", "Main"]);
    assert.deepEqual(filters.kindFilters, { area: true, entity: true, automation: false });
  });

  it("respects card config defaults when layoutStore has no persisted preference yet", async () => {
    const store = await loadLayoutStore(null, true);
    const defaults = getPersistedFilters(store, {
      junkFilterDefault: false,
      bundleSimilarDefault: false,
    });
    assert.equal(defaults.junkFilter, false);
    assert.equal(defaults.bundleSimilar, false);
    assert.deepEqual(defaults.floorFilters, []);
    assert.deepEqual(defaults.kindFilters, { area: true, entity: true, automation: true });

    const std = getPersistedFilters(store);
    assert.equal(std.junkFilter, true);
    assert.equal(std.bundleSimilar, true);
  });

  it("persists filter mutations and floor positions to frontend/set_user_data and localStorage", async () => {
    const wsWrites: Array<Record<string, unknown>> = [];
    const hass: Hass = {
      callWS: async <T = unknown>(msg: Record<string, unknown>) => {
        if (msg.type === "frontend/set_user_data") {
          wsWrites.push(msg);
        }
        return {} as T;
      },
    };

    const store = await loadLayoutStore(hass, true);
    setPersistedJunkFilter(hass, store, false);
    setPersistedBundleSimilar(hass, store, false);
    setPersistedFloorFilters(hass, store, ["Second", "First"]);
    setPersistedKindFilters(hass, store, { area: true, entity: true, automation: false });
    setFloorPositions(hass, store, "First+Second", { "area:hall": [1.5, -2.5] }, true);

    assert.equal(wsWrites.length, 5);
    const lastWrite = wsWrites[wsWrites.length - 1];
    assert.equal(lastWrite.key, LAYOUT_STORAGE_KEY);
    const saved = JSON.parse(localStorage.getItem(LAYOUT_STORAGE_KEY) || "{}");
    assert.equal(saved.junkFilter, false);
    assert.equal(saved.bundleSimilar, false);
    assert.deepEqual(saved.floorFilters, ["First", "Second"]);
    assert.deepEqual(saved.kindFilters, { area: true, entity: true, automation: false });
    assert.deepEqual(saved.floors["First+Second"].positions, { "area:hall": [1.5, -2.5] });

    // Clearing floor positions removes entry
    setFloorPositions(hass, store, "First+Second", null, true);
    assert.equal(getFloorPositions(store, "First+Second"), null);
  });
});
