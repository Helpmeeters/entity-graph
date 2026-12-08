import { isKioskSatelliteDevice, isPrimaryDeviceEntity, isSecondaryJunkEntity } from "./classify";
import { ICONS, normalizeHaIcon, pickAreaIcon, pickEntityIcon } from "./icons";
import type {
  BaseGraphData,
  BaseGraphNode,
  EdgeRel,
  GraphEdge,
  Hass,
  HassAreaEntry,
  HassDeviceEntry,
  HassEntityEntry,
  HassFloorEntry,
  HassRelatedResult,
} from "./types";

const CACHE_TTL_MS = 60_000;
const ACTIVE_STATES = new Set([
  "on",
  "playing",
  "open",
  "home",
  "active",
  "unlocked",
  "heat",
  "cool",
]);

let cachedBaseGraph: { ts: number; data: BaseGraphData } | null = null;

export function resetBaseGraphCache(): void {
  cachedBaseGraph = null;
}

export async function fetchBaseGraphData(
  hass: Hass,
  forceRefresh = false,
): Promise<BaseGraphData> {
  if (!forceRefresh && cachedBaseGraph && Date.now() - cachedBaseGraph.ts < CACHE_TTL_MS) {
    return cachedBaseGraph.data;
  }

  if (!hass.callWS) {
    throw new Error("Home Assistant WebSocket connection unavailable");
  }

  const [areas, devices, entities, floors] = await Promise.all([
    hass.callWS<HassAreaEntry[]>({ type: "config/area_registry/list" }),
    hass.callWS<HassDeviceEntry[]>({ type: "config/device_registry/list" }),
    hass.callWS<HassEntityEntry[]>({ type: "config/entity_registry/list" }),
    hass
      .callWS<HassFloorEntry[]>({ type: "config/floor_registry/list" })
      .catch(() => [] as HassFloorEntry[]),
  ]);

  const floorMap = new Map<string, string>();
  const floorNames: string[] = [];
  for (const f of floors || []) {
    if (f.name) {
      floorMap.set(f.floor_id, f.name);
      floorNames.push(f.name);
    }
  }
  const areaMap = new Map((areas || []).map((a) => [a.area_id, a]));
  const deviceMap = new Map((devices || []).map((d) => [d.id, d]));
  const entRegMap = new Map((entities || []).map((e) => [e.entity_id, e]));
  const states = hass.states || {};

  const satelliteDevices = new Set<string>();
  for (const e of entities || []) {
    if (!e.device_id) continue;
    const dom = e.entity_id.split(".")[0];
    if (dom === "assist_satellite" || isKioskSatelliteDevice(deviceMap.get(e.device_id))) {
      satelliteDevices.add(e.device_id);
    }
  }

  const devicesWithPrimary = new Set<string>();
  for (const [eid, st] of Object.entries(states)) {
    if (eid.startsWith("automation.")) continue;
    const reg = entRegMap.get(eid);
    if (!reg?.device_id || reg.disabled_by || reg.hidden_by) continue;
    const dom = eid.split(".")[0];
    const dc =
      (typeof st.attributes?.device_class === "string" ? st.attributes.device_class : null) ||
      reg.original_device_class ||
      null;
    if (isPrimaryDeviceEntity(eid, dom, dc, reg, deviceMap.get(reg.device_id), satelliteDevices)) {
      devicesWithPrimary.add(reg.device_id);
    }
  }

  const autoIds = Object.keys(states).filter((eid) => eid.startsWith("automation."));
  const autoRelated = new Map<string, HassRelatedResult>();
  const BATCH = 25;
  for (let i = 0; i < autoIds.length; i += BATCH) {
    const chunk = autoIds.slice(i, i + BATCH);
    const results = await Promise.all(
      chunk.map((eid) =>
        hass
          .callWS!<HassRelatedResult>({
            type: "search/related",
            item_type: "automation",
            item_id: eid,
          })
          .catch(() => ({}) as HassRelatedResult),
      ),
    );
    chunk.forEach((eid, idx) => autoRelated.set(eid, results[idx] || {}));
  }

  const autoReferencedEntities = new Set<string>();
  for (const rel of autoRelated.values()) {
    for (const eid of rel.entity || []) autoReferencedEntities.add(eid);
  }

  const nodesMap = new Map<string, BaseGraphNode>();
  const edgeMap = new Map<string, GraphEdge>();

  function addEdge(source: string, target: string, rel: EdgeRel): void {
    if (!source || !target || source === target) return;
    if (!nodesMap.has(source) || !nodesMap.has(target)) return;
    const key = source < target ? `${source}|${target}|${rel}` : `${target}|${source}|${rel}`;
    if (!edgeMap.has(key)) {
      edgeMap.set(key, { source, target, rel });
    }
  }

  for (const f of floors || []) {
    const id = `floor:${f.floor_id}`;
    const name = f.name || f.floor_id;
    const icon = normalizeHaIcon(f.icon);
    nodesMap.set(id, {
      id,
      rawId: f.floor_id,
      kind: "floor",
      name,
      icon,
      iconPath: ICONS.floor,
      mdiIcon: icon || "mdi:layers",
      floorId: f.floor_id,
      floor: name,
      radius: 22,
      active: true,
      isSecondaryJunk: false,
    });
  }

  for (const a of areas || []) {
    const id = `area:${a.area_id}`;
    const icon = normalizeHaIcon(a.icon);
    nodesMap.set(id, {
      id,
      rawId: a.area_id,
      kind: "area",
      name: a.name || a.area_id,
      icon,
      iconPath: pickAreaIcon(icon),
      mdiIcon: icon || "mdi:home-outline",
      floorId: a.floor_id || null,
      floor: a.floor_id ? floorMap.get(a.floor_id) || a.floor_id : null,
      radius: 16,
      active: true,
      isSecondaryJunk: false,
    });
  }

  for (const eid of autoIds) {
    const st = states[eid];
    const reg = entRegMap.get(eid);
    const attrs = st.attributes || {};
    const areaId = reg?.area_id || null;
    const areaObj = areaId ? areaMap.get(areaId) : null;
    const friendlyName = typeof attrs.friendly_name === "string" ? attrs.friendly_name : null;
    const mode = typeof attrs.mode === "string" ? attrs.mode : "single";
    const lastTriggered = typeof attrs.last_triggered === "string" ? attrs.last_triggered : null;

    nodesMap.set(eid, {
      id: eid,
      rawId: eid,
      kind: "automation",
      domain: "automation",
      name: friendlyName || reg?.name || eid,
      iconPath: ICONS.automation,
      state: st.state,
      mode,
      lastTriggered,
      areaId,
      areaName: areaObj?.name || null,
      floor: areaObj?.floor_id ? floorMap.get(areaObj.floor_id) || areaObj.floor_id : null,
      radius: 13,
      active: st.state === "on",
      isSecondaryJunk: false,
    });
  }

  for (const [eid, st] of Object.entries(states)) {
    if (eid.startsWith("automation.")) continue;
    const reg = entRegMap.get(eid);
    const isReferencedByAuto = autoReferencedEntities.has(eid);
    if (!isReferencedByAuto) {
      if (reg?.disabled_by || reg?.hidden_by) continue;
      if (reg?.entity_category === "config" || reg?.entity_category === "diagnostic") continue;
    }
    const domain = eid.split(".")[0];
    const attrs = st.attributes || {};
    const deviceClass =
      (typeof attrs.device_class === "string" ? attrs.device_class : null) ||
      reg?.original_device_class ||
      null;
    const dev = reg?.device_id ? deviceMap.get(reg.device_id) : null;
    const areaId = reg?.area_id || dev?.area_id || null;
    const areaObj = areaId ? areaMap.get(areaId) : null;
    const isActive = ACTIVE_STATES.has(String(st.state).toLowerCase());
    const junk = isSecondaryJunkEntity(
      eid,
      domain,
      deviceClass,
      reg,
      dev,
      satelliteDevices,
      devicesWithPrimary,
    );
    const friendlyName = typeof attrs.friendly_name === "string" ? attrs.friendly_name : null;
    const unit = typeof attrs.unit_of_measurement === "string" ? attrs.unit_of_measurement : null;
    const brightness =
      typeof attrs.brightness === "number" ? `${Math.round((attrs.brightness / 255) * 100)}%` : null;
    const temperature =
      typeof attrs.current_temperature === "number" || typeof attrs.current_temperature === "string"
        ? attrs.current_temperature
        : null;

    nodesMap.set(eid, {
      id: eid,
      rawId: eid,
      kind: "entity",
      domain,
      deviceClass,
      name: friendlyName || reg?.name || reg?.original_name || eid,
      iconPath: pickEntityIcon(domain, deviceClass),
      state: st.state,
      unit,
      areaId,
      areaName: areaObj?.name || null,
      floor: areaObj?.floor_id ? floorMap.get(areaObj.floor_id) || areaObj.floor_id : null,
      deviceId: reg?.device_id || null,
      deviceName: dev?.name_by_user || dev?.name || null,
      brightness,
      temperature,
      radius: 10.5,
      active: isActive,
      isSecondaryJunk: junk,
    });
  }

  for (const node of nodesMap.values()) {
    if (node.kind === "area" && node.floorId && nodesMap.has(`floor:${node.floorId}`)) {
      addEdge(node.id, `floor:${node.floorId}`, "floor_area");
    }
    if (node.kind === "entity" && node.areaId && areaMap.has(node.areaId)) {
      addEdge(node.id, `area:${node.areaId}`, "area_member");
    }
    if (node.kind === "automation" && node.areaId && areaMap.has(node.areaId)) {
      addEdge(node.id, `area:${node.areaId}`, "automation_area");
    }
  }

  for (const [aid, rel] of autoRelated.entries()) {
    for (const targetEid of rel.entity || []) {
      if (targetEid === aid) continue;
      if (targetEid.startsWith("automation.")) {
        addEdge(aid, targetEid, "automation_automation");
      } else {
        addEdge(aid, targetEid, "automation_entity");
      }
    }
    for (const targetAuto of rel.automation || []) {
      if (targetAuto !== aid) addEdge(aid, targetAuto, "automation_automation");
    }
    for (const targetArea of rel.area || []) {
      addEdge(aid, `area:${targetArea}`, "automation_area");
    }
  }

  for (const [eid, st] of Object.entries(states)) {
    const members = st.attributes?.entity_id;
    if (Array.isArray(members) && nodesMap.has(eid)) {
      for (const m of members) {
        if (typeof m === "string" && nodesMap.has(m)) {
          addEdge(m, eid, "group_member");
        }
      }
    }
  }

  const baseData: BaseGraphData = {
    nodesMap,
    edges: Array.from(edgeMap.values()),
    floors: floorNames,
  };
  cachedBaseGraph = { ts: Date.now(), data: baseData };
  return baseData;
}
