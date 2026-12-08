import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { fetchBaseGraphData, resetBaseGraphCache } from "../src/ha-data";
import type { Hass } from "../src/types";

beforeEach(() => {
  resetBaseGraphCache();
});

describe("fetchBaseGraphData", () => {
  it("builds base graph from HA registries, states, and search/related without external helper entities", async () => {
    const hass: Hass = {
      states: {
        "light.living_lamp": {
          state: "on",
          attributes: { friendly_name: "Living Lamp", brightness: 128 },
        },
        "sensor.living_diag": {
          state: "ok",
          attributes: { friendly_name: "Living Diagnostic" },
        },
        "sensor.auto_diag": {
          state: "warn",
          attributes: { friendly_name: "Auto Referenced Diagnostic" },
        },
        "light.all_living": {
          state: "on",
          attributes: {
            friendly_name: "All Living Lights",
            entity_id: ["light.living_lamp"],
          },
        },
        "automation.evening": {
          state: "on",
          attributes: {
            friendly_name: "Evening Lights",
            mode: "restart",
            last_triggered: "2026-12-08T00:00:00Z",
          },
        },
      },
      callWS: async <T = unknown>(msg: Record<string, unknown>) => {
        switch (msg.type) {
          case "config/area_registry/list":
            return [{ area_id: "living", name: "Living Room", icon: "mdi:sofa", floor_id: "f1" }] as T;
          case "config/device_registry/list":
            return [{ id: "dev_lamp", name: "Lamp Device", area_id: "living" }] as T;
          case "config/entity_registry/list":
            return [
              { entity_id: "light.living_lamp", device_id: "dev_lamp" },
              { entity_id: "sensor.living_diag", device_id: "dev_lamp", entity_category: "diagnostic" },
              { entity_id: "sensor.auto_diag", device_id: "dev_lamp", entity_category: "diagnostic" },
            ] as T;
          case "config/floor_registry/list":
            return [{ floor_id: "f1", name: "Main Floor" }] as T;
          case "search/related":
            return {
              entity: ["light.living_lamp", "sensor.auto_diag"],
              area: ["living"],
            } as T;
          default:
            return [] as T;
        }
      },
    };

    const data = await fetchBaseGraphData(hass, true);
    assert.deepEqual(data.floors, ["Main Floor"]);
    assert.equal(data.nodesMap.has("floor:f1"), true);
    assert.equal(data.nodesMap.get("floor:f1")?.kind, "floor");
    assert.equal(data.nodesMap.get("floor:f1")?.name, "Main Floor");
    assert.equal((data.nodesMap.get("floor:f1")?.radius ?? 0) > (data.nodesMap.get("area:living")?.radius ?? 0), true);
    assert.equal(data.nodesMap.has("area:living"), true);
    assert.equal(data.nodesMap.get("area:living")?.floor, "Main Floor");
    assert.equal(data.nodesMap.get("light.living_lamp")?.areaId, "living");
    assert.equal(data.nodesMap.get("light.living_lamp")?.brightness, "50%");

    // Unreferenced diagnostic entity is excluded; automation-referenced diagnostic entity is kept
    assert.equal(data.nodesMap.has("sensor.living_diag"), false);
    assert.equal(data.nodesMap.has("sensor.auto_diag"), true);

    const edgeKeys = new Set(data.edges.map((e) => `${e.source}->${e.target}:${e.rel}`));
    assert.equal(edgeKeys.has("area:living->floor:f1:floor_area"), true);
    assert.equal(edgeKeys.has("light.living_lamp->area:living:area_member"), true);
    assert.equal(edgeKeys.has("automation.evening->light.living_lamp:automation_entity"), true);
    assert.equal(edgeKeys.has("automation.evening->area:living:automation_area"), true);
    assert.equal(edgeKeys.has("light.living_lamp->light.all_living:group_member"), true);
  });
});
