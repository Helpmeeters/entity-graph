import { ICONS, REL_LABELS } from "./icons";
import { normalizeFloorFilters } from "./storage";
import type {
  AutomationConnection,
  BaseGraphData,
  BaseGraphNode,
  EdgeRel,
  FilteredGraphData,
  FilterOptions,
  GraphEdge,
  GraphNode,
  HighlightResult,
  NodeKind,
  NodePositions,
  SimulationNode,
} from "./types";

const KIND_ORDER: Record<NodeKind, number> = {
  floor: 0,
  area: 1,
  automation: 2,
  entity: 3,
};

export function hashString(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export function buildFilteredGraph(
  baseData: BaseGraphData,
  {
    junkFilter = true,
    floorFilters = [],
    floorFilter = "All",
  }: FilterOptions = {},
): FilteredGraphData {
  const { nodesMap, edges, floors } = baseData;

  const hasNonAreaRel = new Set<string>();
  for (const e of edges) {
    if (e.rel !== "area_member" && e.rel !== "floor_area") {
      hasNonAreaRel.add(e.source);
      hasNonAreaRel.add(e.target);
    }
  }

  let kept = new Set<string>();
  for (const [id, node] of nodesMap.entries()) {
    if (junkFilter && node.kind === "entity" && node.isSecondaryJunk && !hasNonAreaRel.has(id)) {
      continue;
    }
    kept.add(id);
  }

  const activeFloors = normalizeFloorFilters(
    Array.isArray(floorFilters) && floorFilters.length ? floorFilters : floorFilter,
  );
  if (activeFloors.length > 0) {
    const activeFloorSet = new Set(activeFloors);
    const floorAreaIds = new Set<string>();
    const floorKeep = new Set<string>();

    for (const id of kept) {
      const n = nodesMap.get(id);
      if (n && n.kind === "floor" && ((n.floor && activeFloorSet.has(n.floor)) || activeFloorSet.has(n.name))) {
        floorKeep.add(id);
      }
      if (n && n.kind === "area" && n.floor && activeFloorSet.has(n.floor)) {
        floorAreaIds.add(n.rawId);
        floorKeep.add(id);
      }
    }

    for (const id of kept) {
      const n = nodesMap.get(id);
      if (n && n.kind === "entity" && n.areaId && floorAreaIds.has(n.areaId)) {
        floorKeep.add(id);
      }
    }

    for (const e of edges) {
      if (!kept.has(e.source) || !kept.has(e.target)) continue;
      const ns = nodesMap.get(e.source);
      const nt = nodesMap.get(e.target);
      if (ns?.kind === "automation" && floorKeep.has(e.target)) floorKeep.add(e.source);
      if (nt?.kind === "automation" && floorKeep.has(e.source)) floorKeep.add(e.target);
    }
    for (const id of kept) {
      const n = nodesMap.get(id);
      if (n && n.kind === "automation" && n.areaId && floorAreaIds.has(n.areaId)) {
        floorKeep.add(id);
      }
    }

    for (const e of edges) {
      if (!kept.has(e.source) || !kept.has(e.target)) continue;
      const ns = nodesMap.get(e.source);
      const nt = nodesMap.get(e.target);
      if (floorKeep.has(e.source) && nt?.kind === "entity" && !nt.areaId) floorKeep.add(e.target);
      if (floorKeep.has(e.target) && ns?.kind === "entity" && !ns.areaId) floorKeep.add(e.source);
    }

    kept = floorKeep;
  }

  const keptEdges: GraphEdge[] = [];
  const adj = new Map<string, Array<{ id: string; rel: EdgeRel }>>();
  for (const e of edges) {
    if (kept.has(e.source) && kept.has(e.target)) {
      keptEdges.push({ source: e.source, target: e.target, rel: e.rel });
      if (!adj.has(e.source)) adj.set(e.source, []);
      if (!adj.has(e.target)) adj.set(e.target, []);
      adj.get(e.source)!.push({ id: e.target, rel: e.rel });
      adj.get(e.target)!.push({ id: e.source, rel: e.rel });
    }
  }

  // Always bundle entities that share the exact same (target, rel) signature
  const workingNodesMap = new Map<string, BaseGraphNode>();
  const sigGroups = new Map<string, string[]>();
  for (const id of kept) {
    const conns = adj.get(id);
    if (!conns || conns.length === 0) continue;
    const base = nodesMap.get(id);
    if (!base || base.kind !== "entity") continue;
    const sig = conns
      .map((c) => `${c.id}|${c.rel}`)
      .sort()
      .join(";");
    const group = sigGroups.get(sig);
    if (group) {
      group.push(id);
    } else {
      sigGroups.set(sig, [id]);
    }
  }

  const bundledIds = new Set<string>();
  const idRemap = new Map<string, string>();
  for (const [sig, memberIds] of sigGroups.entries()) {
    if (memberIds.length < 2) continue;
    const members = memberIds
      .map((mid) => nodesMap.get(mid)!)
      .sort((a, b) => a.name.localeCompare(b.name));
    const bundleId = `bundle:${hashString(sig)}`;
    for (const mid of memberIds) {
      bundledIds.add(mid);
      idRemap.set(mid, bundleId);
    }
    const domains = [
      ...new Set(members.map((m) => m.domain).filter((d): d is string => Boolean(d))),
    ];
    const areaNames = [
      ...new Set(members.map((m) => m.areaName).filter((a): a is string => Boolean(a))),
    ];
    const labelType = domains.length === 1 ? `${domains[0].replace(/_/g, " ")}s` : "entities";
    const activeCount = members.filter((m) => m.active).length;
    const radius = Math.min(30, Math.round((14 + Math.sqrt(members.length) * 3.5) * 10) / 10);
    workingNodesMap.set(bundleId, {
      id: bundleId,
      rawId: `${members.length} ${labelType}`,
      kind: "entity",
      domain: domains.length === 1 ? domains[0] : "bundle",
      name: `${members.length}x ${labelType}`,
      iconPath: ICONS.entity,
      state: `${activeCount}/${members.length} active`,
      areaId: members[0]?.areaId || null,
      areaName: areaNames.length === 1 ? areaNames[0] : null,
      floor: members[0]?.floor || null,
      radius,
      active: activeCount > 0,
      isSecondaryJunk: false,
      isBundle: true,
      bundleCount: members.length,
      bundleDomains: domains,
      bundleMembers: members,
    });
  }

  for (const id of kept) {
    if (!bundledIds.has(id)) {
      const node = nodesMap.get(id);
      if (node) workingNodesMap.set(id, node);
    }
  }

  const dedupEdges = new Map<string, GraphEdge>();
  for (const e of keptEdges) {
    const s = idRemap.get(e.source) || e.source;
    const t = idRemap.get(e.target) || e.target;
    if (s === t) continue;
    const key = s < t ? `${s}|${t}|${e.rel}` : `${t}|${s}|${e.rel}`;
    if (!dedupEdges.has(key)) {
      dedupEdges.set(key, { source: s, target: t, rel: e.rel });
    }
  }
  const workingEdges = [...dedupEdges.values()];

  const workingAdj = new Map<string, Array<{ id: string; rel: EdgeRel }>>();
  for (const e of workingEdges) {
    if (!workingAdj.has(e.source)) workingAdj.set(e.source, []);
    if (!workingAdj.has(e.target)) workingAdj.set(e.target, []);
    workingAdj.get(e.source)!.push({ id: e.target, rel: e.rel });
    workingAdj.get(e.target)!.push({ id: e.source, rel: e.rel });
  }

  const finalNodes: GraphNode[] = [];
  const finalIds = new Set<string>();
  for (const [id, base] of workingNodesMap.entries()) {
    const conns = workingAdj.get(id);
    if (!conns || conns.length === 0) continue;
    const node: GraphNode = {
      ...base,
      degree: conns.length,
      connections: conns
        .map((c) => {
          const other = workingNodesMap.get(c.id);
          return {
            id: c.id,
            name: other?.name || c.id,
            kind: other?.kind || "entity",
            rel: c.rel,
            relLabel: REL_LABELS[c.rel] || c.rel,
          };
        })
        .sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.name.localeCompare(b.name)),
    };
    finalNodes.push(node);
    finalIds.add(id);
  }

  const finalEdges = workingEdges.filter((e) => finalIds.has(e.source) && finalIds.has(e.target));
  const finalNodeById = new Map(finalNodes.map((n) => [n.id, n]));
  const finalNeighborMap = buildNeighborMap(finalNodes, finalEdges);
  for (const node of finalNodes) {
    node.viaAutomationConnections = computeViaAutomationConnections(
      node.id,
      finalNodeById,
      finalNeighborMap,
    );
  }

  const counts = {
    floor: finalNodes.filter((n) => n.kind === "floor").length,
    area: finalNodes.filter((n) => n.kind === "area").length,
    entity: finalNodes.filter((n) => n.kind === "entity").length,
    automation: finalNodes.filter((n) => n.kind === "automation").length,
    edges: finalEdges.length,
  };

  return { nodes: finalNodes, edges: finalEdges, counts, floors };
}

