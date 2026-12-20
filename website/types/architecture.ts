export type ArchitectureLayer =
  | "hw"
  | "bsp"
  | "app"
  | "security"
  | "edge";

export type ArchitectureFlowMode = "idle" | "data" | "trust";

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: ArchitectureLayer;
  summary: string;
  details: string[];
  interfaces: string[];
  securityNotes: string[];
  /** SVG layout box (viewBox units) */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ArchitectureEdge {
  id: string;
  from: string;
  to: string;
  modes: Array<"data" | "trust">;
  /** Optional SVG path override; otherwise orthogonal route is derived */
  path?: string;
}

export interface ArchitecturePageContent {
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  defaultNodeId: string;
}
