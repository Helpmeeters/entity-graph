import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isKioskSatelliteDevice,
  isPrimaryDeviceEntity,
  isSecondaryJunkEntity,
} from "../src/classify";
import {
  buildFilteredGraph,
  buildNeighborMap,
  computeHighlightSets,
  computeViaAutomationConnections,
  isHighlightedEdge,
  matchesNodeSearch,
  snapshotPositions,
} from "../src/graph";
import { ICONS } from "../src/icons";
import { formatFloorLabel, getFloorLayoutKey, normalizeFloorFilters } from "../src/storage";
import { buildTooltipHtml } from "../src/tooltip";
import type { BaseGraphData, BaseGraphNode, EdgeRel, GraphEdge } from "../src/types";

function makeFloor(id: string, name: string, opts: Partial<BaseGraphNode> = {}): BaseGraphNode {
  return {
    id: `floor:${id}`,
    rawId: id,
    kind: "floor",
    name,
    iconPath: ICONS.floor,
    floorId: id,
    floor: name,
    radius: 22,
    active: true,
    isSecondaryJunk: false,
    ...opts,
  };
}

function makeArea(
  id: string,
  name: string,
  floor: string | null,
  opts: Partial<BaseGraphNode> = {},
): BaseGraphNode {
  return {
    id: `area:${id}`,
    rawId: id,
    kind: "area",
    name,
    iconPath: ICONS.area,
    floorId: floor ? floor.toLowerCase().replace(/\s+/g, "_") : null,
    floor,
    radius: 16,
    active: true,
    isSecondaryJunk: false,
    ...opts,
  };
}

function makeEntity(
  id: string,
  name: string,
  opts: Partial<BaseGraphNode> = {},
): BaseGraphNode {
  const domain = id.split(".")[0];
  return {
    id,
    rawId: id,
    kind: "entity",
    domain,
    name,
    iconPath: ICONS.entity,
    state: "off",
    areaId: null,
    areaName: null,
    floor: null,
    radius: 10.5,
    active: false,
    isSecondaryJunk: false,
    ...opts,
  };
}

function makeAutomation(
  id: string,
  name: string,
  opts: Partial<BaseGraphNode> = {},
): BaseGraphNode {
  return {
    id,
    rawId: id,
    kind: "automation",
    domain: "automation",
    name,
    iconPath: ICONS.automation,
    state: "on",
    mode: "single",
    areaId: null,
    areaName: null,
    floor: null,
    radius: 13,
    active: true,
    isSecondaryJunk: false,
    ...opts,
  };
}

function makeBaseData(nodes: BaseGraphNode[], edges: GraphEdge[], floors: string[]): BaseGraphData {
  return {
    nodesMap: new Map(nodes.map((n) => [n.id, n])),
    edges,
    floors,
  };
}

