import { drag, type D3DragEvent } from "d3-drag";
import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
} from "d3-force";
import { packEnclose, packSiblings } from "d3-hierarchy";
import { select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity } from "d3-zoom";
import {
  buildNeighborMap,
  computeHighlightSets,
  isHighlightedEdge,
  matchesNodeSearch,
  snapshotPositions,
} from "./graph";
import {
  buildIconTransform,
  COLORS,
  EDGE_COLORS,
  getCachedHaIcon,
  getNodeIconData,
  resolveHaIcon,
} from "./icons";
import { buildTooltipHtml } from "./tooltip";
import type {
  FilteredGraphData,
  ForceGraphController,
  GraphNode,
  KindFilters,
  NodePositions,
  PackedChild,
  SimulationEdge,
  SimulationNode,
} from "./types";

interface BundleChildDatum extends PackedChild {
  parentBundle: SimulationNode;
}

export interface MountForceGraphOptions {
  svgEl: SVGSVGElement;
  tooltipEl: HTMLElement | null;
  rawData: FilteredGraphData;
  isFullscreen: boolean;
  savedPositions: NodePositions | null;
  initialKindFilters?: Partial<KindFilters>;
  onNodeClick?: (node: GraphNode) => void;
  onPositionsSaved?: (positions: NodePositions, immediate: boolean) => void;
}

function getEndpointId(endpoint: string | SimulationNode): string {
  return typeof endpoint === "object" ? endpoint.id : endpoint;
}

