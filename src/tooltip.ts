import { COLORS, escapeHtml, getNodeIconData, relativeTime } from "./icons";
import type { GraphNode } from "./types";

export function buildTooltipHtml(
  node: GraphNode,
  maxConns = 12,
  interactive = false,
): string {
  const c = COLORS[node.kind] || COLORS.entity;
  const kindLabel = node.isBundle
    ? `${node.bundleCount}x Bundle`
    : node.kind.charAt(0).toUpperCase() + node.kind.slice(1);
  const props: Array<[string, string | number]> = [];

  if (node.isBundle) {
    props.push(["Entities", node.bundleCount ?? 0]);
    props.push(["Status", node.state ?? ""]);
    if (node.areaName) props.push(["Area", node.areaName]);
    if (node.bundleDomains?.length) props.push(["Domains", node.bundleDomains.join(", ")]);
  } else if (node.kind === "entity") {
    const stateVal = node.unit ? `${node.state ?? ""} ${node.unit}` : (node.state ?? "");
    props.push(["State", stateVal]);
    if (node.domain) props.push(["Domain", node.domain]);
    if (node.deviceClass) props.push(["Class", node.deviceClass]);
    if (node.areaName) props.push(["Area", node.areaName]);
    if (node.brightness) props.push(["Brightness", node.brightness]);
    if (node.temperature != null) props.push(["Temp", `${node.temperature}°`]);
    if (node.deviceName) props.push(["Device", node.deviceName]);
  } else if (node.kind === "floor") {
    const areaCount = node.connections.filter((x) => x.kind === "area").length;
    props.push(["Areas", areaCount]);
    props.push(["Total Links", node.degree]);
  } else if (node.kind === "area") {
    if (node.floor) props.push(["Floor", node.floor]);
    const entCount = node.connections.filter((x) => x.kind === "entity").length;
    const autoCount = node.connections.filter((x) => x.kind === "automation").length;
    props.push(["Entities", entCount]);
    props.push(["Automations", autoCount]);
    props.push(["Total Links", node.degree]);
  } else if (node.kind === "automation") {
    props.push(["State", node.state ?? ""]);
    props.push(["Triggered", relativeTime(node.lastTriggered)]);
    props.push(["Mode", node.mode ?? "single"]);
    if (node.areaName) props.push(["Area", node.areaName]);
  }

  const propsHtml = props
    .map(
      ([k, v]) =>
        `<div class="tt-prop"><span class="tt-k">${escapeHtml(k)}</span><span class="tt-v">${escapeHtml(v)}</span></div>`,
    )
    .join("");

  const shown = node.connections.slice(0, maxConns);
  const extra = node.connections.length - shown.length;
  const connsHtml = shown
    .map((conn) => {
      const cc = COLORS[conn.kind] || COLORS.entity;
      const cls = interactive ? "tt-conn tt-conn-btn" : "tt-conn";
      const dataAttr = interactive ? ` data-node-id="${escapeHtml(conn.id)}"` : "";
      return `<div class="${cls}"${dataAttr}>
        <span class="tt-dot" style="background:${cc.fill}"></span>
        <span class="tt-cname">${escapeHtml(conn.name)}</span>
        <span class="tt-crel">${escapeHtml(conn.relLabel)}</span>
      </div>`;
    })
    .join("");

  let membersHtml = "";
  if (node.isBundle && Array.isArray(node.bundleMembers)) {
    const shownMembers = node.bundleMembers.slice(0, maxConns);
    const extraMembers = node.bundleMembers.length - shownMembers.length;
    const mRows = shownMembers
      .map((m) => {
        const stText = m.unit ? `${m.state ?? ""} ${m.unit}` : (m.state ?? "");
        return `<div class="tt-conn">
          <span class="tt-dot" style="background:${m.active ? COLORS.entity.active : "#0369a1"}"></span>
          <span class="tt-cname">${escapeHtml(m.name)}</span>
          <span class="tt-crel">${escapeHtml(stText)}</span>
        </div>`;
      })
      .join("");
    membersHtml = `
      <div class="tt-sec-title">Bundled Entities (${node.bundleMembers.length})</div>
      <div class="tt-conns" style="margin-bottom:8px">${mRows}${extraMembers > 0 ? `<div class="tt-more">+${extraMembers} more</div>` : ""}</div>
    `;
  }

  let viaAutoHtml = "";
  const viaConns = node.viaAutomationConnections || [];
  if (viaConns.length > 0) {
    const shownVia = viaConns.slice(0, maxConns);
    const extraVia = viaConns.length - shownVia.length;
    const viaRows = shownVia
      .map((conn) => {
        const cc = COLORS[conn.kind] || COLORS.entity;
        const cls = interactive ? "tt-conn tt-conn-btn" : "tt-conn";
        const dataAttr = interactive ? ` data-node-id="${escapeHtml(conn.id)}"` : "";
        const viaText = conn.viaAutomations.length ? `via ${conn.viaAutomations.join(", ")}` : "";
        return `<div class="${cls}"${dataAttr}>
          <span class="tt-dot" style="background:${cc.fill}"></span>
          <span class="tt-cname">${escapeHtml(conn.name)}</span>
          ${viaText ? `<span class="tt-crel tt-crel-via" title="${escapeHtml(viaText)}">${escapeHtml(viaText)}</span>` : ""}
        </div>`;
      })
      .join("");
    viaAutoHtml = `
      <div class="tt-sec-title" style="margin-top:8px">Connections via Automation (${viaConns.length})</div>
      <div class="tt-conns">${viaRows}${extraVia > 0 ? `<div class="tt-more">+${extraVia} more</div>` : ""}</div>
    `;
  }

  const iconData = getNodeIconData(node);
  const iconSvgHtml = `<svg viewBox="${escapeHtml(iconData.viewBox)}"><path d="${escapeHtml(iconData.path)}" fill="#fff"/>${
    iconData.secondaryPath
      ? `<path d="${escapeHtml(iconData.secondaryPath)}" fill="#fff" fill-opacity="0.5"/>`
      : ""
  }</svg>`;

  return `
    <div class="tt-head">
      <div class="tt-icon" style="background:${c.fill}">
        ${
          node.isBundle
            ? `<span style="color:#fff;font-weight:700;font-size:11px">${node.bundleCount}x</span>`
            : iconSvgHtml
        }
      </div>
      <div class="tt-titles">
        <div class="tt-name">${escapeHtml(node.name)}</div>
        <div class="tt-id">${escapeHtml(node.rawId)}</div>
      </div>
      <span class="tt-badge" style="background:${c.badgeBg};color:${c.badgeText}">${kindLabel}</span>
    </div>
    <div class="tt-props">${propsHtml}</div>
    ${membersHtml}
    <div class="tt-sec-title">${node.isBundle ? "Shared Connections" : "Connections"} (${node.connections.length})</div>
    <div class="tt-conns">${connsHtml}${extra > 0 ? `<div class="tt-more">+${extra} more</div>` : ""}</div>
    ${viaAutoHtml}
  `;
}