describe("entity classification (primary vs secondary junk)", () => {
  it("classifies primary device domains and climate/occupancy/opening sensors", () => {
    const sat = new Set<string>();
    const withPrimary = new Set<string>(["dev1"]);

    assert.equal(
      isPrimaryDeviceEntity("light.lamp", "light", null, { entity_id: "light.lamp", device_id: "dev1" }, null, sat),
      true,
    );
    assert.equal(
      isPrimaryDeviceEntity("binary_sensor.hall_motion", "binary_sensor", "motion", { entity_id: "binary_sensor.hall_motion", device_id: "dev2" }, null, sat),
      true,
    );
    assert.equal(
      isPrimaryDeviceEntity("binary_sensor.front_door", "binary_sensor", "door", { entity_id: "binary_sensor.front_door", device_id: "dev2" }, null, sat),
      true,
    );
    assert.equal(
      isPrimaryDeviceEntity("sensor.office_temp", "sensor", "temperature", { entity_id: "sensor.office_temp", device_id: "dev2" }, null, sat),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("sensor.office_temp", "sensor", "temperature", { entity_id: "sensor.office_temp", device_id: "dev2" }, null, sat, withPrimary),
      false,
    );
  });

  it("flags diagnostic, config, bermuda, trouble, battery, aux domains, and secondary device sensors as junk", () => {
    const sat = new Set<string>(["sat1"]);
    const withPrimary = new Set<string>(["dev1"]);

    assert.equal(isKioskSatelliteDevice({ id: "sat1", manufacturer: "Kiosk Satellite" }), true);
    assert.equal(
      isSecondaryJunkEntity("sensor.lamp_power", "sensor", "power", { entity_id: "sensor.lamp_power", device_id: "dev1" }, null, sat, withPrimary),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("sensor.door_battery", "sensor", "battery", { entity_id: "sensor.door_battery", device_id: "dev2" }, null, sat, withPrimary),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("update.lamp_firmware", "update", null, { entity_id: "update.lamp_firmware", device_id: "dev1" }, null, sat, withPrimary),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("sensor.panel_low_battery", "sensor", "temperature", { entity_id: "sensor.panel_low_battery", device_id: "dev2" }, null, sat, withPrimary),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("switch.tablet_screen", "switch", null, { entity_id: "switch.tablet_screen", device_id: "sat1" }, null, sat, withPrimary),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("assist_satellite.tablet", "assist_satellite", null, { entity_id: "assist_satellite.tablet", device_id: "sat1" }, null, sat, withPrimary),
      false,
    );
    assert.equal(
      isSecondaryJunkEntity("sensor.phone_room", "sensor", null, { entity_id: "sensor.phone_room", platform: "bermuda" }, null, sat, withPrimary),
      true,
    );
    assert.equal(
      isSecondaryJunkEntity("switch.plug_led", "switch", null, { entity_id: "switch.plug_led", device_id: "dev1" }, null, sat, withPrimary),
      true,
    );
  });
});

describe("floor filter helpers", () => {
  it("normalizes, formats, and builds deterministic layout keys", () => {
    assert.deepEqual(normalizeFloorFilters("All"), []);
    assert.deepEqual(normalizeFloorFilters("Upstairs"), ["Upstairs"]);
    assert.deepEqual(normalizeFloorFilters(["Upstairs", "Downstairs", "Upstairs", "All", ""]), [
      "Downstairs",
      "Upstairs",
    ]);

    assert.equal(getFloorLayoutKey([]), "All");
    assert.equal(getFloorLayoutKey(["Upstairs", "Downstairs"]), "Downstairs+Upstairs");

    assert.equal(formatFloorLabel([]), "All Floors");
    assert.equal(formatFloorLabel(["Upstairs"]), "Upstairs");
    assert.equal(formatFloorLabel(["Upstairs", "Downstairs"]), "Downstairs, Upstairs");
    assert.equal(formatFloorLabel(["Basement", "First", "Second"]), "3 floors");
  });
});