// Shared D3 force-graph renderer in canonical (0, 0)-centered coordinates so
// full-screen layouts map 1-to-1 onto the collapsed square card.
export function mountForceGraph({
  svgEl,
  tooltipEl,
  rawData,
  isFullscreen,
  savedPositions,
  initialKindFilters,
  onNodeClick,
  onPositionsSaved,
}: MountForceGraphOptions): ForceGraphController {
  const nodes: SimulationNode[] = rawData.nodes.map((n) => ({ ...n }));
  const edges: SimulationEdge[] = rawData.edges.map((e) => ({ ...e }));

  // Compute circle-packed child coordinates for bundled entity nodes before simulation & fitToView
  for (const n of nodes) {
    if (n.isBundle && Array.isArray(n.bundleMembers) && n.bundleMembers.length >= 2) {
      const count = n.bundleMembers.length;
      const miniR = count <= 4 ? 7.5 : count <= 9 ? 6.5 : count <= 16 ? 5.5 : 4.5;
      const padR = miniR + 1.1;
      const packed = packSiblings(
        n.bundleMembers.map((m) => ({
          member: m,
          cr: miniR,
          r: padR,
        })),
      );
      const enc = packEnclose(packed);
      n._packedChildren = packed.map((p) => ({
        member: p.member,
        cx: p.x - enc.x,
        cy: p.y - enc.y,
        cr: p.cr,
      }));
      n.radius = Math.max(18, Math.ceil(enc.r + 3.5));
    }
  }

  const rect = svgEl.getBoundingClientRect();
  let width = Math.max(rect.width || (isFullscreen ? window.innerWidth : 352), 200);
  let height = Math.max(rect.height || (isFullscreen ? window.innerHeight : 352), 200);

  // Seed node positions from savedPositions (in canonical 0,0 space)
  let savedCount = 0;
  let newCount = 0;
  const savedSet = new Set<string>();
  if (savedPositions && typeof savedPositions === "object") {
    for (const n of nodes) {
      const p = savedPositions[n.id];
      if (Array.isArray(p) && p.length === 2 && Number.isFinite(p[0]) && Number.isFinite(p[1])) {
        n.x = p[0];
        n.y = p[1];
        savedCount++;
        savedSet.add(n.id);
      } else {
        newCount++;
      }
    }
    // Place brand-new nodes near the centroid of their already-positioned neighbors
    if (savedCount > 0 && newCount > 0) {
      const nodeById = new Map(nodes.map((n) => [n.id, n]));
      for (const n of nodes) {
        if (savedSet.has(n.id)) continue;
        let sx = 0;
        let sy = 0;
        let cnt = 0;
        for (const c of n.connections || []) {
          const nb = nodeById.get(c.id);
          if (nb && savedSet.has(nb.id) && nb.x != null && nb.y != null) {
            sx += nb.x;
            sy += nb.y;
            cnt++;
          }
        }
        if (cnt > 0) {
          n.x = sx / cnt + (Math.random() - 0.5) * 40;
          n.y = sy / cnt + (Math.random() - 0.5) * 40;
        }
      }
    }
  } else {
    newCount = nodes.length;
  }

  const svg = select<SVGSVGElement, unknown>(svgEl);
  svg.selectAll("*").remove();
  svg.attr("viewBox", `0 0 ${width} ${height}`);

  const g = svg.append("g").attr("class", "graph-root");
  const linkLayer = g.append("g").attr("class", "links");
  const nodeLayer = g.append("g").attr("class", "nodes");

  const linkSel = linkLayer
    .selectAll<SVGLineElement, SimulationEdge>("line")
    .data(edges)
    .join("line")
    .attr("stroke", (d) => EDGE_COLORS[d.rel] || "rgba(148,163,184,0.22)")
    .attr("stroke-width", (d) =>
      d.rel === "floor_area" ? (isFullscreen ? 2.0 : 1.5) : isFullscreen ? 1.15 : 0.9,
    )
    .attr("stroke-dasharray", (d) =>
      d.rel === "automation_area" || d.rel === "group_member" ? "3,3" : null,
    );

  const scaleFactor = 1;
  const nodeSel = nodeLayer
    .selectAll<SVGGElement, SimulationNode>("g")
    .data(nodes, (d) => d.id)
    .join("g")
    .attr("class", "node")
    .style("cursor", isFullscreen ? "grab" : "pointer");

  nodeSel
    .append("circle")
    .attr("r", (d) => d.radius * scaleFactor)
    .attr("fill", (d) => {
      const c = COLORS[d.kind] || COLORS.entity;
      return d.active ? c.fill : d.kind === "entity" ? "#0369a1" : c.fill;
    })
    .attr("fill-opacity", (d) => (d.active ? 0.94 : 0.62))
    .attr("stroke", (d) => (COLORS[d.kind] || COLORS.entity).stroke)
    .attr("stroke-width", (d) =>
      d.kind === "floor" ? 2.4 : d.kind === "area" ? 1.8 : d.active ? 1.4 : 0.9,
    )
    .attr("stroke-opacity", (d) => (d.active ? 0.9 : 0.45));

  // Icon-only node circles (or circle-packed member circles for bundled entity nodes)
  const nonBundleNodes = nodeSel.filter((d) => !d.isBundle);
  const nodeIconPaths = nonBundleNodes
    .append("path")
    .attr("class", "node-icon-path")
    .attr("d", (d) => getNodeIconData(d).path)
    .attr("fill", "#ffffff")
    .attr("fill-opacity", (d) => (d.active ? 0.98 : 0.78))
    .attr("pointer-events", "none")
    .attr("transform", (d) => {
      const r = d.radius * scaleFactor;
      return buildIconTransform(r * 1.18, getNodeIconData(d).viewBox);
    });

  nonBundleNodes
    .filter((d) => Boolean(getNodeIconData(d).secondaryPath))
    .append("path")
    .attr("class", "node-icon-secondary")
    .attr("d", (d) => getNodeIconData(d).secondaryPath || "")
    .attr("fill", "#ffffff")
    .attr("fill-opacity", (d) => (d.active ? 0.49 : 0.39))
    .attr("pointer-events", "none")
    .attr("transform", (d) => {
      const r = d.radius * scaleFactor;
      return buildIconTransform(r * 1.18, getNodeIconData(d).viewBox);
    });

  const bundleGroups = nodeSel.filter((d) => Boolean(d.isBundle && Array.isArray(d._packedChildren)));
  const childSel = bundleGroups
    .selectAll<SVGGElement, BundleChildDatum>("g.bundle-child")
    .data((d) => (d._packedChildren || []).map((c) => ({ ...c, parentBundle: d })))
    .join("g")
    .attr("class", "bundle-child")
    .attr("transform", (c) => `translate(${c.cx},${c.cy})`)
    .style("cursor", "pointer");

  childSel
    .append("circle")
    .attr("r", (c) => c.cr)
    .attr("fill", (c) => (c.member.active ? COLORS.entity.active : "#0369a1"))
    .attr("fill-opacity", (c) => (c.member.active ? 0.96 : 0.78))
    .attr("stroke", COLORS.entity.stroke)
    .attr("stroke-width", (c) => (c.member.active ? 1.1 : 0.7))
    .attr("stroke-opacity", (c) => (c.member.active ? 0.95 : 0.55));

  childSel
    .append("path")
    .attr("d", (c) => c.member.iconPath)
    .attr("fill", "#ffffff")
    .attr("fill-opacity", (c) => (c.member.active ? 0.98 : 0.85))
    .attr("pointer-events", "none")
    .attr("transform", (c) => {
      // Reduced internal padding around the icon inside packed mini-circles
      const iconSize = c.cr * 1.48;
      const s = iconSize / 24;
      const off = -iconSize / 2;
      return `translate(${off},${off}) scale(${s})`;
    });

  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const neighborMap = buildNeighborMap(nodes, edges);

  let activeFilters: KindFilters = {
    floor: true,
    area: true,
    entity: true,
    automation: true,
    ...(initialKindFilters || {}),
  };
  let searchQuery = "";
  let hoveredId: string | null = null;
  let disposed = false;

  // Asynchronously resolve selected Home Assistant icons (e.g. floor & area icons)
  // via HA's <ha-icon> element and update the rendered SVG <path> in place.
  const iconsToResolve = new Set<string>();
  for (const n of nodes) {
    if (!n.isBundle && n.icon && getCachedHaIcon(n.icon) === undefined) {
      iconsToResolve.add(n.icon);
    }
  }
  for (const iconName of iconsToResolve) {
    void resolveHaIcon(iconName).then((resolved) => {
      if (disposed || !resolved) return;
      nodeIconPaths
        .filter((d) => d.icon === iconName)
        .attr("d", resolved.path)
        .attr("transform", (d) => {
          const r = d.radius * scaleFactor;
          return buildIconTransform(r * 1.18, resolved.viewBox);
        });
      if (resolved.secondaryPath) {
        const secondaryPath = resolved.secondaryPath;
        nonBundleNodes
          .filter((d) => d.icon === iconName)
          .each(function (d) {
            const gNode = select(this);
            if (!gNode.select("path.node-icon-secondary").empty()) return;
            const r = d.radius * scaleFactor;
            gNode
              .append("path")
              .attr("class", "node-icon-secondary")
              .attr("d", secondaryPath)
              .attr("fill", "#ffffff")
              .attr("fill-opacity", d.active ? 0.49 : 0.39)
              .attr("pointer-events", "none")
              .attr("transform", buildIconTransform(r * 1.18, resolved.viewBox));
          });
      }
      if (hoveredId && tooltipEl && tooltipEl.classList.contains("visible")) {
        const hoveredNode = nodeById.get(hoveredId);
        if (hoveredNode && hoveredNode.icon === iconName) {
          tooltipEl.innerHTML = buildTooltipHtml(hoveredNode, isFullscreen ? 14 : 8, false);
        }
      }
    });
  }

  function applyVisibility(): void {
    const q = searchQuery.trim().toLowerCase();
    const visibleIds = new Set<string>();
    for (const n of nodes) {
      if (!activeFilters[n.kind]) continue;
      visibleIds.add(n.id);
    }

    const { hovNodes, hovAutos } = computeHighlightSets(hoveredId, nodeById, neighborMap);

    nodeSel
      .style("display", (d) => (visibleIds.has(d.id) ? null : "none"))
      .style("opacity", (d) => {
        if (hovNodes) return hovNodes.has(d.id) ? 1 : 0.12;
        if (q) return matchesNodeSearch(d, q) ? 1 : 0.12;
        return 1;
      });

    linkSel
      .style("display", (d) => {
        const sid = getEndpointId(d.source);
        const tid = getEndpointId(d.target);
        return visibleIds.has(sid) && visibleIds.has(tid) ? null : "none";
      })
      .style("stroke-opacity", (d) => {
        const sid = getEndpointId(d.source);
        const tid = getEndpointId(d.target);
        if (hoveredId) {
          return isHighlightedEdge(hoveredId, sid, tid, hovAutos) ? 0.95 : 0.04;
        }
        if (q) return 0.1;
        return 1;
      })
      .attr("stroke-width", (d) => {
        const sid = getEndpointId(d.source);
        const tid = getEndpointId(d.target);
        if (hoveredId && isHighlightedEdge(hoveredId, sid, tid, hovAutos)) {
          return d.rel === "floor_area"
            ? isFullscreen
              ? 2.8
              : 2.0
            : isFullscreen
              ? 2.2
              : 1.6;
        }
        return d.rel === "floor_area" ? (isFullscreen ? 2.0 : 1.5) : isFullscreen ? 1.15 : 0.9;
      });
  }

  function positionTooltip(evt: MouseEvent): void {
    if (!tooltipEl || isFullscreen) return;
    const pad = 14;
    const tw = tooltipEl.offsetWidth || 290;
    const th = tooltipEl.offsetHeight || 260;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    if (x + tw > window.innerWidth - 10) x = evt.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = window.innerHeight - th - 10;
    if (x < 10) x = 10;
    if (y < 10) y = 10;
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function showNodeTooltip(evt: MouseEvent, targetNode: GraphNode): void {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = buildTooltipHtml(targetNode, isFullscreen ? 14 : 8, false);
    tooltipEl.classList.add("visible");
    positionTooltip(evt);
  }

  function makeChildViewNode(c: BundleChildDatum): GraphNode {
    return {
      ...c.member,
      connections: c.parentBundle.connections,
      viaAutomationConnections: c.parentBundle.viaAutomationConnections,
      degree: c.parentBundle.degree,
    };
  }

  nodeSel
    .on("mouseover", (evt: MouseEvent, d) => {
      hoveredId = d.id;
      applyVisibility();
      showNodeTooltip(evt, d);
    })
    .on("mousemove", (evt: MouseEvent) => positionTooltip(evt))
    .on("mouseleave", () => {
      hoveredId = null;
      applyVisibility();
      if (tooltipEl) tooltipEl.classList.remove("visible");
    });

  childSel
    .on("mouseover", (evt: MouseEvent, c) => {
      evt.stopPropagation();
      hoveredId = c.parentBundle.id;
      applyVisibility();
      showNodeTooltip(evt, makeChildViewNode(c));
    })
    .on("mousemove", (evt: MouseEvent) => {
      evt.stopPropagation();
      positionTooltip(evt);
    });

  if (onNodeClick) {
    nodeSel.on("click", (evt: MouseEvent, d) => {
      evt.stopPropagation();
      onNodeClick(d);
    });
    childSel.on("click", (evt: MouseEvent, c) => {
      evt.stopPropagation();
      onNodeClick(makeChildViewNode(c));
    });
  }

  // Canonical (0, 0)-centered force simulation with strong floor gravitational anchors
  const sim = forceSimulation<SimulationNode>(nodes)
    .force(
      "link",
      forceLink<SimulationNode, SimulationEdge>(edges)
        .id((d) => d.id)
        .distance((d) => (d.rel === "floor_area" ? 72 : d.rel === "area_member" ? 54 : 95))
        .strength((d) => (d.rel === "floor_area" ? 0.92 : d.rel === "area_member" ? 0.55 : 0.18)),
    )
    .force(
      "charge",
      forceManyBody<SimulationNode>()
        .strength((d) => (d.kind === "floor" ? -520 : d.kind === "area" ? -220 : -75))
        .distanceMax(600),
    )
    .force(
      "x",
      forceX<SimulationNode>(0).strength((d) =>
        d.kind === "floor" ? 0.22 : d.kind === "area" ? 0.06 : 0.04,
      ),
    )
    .force(
      "y",
      forceY<SimulationNode>(0).strength((d) =>
        d.kind === "floor" ? 0.22 : d.kind === "area" ? 0.06 : 0.04,
      ),
    )
    .force(
      "collide",
      forceCollide<SimulationNode>()
        .radius((d) => d.radius + (d.kind === "floor" ? 10 : 5))
        .iterations(2),
    );

  sim.stop();

  if (savedCount === 0) {
    for (let i = 0; i < 120; i++) sim.tick();
  } else if (newCount > 0) {
    sim.alpha(0.32);
    for (let i = 0; i < 45; i++) sim.tick();
    if (onPositionsSaved) onPositionsSaved(snapshotPositions(nodes), false);
  }

  function renderPositions(): void {
    linkSel
      .attr("x1", (d) => (typeof d.source === "object" ? d.source.x ?? 0 : 0))
      .attr("y1", (d) => (typeof d.source === "object" ? d.source.y ?? 0 : 0))
      .attr("x2", (d) => (typeof d.target === "object" ? d.target.x ?? 0 : 0))
      .attr("y2", (d) => (typeof d.target === "object" ? d.target.y ?? 0 : 0));
    nodeSel.attr("transform", (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
  }

  renderPositions();
  applyVisibility();
  sim.on("tick", renderPositions);

  const zoomBehavior = zoom<SVGSVGElement, unknown>()
    .scaleExtent([0.12, 6])
    .on("zoom", (evt) => g.attr("transform", evt.transform.toString()));

  let saveAfterDragTimer: ReturnType<typeof setTimeout> | null = null;

  if (isFullscreen) {
    svg.call(zoomBehavior);
    const dragBehavior = drag<SVGGElement, SimulationNode>()
      .on("start", (evt: D3DragEvent<SVGGElement, SimulationNode, SimulationNode>, d) => {
        if (!evt.active) sim.alphaTarget(0.22).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on("drag", (evt: D3DragEvent<SVGGElement, SimulationNode, SimulationNode>, d) => {
        d.fx = evt.x;
        d.fy = evt.y;
      })
      .on("end", (evt: D3DragEvent<SVGGElement, SimulationNode, SimulationNode>, d) => {
        // Keep the moved node where the user dropped it during this session
        // while neighbors finish settling around it, then persist all positions.
        d.fx = d.x;
        d.fy = d.y;
        if (!evt.active) sim.alphaTarget(0);
        if (saveAfterDragTimer) clearTimeout(saveAfterDragTimer);
        saveAfterDragTimer = setTimeout(() => {
          saveAfterDragTimer = null;
          sim.stop();
          if (onPositionsSaved) onPositionsSaved(snapshotPositions(nodes), false);
        }, 450);
      });
    nodeSel.call(dragBehavior);
  }

  function fitToView(animate = false): void {
    if (!nodes.length) return;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const n of nodes) {
      if (!activeFilters[n.kind]) continue;
      if (n.x == null || n.y == null) continue;
      const r = n.radius || 12;
      if (n.x - r < minX) minX = n.x - r;
      if (n.x + r > maxX) maxX = n.x + r;
      if (n.y - r < minY) minY = n.y - r;
      if (n.y + r > maxY) maxY = n.y + r;
    }
    if (!Number.isFinite(minX)) return;
    const padX = isFullscreen ? 72 : 34;
    const padTop = isFullscreen ? 80 : 52;
    const padBottom = isFullscreen ? 64 : 44;
    const availW = Math.max(width - padX * 2, 40);
    const availH = Math.max(height - padTop - padBottom, 40);
    const bw = Math.max(maxX - minX, 1);
    const bh = Math.max(maxY - minY, 1);
    const rawScale = Math.min(availW / bw, availH / bh, isFullscreen ? 2.2 : 1.15);
    const scale = isFullscreen ? rawScale : rawScale * 0.86;
    const cx = padX + availW / 2;
    const cy = padTop + availH / 2;
    const tx = cx - ((minX + maxX) / 2) * scale;
    const ty = cy - ((minY + maxY) / 2) * scale;
    const t = zoomIdentity.translate(tx, ty).scale(scale);
    if (isFullscreen) {
      if (animate) svg.transition().duration(420).call(zoomBehavior.transform, t);
      else svg.call(zoomBehavior.transform, t);
    } else {
      g.attr("transform", t.toString());
    }
  }

  fitToView(false);

  // Keep viewBox & framing synced with actual rendered container size
  let resizeObs: ResizeObserver | null = null;
  if (typeof ResizeObserver !== "undefined") {
    resizeObs = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (!cr || cr.width < 50 || cr.height < 50) return;
      const nw = Math.round(cr.width);
      const nh = Math.round(cr.height);
      if (Math.abs(nw - width) > 2 || Math.abs(nh - height) > 2) {
        width = nw;
        height = nh;
        svg.attr("viewBox", `0 0 ${width} ${height}`);
        fitToView(false);
      }
    });
    resizeObs.observe(svgEl);
  }

  function focusNode(nodeId: string): void {
    const target = nodes.find((n) => n.id === nodeId);
    if (!target || !isFullscreen || target.x == null || target.y == null) return;
    const scale = 2.0;
    const tx = width / 2 - target.x * scale;
    const ty = height / 2 - target.y * scale;
    svg
      .transition()
      .duration(450)
      .call(zoomBehavior.transform, zoomIdentity.translate(tx, ty).scale(scale));
    hoveredId = target.id;
    applyVisibility();
  }

  return {
    stop: () => {
      disposed = true;
      if (saveAfterDragTimer) {
        clearTimeout(saveAfterDragTimer);
        saveAfterDragTimer = null;
      }
      sim.stop();
      if (resizeObs) resizeObs.disconnect();
    },
    fit: () => fitToView(true),
    getPositions: () => snapshotPositions(nodes),
    setFilters: (f) => {
      activeFilters = { ...activeFilters, ...f };
      applyVisibility();
      if (!isFullscreen) fitToView(false);
    },
    setSearch: (q) => {
      searchQuery = q;
      applyVisibility();
    },
    focusNode,
    findFirstMatch: (q) => {
      const s = q.trim();
      if (!s) return null;
      return nodes.find((n) => activeFilters[n.kind] && matchesNodeSearch(n, s)) || null;
    },
  };
}