export function buildNeighborMap(
  nodes: ReadonlyArray<{ id: string }>,
  edges: ReadonlyArray<{ source: string | { id: string }; target: string | { id: string } }>,
): Map<string, Set<string>> {
  const neighborMap = new Map<string, Set<string>>();
  for (const n of nodes) {
    neighborMap.set(n.id, new Set([n.id]));
  }
  for (const e of edges) {
    const sid = typeof e.source === "object" ? e.source.id : e.source;
    const tid = typeof e.target === "object" ? e.target.id : e.target;
    neighborMap.get(sid)?.add(tid);
    neighborMap.get(tid)?.add(sid);
  }
  return neighborMap;
}

export function computeHighlightSets(
  centerId: string | null,
  nodeById: ReadonlyMap<string, { kind: NodeKind }>,
  neighborMap: ReadonlyMap<string, ReadonlySet<string>>,
): HighlightResult {
  if (!centerId) return { hovNodes: null, hovAutos: null };
  const hovNodes = new Set<string>([centerId]);
  const direct = neighborMap.get(centerId);
  const hovAutos = new Set<string>();
  if (direct) {
    for (const nid of direct) {
      hovNodes.add(nid);
      const nb = nodeById.get(nid);
      if (nb && nb.kind === "automation" && nid !== centerId) {
        hovAutos.add(nid);
      }
    }
  }
  // Expand 1 more hop from any highlighted automation node so its connected nodes also highlight
  for (const autoId of hovAutos) {
    const autoNeighbors = neighborMap.get(autoId);
    if (autoNeighbors) {
      for (const nid of autoNeighbors) {
        hovNodes.add(nid);
      }
    }
  }
  return { hovNodes, hovAutos };
}