describe("buildFilteredGraph", () => {
  it("hides secondary junk entities with only area_member links, but preserves junk linked to automations", () => {
    const base = makeBaseData(
      [
        makeArea("kitchen", "Kitchen", "Main"),
        makeEntity("light.kitchen", "Kitchen Light", { areaId: "kitchen", areaName: "Kitchen", floor: "Main", active: true }),
        makeEntity("sensor.kitchen_power", "Kitchen Power", {
          areaId: "kitchen",
          areaName: "Kitchen",
          floor: "Main",
          isSecondaryJunk: true,
        }),
        makeEntity("sensor.kitchen_battery", "Kitchen Battery", {
          areaId: "kitchen",
          areaName: "Kitchen",
          floor: "Main",
          isSecondaryJunk: true,
        }),
        makeAutomation("automation.low_batt", "Low Battery Alert"),
      ],
      [
        { source: "light.kitchen", target: "area:kitchen", rel: "area_member" },
        { source: "sensor.kitchen_power", target: "area:kitchen", rel: "area_member" },
        { source: "sensor.kitchen_battery", target: "area:kitchen", rel: "area_member" },
        { source: "automation.low_batt", target: "sensor.kitchen_battery", rel: "automation_entity" },
      ],
      ["Main"],
    );

    const clean = buildFilteredGraph(base, { junkFilter: true });
    const cleanIds = new Set(clean.nodes.map((n) => n.id));
    assert.equal(cleanIds.has("light.kitchen"), true);
    assert.equal(cleanIds.has("sensor.kitchen_power"), false);
    assert.equal(cleanIds.has("sensor.kitchen_battery"), true);
    assert.equal(cleanIds.has("automation.low_batt"), true);

    // With junkFilter: false, sensor.kitchen_power is kept and bundled with light.kitchen (both only link to area:kitchen)
    const unfiltered = buildFilteredGraph(base, { junkFilter: false });
    const allMemberIds = new Set(
      unfiltered.nodes.flatMap((n) => (n.isBundle && n.bundleMembers ? n.bundleMembers.map((m) => m.id) : [n.id])),
    );
    assert.equal(allMemberIds.has("sensor.kitchen_power"), true);
  });

  it("supports single-floor and multi-floor filtering including floor nodes, connected automations, and area-less entities", () => {
    const base = makeBaseData(
      [
        makeFloor("main", "Main"),
        makeFloor("upstairs", "Upstairs"),
        makeFloor("basement", "Basement"),
        makeFloor("attic", "Attic"),
        makeArea("kitchen", "Kitchen", "Main"),
        makeArea("bedroom", "Bedroom", "Upstairs"),
        makeArea("workshop", "Workshop", "Basement"),
        makeEntity("light.kitchen", "Kitchen Light", { areaId: "kitchen", areaName: "Kitchen", floor: "Main" }),
        makeEntity("light.bedroom", "Bedroom Light", { areaId: "bedroom", areaName: "Bedroom", floor: "Upstairs" }),
        makeEntity("light.workshop", "Workshop Light", { areaId: "workshop", areaName: "Workshop", floor: "Basement" }),
        makeEntity("input_boolean.night_mode", "Night Mode", { areaId: null, areaName: null, floor: null }),
        makeAutomation("automation.bedtime", "Bedtime"),
        makeAutomation("automation.workshop_auto", "Workshop Fan", { areaId: "workshop", areaName: "Workshop", floor: "Basement" }),
      ],
      [
        { source: "area:kitchen", target: "floor:main", rel: "floor_area" },
        { source: "area:bedroom", target: "floor:upstairs", rel: "floor_area" },
        { source: "area:workshop", target: "floor:basement", rel: "floor_area" },
        { source: "light.kitchen", target: "area:kitchen", rel: "area_member" },
        { source: "light.bedroom", target: "area:bedroom", rel: "area_member" },
        { source: "light.workshop", target: "area:workshop", rel: "area_member" },
        { source: "automation.bedtime", target: "light.bedroom", rel: "automation_entity" },
        { source: "automation.bedtime", target: "input_boolean.night_mode", rel: "automation_entity" },
        { source: "automation.workshop_auto", target: "area:workshop", rel: "automation_area" },
      ],
      ["Main", "Upstairs", "Basement", "Attic"],
    );

    // All floors: includes floors with attached areas, drops empty Attic floor
    const all = buildFilteredGraph(base);
    const allIds = new Set(all.nodes.map((n) => n.id));
    assert.equal(allIds.has("floor:main"), true);
    assert.equal(allIds.has("floor:upstairs"), true);
    assert.equal(allIds.has("floor:basement"), true);
    assert.equal(allIds.has("floor:attic"), false);
    assert.equal(all.counts.floor, 3);

    // Single floor: Upstairs
    const upstairs = buildFilteredGraph(base, { floorFilters: ["Upstairs"] });
    const upIds = new Set(upstairs.nodes.map((n) => n.id));
    assert.equal(upIds.has("floor:upstairs"), true);
    assert.equal(upIds.has("floor:main"), false);
    assert.equal(upIds.has("floor:basement"), false);
    assert.equal(upIds.has("area:bedroom"), true);
    assert.equal(upIds.has("light.bedroom"), true);
    assert.equal(upIds.has("automation.bedtime"), true);
    assert.equal(upIds.has("input_boolean.night_mode"), true);
    assert.equal(upIds.has("area:kitchen"), false);
    assert.equal(upIds.has("area:workshop"), false);
    assert.equal(upstairs.counts.floor, 1);

    // Multi-floor: Main + Basement
    const multi = buildFilteredGraph(base, {
      floorFilters: ["Main", "Basement"],
    });
    const multiIds = new Set(multi.nodes.map((n) => n.id));
    assert.equal(multiIds.has("floor:main"), true);
    assert.equal(multiIds.has("floor:basement"), true);
    assert.equal(multiIds.has("floor:upstairs"), false);
    assert.equal(multiIds.has("area:kitchen"), true);
    assert.equal(multiIds.has("light.kitchen"), true);
    assert.equal(multiIds.has("area:workshop"), true);
    assert.equal(multiIds.has("light.workshop"), true);
    assert.equal(multiIds.has("automation.workshop_auto"), true);
    assert.equal(multiIds.has("area:bedroom"), false);
    assert.equal(multiIds.has("automation.bedtime"), false);
    assert.equal(multiIds.has("input_boolean.night_mode"), false);
    assert.equal(multi.counts.floor, 2);
  });

  it("always bundles entities sharing the exact same (target, rel) signature and keeps unique entities separate", () => {
    const base = makeBaseData(
      [
        makeArea("office", "Office", "Main"),
        makeEntity("light.desk", "Desk Lamp", { areaId: "office", areaName: "Office", active: true }),
        makeEntity("light.ceiling", "Ceiling Light", { areaId: "office", areaName: "Office", active: false }),
        makeEntity("light.accent", "Accent Strip", { areaId: "office", areaName: "Office", active: true }),
        makeEntity("switch.fan", "Desk Fan", { areaId: "office", areaName: "Office", active: false }),
        makeEntity("binary_sensor.motion", "Office Motion", { areaId: "office", areaName: "Office", active: true }),
        makeAutomation("automation.office_motion", "Office Motion Lights"),
      ],
      [
        // Desk + Ceiling + Accent only connect to area:office -> should bundle
        { source: "light.desk", target: "area:office", rel: "area_member" },
        { source: "light.ceiling", target: "area:office", rel: "area_member" },
        { source: "light.accent", target: "area:office", rel: "area_member" },
        // Switch also only connects to area:office -> shares exact signature -> becomes 4x entities!
        { source: "switch.fan", target: "area:office", rel: "area_member" },
        // Motion sensor connects to both area:office AND automation -> unique signature, NOT bundled
        { source: "binary_sensor.motion", target: "area:office", rel: "area_member" },
        { source: "automation.office_motion", target: "binary_sensor.motion", rel: "automation_entity" },
      ],
      ["Main"],
    );

    const bundled = buildFilteredGraph(base, { junkFilter: false });
    const bundles = bundled.nodes.filter((n) => n.isBundle);
    assert.equal(bundles.length, 1);
    const b = bundles[0];
    assert.equal(b.bundleCount, 4);
    assert.equal(b.name, "4x entities");
    assert.equal(b.state, "2/4 active");
    assert.equal(b.active, true);
    assert.equal(b.areaName, "Office");
    assert.deepEqual(
      b.bundleMembers?.map((m) => m.name),
      ["Accent Strip", "Ceiling Light", "Desk Fan", "Desk Lamp"],
    );
    // Motion sensor stays unbundled
    assert.equal(bundled.nodes.some((n) => n.id === "binary_sensor.motion"), true);
    // Edge from bundle to area:office should be deduplicated to 1 edge
    const bundleEdges = bundled.edges.filter((e) => e.source === b.id || e.target === b.id);
    assert.equal(bundleEdges.length, 1);

    // Search matches bundled child names & entity IDs
    assert.equal(matchesNodeSearch(b, "ceiling"), true);
    assert.equal(matchesNodeSearch(b, "switch.fan"), true);
    assert.equal(matchesNodeSearch(b, "nonexistent"), false);
  });

  it("uses domain-specific label when all bundled members share one domain", () => {
    const base = makeBaseData(
      [
        makeArea("hall", "Hallway", "Main"),
        makeEntity("light.hall_1", "Hall 1", { areaId: "hall", areaName: "Hallway", active: false }),
        makeEntity("light.hall_2", "Hall 2", { areaId: "hall", areaName: "Hallway", active: false }),
      ],
      [
        { source: "light.hall_1", target: "area:hall", rel: "area_member" },
        { source: "light.hall_2", target: "area:hall", rel: "area_member" },
      ],
      ["Main"],
    );

    const bundled = buildFilteredGraph(base);
    const b = bundled.nodes.find((n) => n.isBundle);
    assert.ok(b);
    assert.equal(b.name, "2x lights");
    assert.equal(b.domain, "light");
    assert.equal(b.active, false);
    assert.equal(b.state, "0/2 active");
  });

  it("drops isolated nodes with degree 0", () => {
    const base = makeBaseData(
      [
        makeArea("empty", "Empty Room", "Main"),
        makeArea("living", "Living Room", "Main"),
        makeEntity("light.living", "Living Light", { areaId: "living", areaName: "Living Room" }),
      ],
      [{ source: "light.living", target: "area:living", rel: "area_member" }],
      ["Main"],
    );

    const res = buildFilteredGraph(base);
    assert.equal(res.nodes.some((n) => n.id === "area:empty"), false);
    assert.equal(res.counts.floor, 0);
    assert.equal(res.counts.area, 1);
    assert.equal(res.counts.entity, 1);
    assert.equal(res.counts.edges, 1);
  });

  it("preserves selected HA icon on floor and area nodes", () => {
    const base = makeBaseData(
      [
        makeFloor("main", "Main", { icon: "mdi:home-floor-1" }),
        makeFloor("up", "Upstairs", { icon: null }),
        makeArea("living", "Living Room", "Main", { icon: "mdi:sofa" }),
        makeArea("loft", "Loft", "Upstairs", { icon: null }),
      ],
      [
        { source: "area:living", target: "floor:main", rel: "floor_area" },
        { source: "area:loft", target: "floor:up", rel: "floor_area" },
      ],
      ["Main", "Upstairs"],
    );

    const res = buildFilteredGraph(base);
    assert.equal(res.nodes.find((n) => n.id === "floor:main")?.icon, "mdi:home-floor-1");
    assert.equal(res.nodes.find((n) => n.id === "floor:up")?.icon, null);
    assert.equal(res.nodes.find((n) => n.id === "area:living")?.icon, "mdi:sofa");
    assert.equal(res.nodes.find((n) => n.id === "area:loft")?.icon, null);
  });
});

