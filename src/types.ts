export type NodeKind = "floor" | "area" | "entity" | "automation";

export type EdgeRel =
  | "floor_area"
  | "area_member"
  | "automation_entity"
  | "automation_area"
  | "automation_automation"
  | "group_member";

export interface HassState {
  state: string;
  attributes?: Record<string, unknown>;
}

export interface HassAreaEntry {
  area_id: string;
  name?: string;
  icon?: string | null;
  floor_id?: string | null;
}

export interface HassDeviceEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  manufacturer?: string | null;
  area_id?: string | null;
}

export interface HassEntityEntry {
  entity_id: string;
  device_id?: string | null;
  area_id?: string | null;
  name?: string | null;
  original_name?: string | null;
  original_device_class?: string | null;
  entity_category?: string | null;
  platform?: string | null;
  disabled_by?: string | null;
  hidden_by?: string | null;
}

export interface HassFloorEntry {
  floor_id: string;
  name?: string | null;
  icon?: string | null;
  level?: number | null;
}

export interface HassRelatedResult {
  entity?: string[];
  automation?: string[];
  area?: string[];
}

export interface Hass {
  states?: Record<string, HassState>;
  callWS?: <T = unknown>(msg: Record<string, unknown>) => Promise<T>;
}

export interface EntityGraphCardConfig {
  type?: string;
  title?: string;
  junk_filter_default?: boolean;
}

export interface FilterDefaults {
  junkFilterDefault?: boolean;
}

export interface KindFilters {
  floor: boolean;
  area: boolean;
  entity: boolean;
  automation: boolean;
}

export type NodePositions = Record<string, [number, number]>;

export interface FloorLayoutEntry {
  positions: NodePositions;
}

export interface LayoutStore {
  junkFilter?: boolean;
  floorFilters?: string[];
  kindFilters: KindFilters;
  floors: Record<string, FloorLayoutEntry>;
}

export interface PersistedFilters {
  junkFilter: boolean;
  floorFilters: string[];
  kindFilters: KindFilters;
}

export interface BaseGraphNode {
  id: string;
  rawId: string;
  kind: NodeKind;
  name: string;
  icon?: string | null;
  iconPath: string;
  radius: number;
  active: boolean;
  isSecondaryJunk: boolean;
  mdiIcon?: string;
  floorId?: string | null;
  floor?: string | null;
  domain?: string;
  deviceClass?: string | null;
  state?: string;
  mode?: string;
  lastTriggered?: string | null;
  unit?: string | null;
  areaId?: string | null;
  areaName?: string | null;
  deviceId?: string | null;
  deviceName?: string | null;
  brightness?: string | null;
  temperature?: number | string | null;
  isBundle?: boolean;
  bundleCount?: number;
  bundleDomains?: string[];
  bundleMembers?: BaseGraphNode[];
}

export interface NodeConnection {
  id: string;
  name: string;
  kind: NodeKind;
  rel: EdgeRel;
  relLabel: string;
}

export interface AutomationConnection {
  id: string;
  name: string;
  kind: NodeKind;
  viaAutomations: string[];
}

export interface GraphNode extends BaseGraphNode {
  degree: number;
  connections: NodeConnection[];
  viaAutomationConnections?: AutomationConnection[];
}

export interface GraphEdge {
  source: string;
  target: string;
  rel: EdgeRel;
}

export interface PackedChild {
  member: BaseGraphNode;
  cx: number;
  cy: number;
  cr: number;
}

export interface SimulationNode extends GraphNode {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
  _packedChildren?: PackedChild[];
}

export interface SimulationEdge {
  source: string | SimulationNode;
  target: string | SimulationNode;
  rel: EdgeRel;
}

export interface GraphCounts {
  floor: number;
  area: number;
  entity: number;
  automation: number;
  edges: number;
}

export interface BaseGraphData {
  nodesMap: Map<string, BaseGraphNode>;
  edges: GraphEdge[];
  floors: string[];
}

export interface FilteredGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  counts: GraphCounts;
  floors: string[];
}

export interface FilterOptions {
  junkFilter?: boolean;
  floorFilters?: string[];
  floorFilter?: string;
}

export interface HighlightResult {
  hovNodes: Set<string> | null;
  hovAutos: Set<string> | null;
}

export interface ForceGraphController {
  stop: () => void;
  fit: () => void;
  getPositions: () => NodePositions;
  setFilters: (filters: Partial<KindFilters>) => void;
  setSearch: (query: string) => void;
  focusNode: (nodeId: string) => void;
  findFirstMatch: (query: string) => SimulationNode | null;
}

export interface CustomCardDefinition {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}