export const TOOLTIP_STYLES = `
  .tooltip {
    position: fixed;
    z-index: 100001;
    pointer-events: none;
    width: 290px;
    max-width: calc(100vw - 24px);
    background: #0f172a;
    border: 1px solid rgba(148, 163, 184, 0.32);
    border-radius: 14px;
    padding: 12px;
    color: #f8fafc;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75);
    font-family: var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    font-size: 12px;
    line-height: 1.35;
    display: none;
  }
  .tooltip.visible { display: block; }
  .tt-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .tt-icon {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .tt-icon svg { width: 16px; height: 16px; }
  .tt-titles { min-width: 0; flex: 1; }
  .tt-name { font-weight: 600; font-size: 13px; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tt-id { font-size: 10.5px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tt-badge { font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px; flex-shrink: 0; letter-spacing: 0.02em; }
  .tt-props {
    display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px;
    padding: 8px 0; border-top: 1px solid rgba(255, 255, 255, 0.08);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 8px;
  }
  .tt-prop { display: flex; flex-direction: column; min-width: 0; }
  .tt-k { font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; }
  .tt-v { font-size: 11.5px; color: #e2e8f0; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tt-sec-title { font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; margin-bottom: 5px; }
  .tt-conns { display: flex; flex-direction: column; gap: 3px; max-height: 210px; overflow-y: auto; }
  .tt-conn { display: flex; align-items: center; gap: 6px; padding: 2px 4px; border-radius: 6px; }
  .tt-conn-btn { cursor: pointer; }
  .tt-conn-btn:hover { background: rgba(255, 255, 255, 0.08); }
  .tt-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
  .tt-cname { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #e2e8f0; font-size: 11.5px; }
  .tt-crel { font-size: 10px; color: #64748b; flex-shrink: 0; }
  .tt-crel-via { max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #fbbf24; opacity: 0.85; }
  .tt-more { font-size: 11px; color: #94a3b8; padding: 2px 4px; font-style: italic; }
`;
