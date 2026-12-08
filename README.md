# Helpmeet: Entity Graph

![Home Assistant Marketplace / HACS](https://img.shields.io/badge/Marketplace%20%2F%20HACS-Custom-41BDF5.svg?style=flat-square)
![License: MIT](https://img.shields.io/github/license/Helpmeeters/entity-graph?style=flat-square)

A [Home Assistant Marketplace](https://www.home-assistant.io/integrations/marketplace/) / [HACS](https://hacs.xyz/) Lovelace custom card that renders an interactive D3 force-directed graph of your Home Assistant **floors**, **areas**, **entities**, and **automations** — bundled with zero runtime CDN dependencies.

## Features

- **Compact Dashboard Card & Full-Screen Explorer** — Displays a live canonical `(0, 0)`-centered preview on your dashboard and expands into a full-bleed interactive canvas on click, keeping node layouts 1-to-1 between the compact card and full-screen view.
- **Floor Nodes with High Gravity & Selected HA Icons** — Renders Home Assistant floors as first-class anchor nodes attached to their areas with strong gravitational pull, naturally clustering each floor's areas and entities while preserving clear Floor > Area > Entity/Automation hierarchy. Floor and area nodes render their configured Home Assistant MDI icons directly on the canvas and in tooltips.
- **Multi-Select Floor Filter** — Filter the graph to one or more floors from the Home Assistant floor registry (`All Floors` or any combination of floors), with independent saved node positions per floor selection.
- **Hide Junk Filter** — Hides secondary device entities (diagnostic, battery, telemetry, and auxiliary controls) that have no relationships other than their area, while automatically keeping any entity referenced by an automation or group.
- **Always-On Similar Entity Bundling** — Automatically groups entities sharing the exact same `(target, relationship)` set into larger circle-packed parent nodes (`d3.packSiblings` + `d3.packEnclose`). Both individual packed mini-circles and the parent bundle circle can be hovered and selected.
- **2-Hop Automation Highlighting & Connections via Automation** — Hovering or selecting any node highlights its direct neighbors plus any nodes and edges connected through adjacent automations, and lists those 2-hop nodes under a dedicated **Connections via Automation** section in both the Hover and Select details cards (clickable in Select mode to jump straight to that node).
- **Top-Right Inspector Stack** — Clicking a node pins a Selected Node card in the top-right inspector stack with clickable direct and automation-bridged connections to jump across the graph; hover cards dock directly underneath without taking up a permanent column.
- **Per-User Persistence** — Filter states (`Hide Junk`, floor selections, kind pills) and dragged node positions are automatically persisted in Home Assistant `frontend/set_user_data` (`entity_graph_layouts`) with `localStorage` fallback — no helper entities required.
- **Visual Card Picker & Editor** — Registered with `window.customCards` (`preview: true`) and a built-in visual configuration editor for Home Assistant's **+ Add Card** dialog.

## Installation

### Marketplace / HACS (Recommended)

#### Home Assistant Marketplace (2026.11+)

1. Go to **Settings → Marketplace**.
2. In the upper-right corner, select **Add from link**.
3. Enter `https://github.com/Helpmeeters/entity-graph` and select **Add** (choose **Dashboard** if prompted).
4. Open **Helpmeet: Entity Graph** in the list and select **Install**.

#### HACS (2026.10 and earlier)

1. Open **HACS** in Home Assistant.
2. Click the three-dot menu in the top right and select **Custom repositories**.
3. Enter `https://github.com/Helpmeeters/entity-graph` and select **Dashboard** (or **Lovelace**) as the category.
4. Click **Add**, then search for **Helpmeet: Entity Graph** and click **Download**.
5. Refresh your browser when prompted.

### Manual Installation

1. Download `dist/entity-graph-card.js` from this repository and copy it to `<config>/www/entity-graph-card.js`.
2. In Home Assistant, go to **Settings → Dashboards → Resources** (or the three-dot menu on any dashboard → **Manage resources**).
3. Add a new resource:
   - **URL:** `/local/entity-graph-card.js`
   - **Resource type:** JavaScript Module
4. Refresh your browser.

## Configuration

Add **Helpmeet: Entity Graph** directly from the Home Assistant dashboard **+ Add Card** picker and configure it in the visual editor, or add it via YAML:

```yaml
type: custom:entity-graph-card
title: Entity Graph
junk_filter_default: true
```

| Option | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | `string` | **Yes** | — | `custom:entity-graph-card` |
| `title` | `string` | No | `"Entity Graph"` | Title shown in the card badge and full-screen toolbar. |
| `junk_filter_default` | `boolean` | No | `true` | Initial state of **Hide Junk** before per-user preferences are saved. |

### Full-Screen Controls

- **Floor Dropdown** — Toggle one or more floors or select **All Floors**.
- **Hide Junk** — Toggle secondary device-entity filtering.
- **Search** — Filter/highlight nodes (including bundled child entities) by name, entity ID, or domain; press `Enter` to focus and inspect the first match.
- **Kind Pills** — Toggle visibility of `Floors`, `Areas`, `Entities`, and `Automations`.
- **Fit / Reset Layout / Refresh** — Re-center the view, clear saved positions for the active floor selection and re-run force layout, or reload Home Assistant registries and `search/related` data.

## Development

```bash
npm ci
npm test
npm run build
```

- `npm test` runs unit tests via `tsx --test test/*.test.ts`.
- `npm run build` bundles TypeScript sources and D3 modules into `dist/entity-graph-card.js`.

## License

[MIT](LICENSE). Entity Graph is part of Helpmeet, a family of Home Assistant integrations.