export function computeViaAutomationConnections(
  centerId: string,
  nodeById: ReadonlyMap<string, Pick<BaseGraphNode, "id" | "name" | "kind">>,
  neighborMap: ReadonlyMap<string, ReadonlySet<string>>,
): AutomationConnection[] {
  const direct = neighborMap.get(centerId);
  if (!direct) return [];

  const adjacentAutos: string[] = [];
  for (const nid of direct) {
    if (nid === centerId) continue;
    const nb = nodeById.get(nid);
    if (nb && nb.kind === "automation") {
      adjacentAutos.push(nid);
    }
  }
  if (adjacentAutos.length === 0) return [];

  const viaMap = new Map<string, Set<string>>();
  for (const autoId of adjacentAutos) {
    const autoName = nodeById.get(autoId)?.name || autoId;
    const autoNeighbors = neighborMap.get(autoId);
    if (!autoNeighbors) continue;
    for (const nid of autoNeighbors) {
      if (nid === centerId || direct.has(nid)) continue;
      let viaSet = viaMap.get(nid);
      if (!viaSet) {
        viaSet = new Set<string>();
        viaMap.set(nid, viaSet);
      }
      viaSet.add(autoName);
    }
  }

  const result: AutomationConnection[] = [];
  for (const [id, viaSet] of viaMap.entries()) {
    const other = nodeById.get(id);
    result.push({
      id,
      name: other?.name || id,
      kind: other?.kind || "entity",
      viaAutomations: [...viaSet].sort((a, b) => a.localeCompare(b)),
    });
  }
  result.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.name.localeCompare(b.name));
  return result;
}

export function isHighlightedEdge(
  hoveredId: string | null,
  sid: string,
  tid: string,
  hovAutos: ReadonlySet<string> | null,
): boolean {
  if (!hoveredId) return false;
  if (sid === hoveredId || tid === hoveredId) return true;
  return Boolean(hovAutos && (hovAutos.has(sid) || hovAutos.has(tid)));
}

export function matchesNodeSearch(node: BaseGraphNode, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (node.name.toLowerCase().includes(q)) return true;
  if (node.rawId.toLowerCase().includes(q)) return true;
  if (node.domain && node.domain.toLowerCase().includes(q)) return true;
  if (
    node.isBundle &&
    node.bundleMembers?.some(
      (m) => m.name.toLowerCase().includes(q) || m.rawId.toLowerCase().includes(q),
    )
  ) {
    return true;
  }
  return false;
}

export function snapshotPositions(nodes: ReadonlyArray<SimulationNode>): NodePositions {
  const out: NodePositions = {};
  for (const n of nodes) {
    if (typeof n.x === "number" && Number.isFinite(n.x) && typeof n.y === "number" && Number.isFinite(n.y)) {
      out[n.id] = [Math.round(n.x * 10) / 10, Math.round(n.y * 10) / 10];
    }
  }
  return out;
}