describe("2-hop automation highlighting", () => {
  it("expands 1 extra hop through adjacent automation nodes but not through areas or entities", () => {
    const nodes = [
      makeArea("living", "Living Room", "Main"),
      makeArea("kitchen", "Kitchen", "Main"),
      makeEntity("binary_sensor.motion", "Living Motion", { areaId: "living" }),
      makeEntity("light.sofa", "Sofa Lamp", { areaId: "living" }),
      makeEntity("light.kitchen_island", "Kitchen Island", { areaId: "kitchen" }),
      makeAutomation("automation.motion_lights", "Motion Lights"),
      makeAutomation("automation.unrelated", "Unrelated Auto"),
    ];
    const edges: GraphEdge[] = [
      { source: "binary_sensor.motion", target: "area:living", rel: "area_member" as EdgeRel },
      { source: "light.sofa", target: "area:living", rel: "area_member" as EdgeRel },
      { source: "light.kitchen_island", target: "area:kitchen", rel: "area_member" as EdgeRel },
      { source: "automation.motion_lights", target: "binary_sensor.motion", rel: "automation_entity" as EdgeRel },
      { source: "automation.motion_lights", target: "light.kitchen_island", rel: "automation_entity" as EdgeRel },
      { source: "automation.unrelated", target: "area:kitchen", rel: "automation_area" as EdgeRel },
    ];

    const nodeById = new Map(nodes.map((n) => [n.id, n]));
    const neighborMap = buildNeighborMap(nodes, edges);

    // Hovering Living Motion:
    // Direct neighbors: area:living, automation.motion_lights
    // 2nd hop via automation.motion_lights: light.kitchen_island
    // NOT highlighted: light.sofa (2nd hop via area:living, not an automation), area:kitchen, automation.unrelated
    const { hovNodes, hovAutos } = computeHighlightSets("binary_sensor.motion", nodeById, neighborMap);
    assert.ok(hovNodes && hovAutos);
    assert.equal(hovNodes.has("binary_sensor.motion"), true);
    assert.equal(hovNodes.has("area:living"), true);
    assert.equal(hovNodes.has("automation.motion_lights"), true);
    assert.equal(hovNodes.has("light.kitchen_island"), true);
    assert.equal(hovNodes.has("light.sofa"), false);
    assert.equal(hovNodes.has("area:kitchen"), false);
    assert.equal(hovNodes.has("automation.unrelated"), false);
    assert.deepEqual([...hovAutos], ["automation.motion_lights"]);

    // Edge highlighting checks
    assert.equal(isHighlightedEdge("binary_sensor.motion", "binary_sensor.motion", "area:living", hovAutos), true);
    assert.equal(isHighlightedEdge("binary_sensor.motion", "automation.motion_lights", "binary_sensor.motion", hovAutos), true);
    assert.equal(isHighlightedEdge("binary_sensor.motion", "automation.motion_lights", "light.kitchen_island", hovAutos), true);
    assert.equal(isHighlightedEdge("binary_sensor.motion", "light.sofa", "area:living", hovAutos), false);
    assert.equal(isHighlightedEdge("binary_sensor.motion", "light.kitchen_island", "area:kitchen", hovAutos), false);
    assert.equal(isHighlightedEdge("binary_sensor.motion", "automation.unrelated", "area:kitchen", hovAutos), false);
  });

  it("expands across chained automations when hovering an automation", () => {
    const nodes = [
      makeAutomation("automation.a", "Auto A"),
      makeAutomation("automation.b", "Auto B"),
      makeEntity("light.target", "Target Light"),
    ];
    const edges: GraphEdge[] = [
      { source: "automation.a", target: "automation.b", rel: "automation_automation" },
      { source: "automation.b", target: "light.target", rel: "automation_entity" },
    ];
    const nodeById = new Map(nodes.map((n) => [n.id, n]));
    const neighborMap = buildNeighborMap(nodes, edges);

    const { hovNodes, hovAutos } = computeHighlightSets("automation.a", nodeById, neighborMap);
    assert.ok(hovNodes && hovAutos);
    assert.equal(hovNodes.has("automation.a"), true);
    assert.equal(hovNodes.has("automation.b"), true);
    assert.equal(hovNodes.has("light.target"), true);
    assert.equal(isHighlightedEdge("automation.a", "automation.b", "light.target", hovAutos), true);
  });

  it("returns null highlight sets when no node is hovered", () => {
    const empty = new Map();
    const res = computeHighlightSets(null, empty, empty);
    assert.equal(res.hovNodes, null);
    assert.equal(res.hovAutos, null);
    assert.equal(isHighlightedEdge(null, "a", "b", null), false);
  });

  it("computes deduplicated Connections via Automation excluding direct connections and renders them in hover/select cards", () => {
    const base = makeBaseData(
      [
        makeFloor("main", "Main"),
        makeArea("living", "Living Room", "Main"),
        makeArea("kitchen", "Kitchen", "Main"),
        makeEntity("binary_sensor.motion", "Living Motion", { areaId: "living", areaName: "Living Room", floor: "Main" }),
        makeEntity("light.kitchen_island", "Kitchen Island", { areaId: "kitchen", areaName: "Kitchen", floor: "Main" }),
        makeAutomation("automation.motion_lights", "Motion Lights"),
        makeAutomation("automation.night_lights", "Night Lights"),
      ],
      [
        { source: "area:living", target: "floor:main", rel: "floor_area" },
        { source: "area:kitchen", target: "floor:main", rel: "floor_area" },
        { source: "binary_sensor.motion", target: "area:living", rel: "area_member" },
        { source: "light.kitchen_island", target: "area:kitchen", rel: "area_member" },
        { source: "automation.motion_lights", target: "binary_sensor.motion", rel: "automation_entity" },
        { source: "automation.motion_lights", target: "light.kitchen_island", rel: "automation_entity" },
        // Direct link to area:living also exists on automation.motion_lights -> must NOT duplicate area:living in viaAutomationConnections
        { source: "automation.motion_lights", target: "area:living", rel: "automation_area" },
        // Second automation also bridges motion -> kitchen_island
        { source: "automation.night_lights", target: "binary_sensor.motion", rel: "automation_entity" },
        { source: "automation.night_lights", target: "light.kitchen_island", rel: "automation_entity" },
      ],
      ["Main"],
    );

    const filtered = buildFilteredGraph(base);
    const motionNode = filtered.nodes.find((n) => n.id === "binary_sensor.motion");
    assert.ok(motionNode);

    const directIds = new Set(motionNode.connections.map((c) => c.id));
    assert.equal(directIds.has("area:living"), true);
    assert.equal(directIds.has("automation.motion_lights"), true);
    assert.equal(directIds.has("light.kitchen_island"), false);

    assert.deepEqual(motionNode.viaAutomationConnections, [
      {
        id: "light.kitchen_island",
        name: "Kitchen Island",
        kind: "entity",
        viaAutomations: ["Motion Lights", "Night Lights"],
      },
    ]);

    // Also test direct helper
    const nodeById = new Map(filtered.nodes.map((n) => [n.id, n]));
    const neighborMap = buildNeighborMap(filtered.nodes, filtered.edges);
    const viaDirect = computeViaAutomationConnections("binary_sensor.motion", nodeById, neighborMap);
    assert.deepEqual(viaDirect, motionNode.viaAutomationConnections);

    // Hover details card (non-interactive)
    const hoverHtml = buildTooltipHtml(motionNode, 12, false);
    assert.equal(hoverHtml.includes("Connections via Automation (1)"), true);
    assert.equal(hoverHtml.includes("Kitchen Island"), true);
    assert.equal(hoverHtml.includes("via Motion Lights, Night Lights"), true);
    assert.equal(hoverHtml.includes('data-node-id="light.kitchen_island"'), false);

    // Select details card (interactive clickable items)
    const selectHtml = buildTooltipHtml(motionNode, 100, true);
    assert.equal(selectHtml.includes("Connections via Automation (1)"), true);
    assert.equal(selectHtml.includes('class="tt-conn tt-conn-btn" data-node-id="light.kitchen_island"'), true);

    // Floor node tooltip rendering
    const floorNode = filtered.nodes.find((n) => n.id === "floor:main");
    assert.ok(floorNode);
    const floorHtml = buildTooltipHtml(floorNode, 12, true);
    assert.equal(floorHtml.includes("Main"), true);
    assert.equal(floorHtml.includes(">Areas<"), true);
    assert.equal(floorHtml.includes("Connections via Automation"), false);
  });
});

describe("snapshotPositions", () => {
  it("rounds finite coordinates to 0.1 and ignores non-finite values", () => {
    const snap = snapshotPositions([
      { ...makeEntity("light.a", "A"), degree: 1, connections: [], x: 12.34, y: -5.67 },
      { ...makeEntity("light.b", "B"), degree: 1, connections: [], x: Number.NaN, y: 10 },
      { ...makeEntity("light.c", "C"), degree: 1, connections: [] },
    ]);
    assert.deepEqual(snap, { "light.a": [12.3, -5.7] });
  });
});
