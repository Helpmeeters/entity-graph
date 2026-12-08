import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  buildIconTransform,
  DEFAULT_ICON_VIEWBOX,
  getCachedHaIcon,
  getNodeIconData,
  ICONS,
  normalizeHaIcon,
  parseViewBox,
  resetHaIconCache,
  resolveHaIcon,
} from "../src/icons";
import { buildTooltipHtml } from "../src/tooltip";
import type { GraphNode } from "../src/types";

const origDocument = globalThis.document;
const origCustomElements = globalThis.customElements;

function restoreDomGlobals(): void {
  if (origDocument === undefined) {
    delete (globalThis as Record<string, unknown>).document;
  } else {
    globalThis.document = origDocument;
  }
  if (origCustomElements === undefined) {
    delete (globalThis as Record<string, unknown>).customElements;
  } else {
    globalThis.customElements = origCustomElements;
  }
}

beforeEach(() => {
  resetHaIconCache();
});

afterEach(() => {
  resetHaIconCache();
  restoreDomGlobals();
});

describe("HA icon helpers and resolution", () => {
  it("normalizes icon strings and parses SVG viewBox transforms", () => {
    assert.equal(normalizeHaIcon(" mdi:sofa "), "mdi:sofa");
    assert.equal(normalizeHaIcon(""), null);
    assert.equal(normalizeHaIcon("   "), null);
    assert.equal(normalizeHaIcon(null), null);
    assert.equal(normalizeHaIcon(undefined), null);

    assert.deepEqual(parseViewBox("0 0 24 24"), { minX: 0, minY: 0, width: 24, height: 24 });
    assert.deepEqual(parseViewBox("10, 20, 100, 50"), {
      minX: 10,
      minY: 20,
      width: 100,
      height: 50,
    });
    assert.deepEqual(parseViewBox("invalid"), { minX: 0, minY: 0, width: 24, height: 24 });

    assert.equal(buildIconTransform(24, "0 0 24 24"), "translate(-12,-12) scale(1)");
    assert.equal(buildIconTransform(24, "0 0 48 48"), "translate(-12,-12) scale(0.5)");
  });

  it("falls back to node.iconPath when no HA icon is set or when running outside DOM", async () => {
    assert.equal(await resolveHaIcon(null), null);
    assert.equal(await resolveHaIcon(""), null);
    assert.equal(await resolveHaIcon("mdi:home-floor-1"), null);

    const floorData = getNodeIconData({ icon: null, iconPath: ICONS.floor });
    assert.deepEqual(floorData, { path: ICONS.floor, viewBox: DEFAULT_ICON_VIEWBOX });

    const areaData = getNodeIconData({ icon: "mdi:bookshelf", iconPath: ICONS.area });
    assert.deepEqual(areaData, { path: ICONS.area, viewBox: DEFAULT_ICON_VIEWBOX });
  });

  it("resolves and caches SVG paths from HA's <ha-icon> shadow DOM and renders them in tooltips", async () => {
    let createdIcons = 0;
    let removedIcons = 0;

    interface MockEl {
      tag: string;
      id: string;
      style: Record<string, string>;
      attrs: Record<string, string>;
      children: MockEl[];
      icon?: string;
      _path?: string;
      _secondaryPath?: string;
      _viewBox?: string;
      shadowRoot?: {
        querySelector: (sel: string) => unknown;
      };
      setAttribute: (k: string, v: string) => void;
      getAttribute: (k: string) => string | null;
      appendChild: (child: MockEl) => MockEl;
      remove: () => void;
    }

    const elementsById = new Map<string, MockEl>();
    const makeEl = (tag: string): MockEl => {
      const el: MockEl = {
        tag,
        id: "",
        style: {},
        attrs: {},
        children: [],
        setAttribute(k, v) {
          this.attrs[k] = v;
        },
        getAttribute(k) {
          return this.attrs[k] ?? null;
        },
        appendChild(child) {
          this.children.push(child);
          if (child.id) elementsById.set(child.id, child);
          if (child.tag === "ha-icon") {
            const iconKey = child.icon || child.attrs.icon;
            if (iconKey === "mdi:home-floor-1") {
              setTimeout(() => {
                child._path = "M12,3L2,12H5V20H19V12H22L12,3M10,8H14V18H12V10H10V8Z";
              }, 10);
            } else if (iconKey === "custom:duotone-room") {
              setTimeout(() => {
                child.shadowRoot = {
                  querySelector: (sel: string) =>
                    sel === "ha-svg-icon"
                      ? {
                          shadowRoot: {
                            querySelector: (s2: string) =>
                              s2 === "svg"
                                ? {
                                    getAttribute: (a: string) =>
                                      a === "viewBox" ? "0 0 100 100" : null,
                                    querySelectorAll: () => [
                                      { getAttribute: () => "M10,10H90V90H10Z" },
                                      { getAttribute: () => "M25,25H75V75H25Z" },
                                    ],
                                  }
                                : null,
                          },
                        }
                      : null,
                };
              }, 10);
            }
          }
          return child;
        },
        remove() {
          if (this.tag === "ha-icon") removedIcons++;
          if (this.id) elementsById.delete(this.id);
        },
      };
      return el;
    };

    const mockBody = makeEl("body");
    (globalThis as Record<string, unknown>).document = {
      body: mockBody,
      getElementById: (id: string) => elementsById.get(id) ?? null,
      createElement: (tag: string) => {
        if (tag === "ha-icon") createdIcons++;
        return makeEl(tag);
      },
    };
    (globalThis as Record<string, unknown>).customElements = {
      get: (name: string) => (name === "ha-icon" ? class {} : undefined),
      whenDefined: async () => undefined,
    };

    // Concurrent calls for the same icon should deduplicate to a single <ha-icon>
    const [r1, r2] = await Promise.all([
      resolveHaIcon("mdi:home-floor-1"),
      resolveHaIcon("mdi:home-floor-1"),
    ]);
    assert.deepEqual(r1, {
      path: "M12,3L2,12H5V20H19V12H22L12,3M10,8H14V18H12V10H10V8Z",
      secondaryPath: null,
      viewBox: "0 0 24 24",
    });
    assert.deepEqual(r2, r1);
    assert.equal(createdIcons, 1);
    assert.equal(removedIcons, 1);
    assert.deepEqual(getCachedHaIcon("mdi:home-floor-1"), r1);

    // Subsequent call hits cache without creating another <ha-icon>
    const r3 = await resolveHaIcon("mdi:home-floor-1");
    assert.deepEqual(r3, r1);
    assert.equal(createdIcons, 1);

    // Custom icon via ha-svg-icon shadow DOM with custom viewBox + secondary path
    const custom = await resolveHaIcon("custom:duotone-room");
    assert.deepEqual(custom, {
      path: "M10,10H90V90H10Z",
      secondaryPath: "M25,25H75V75H25Z",
      viewBox: "0 0 100 100",
    });

    // Tooltip renders the resolved HA icon path & viewBox
    const floorNode: GraphNode = {
      id: "floor:f1",
      rawId: "f1",
      kind: "floor",
      name: "Main Floor",
      icon: "mdi:home-floor-1",
      iconPath: ICONS.floor,
      radius: 22,
      active: true,
      isSecondaryJunk: false,
      degree: 1,
      connections: [],
    };
    const floorHtml = buildTooltipHtml(floorNode);
    assert.equal(
      floorHtml.includes('d="M12,3L2,12H5V20H19V12H22L12,3M10,8H14V18H12V10H10V8Z"'),
      true,
    );

    const customAreaNode: GraphNode = {
      id: "area:studio",
      rawId: "studio",
      kind: "area",
      name: "Studio",
      icon: "custom:duotone-room",
      iconPath: ICONS.area,
      radius: 16,
      active: true,
      isSecondaryJunk: false,
      degree: 1,
      connections: [],
    };
    const areaHtml = buildTooltipHtml(customAreaNode);
    assert.equal(areaHtml.includes('viewBox="0 0 100 100"'), true);
    assert.equal(areaHtml.includes('d="M10,10H90V90H10Z"'), true);
    assert.equal(areaHtml.includes('d="M25,25H75V75H25Z"'), true);

    // Unresolvable icon times out cleanly, caches null, and falls back to default iconPath
    const missing = await resolveHaIcon("mdi:does-not-exist", 60);
    assert.equal(missing, null);
    assert.equal(getCachedHaIcon("mdi:does-not-exist"), null);
    assert.deepEqual(getNodeIconData({ icon: "mdi:does-not-exist", iconPath: ICONS.area }), {
      path: ICONS.area,
      viewBox: DEFAULT_ICON_VIEWBOX,
    });
  });
});
