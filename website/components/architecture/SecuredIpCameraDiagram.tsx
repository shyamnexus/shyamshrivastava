"use client";

import type {
  ArchitectureEdge,
  ArchitectureFlowMode,
  ArchitectureNode,
} from "@/types/architecture";

const layerStroke: Record<ArchitectureNode["layer"], string> = {
  hw: "stroke-cyan-500/70",
  bsp: "stroke-sky-500/70",
  app: "stroke-blue-500/70",
  security: "stroke-emerald-500/70",
  edge: "stroke-indigo-400/70",
};

function nodeCenter(node: ArchitectureNode) {
  return {
    x: node.x + node.w / 2,
    y: node.y + node.h / 2,
  };
}

function edgePath(
  from: ArchitectureNode,
  to: ArchitectureNode,
  explicit?: string,
) {
  if (explicit) return explicit;

  const a = nodeCenter(from);
  const b = nodeCenter(to);
  const midY = (a.y + b.y) / 2;

  if (Math.abs(a.x - b.x) < 24) {
    return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  }

  return `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
}

interface SecuredIpCameraDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  selectedId: string;
  flowMode: ArchitectureFlowMode;
  playing: boolean;
  onSelect: (id: string) => void;
}

export default function SecuredIpCameraDiagram({
  nodes,
  edges,
  selectedId,
  flowMode,
  playing,
  onSelect,
}: SecuredIpCameraDiagramProps) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const markerColor = flowMode === "trust" ? "#34d399" : "#60a5fa";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.16),_transparent_55%),linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[length:100%_100%,28px_28px,28px_28px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-10 size-56 rounded-full bg-blue-600/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-0 size-64 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <svg
        viewBox="0 0 880 600"
        role="img"
        aria-label="Secured IP camera subsystem block diagram"
        className="relative z-10 h-auto w-full"
      >
        <title>Secured IP camera architecture</title>
        <defs>
          <filter id="arch-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {edges.map((edge) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const active =
            flowMode !== "idle" && edge.modes.includes(flowMode);
          const path = edgePath(from, to, edge.path);

          return (
            <g key={edge.id}>
              <path
                d={path}
                fill="none"
                stroke={active ? `${markerColor}55` : "#334155b3"}
                strokeWidth={active ? 3 : 1.5}
              />
              {active && (
                <>
                  <path
                    d={path}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeDasharray="10 14"
                    className={playing ? "arch-flow-dash" : undefined}
                    filter={playing ? "url(#arch-glow)" : undefined}
                  />
                  {playing && (
                    <circle r="5" fill={markerColor} filter="url(#arch-glow)">
                      <animateMotion
                        dur="1.8s"
                        repeatCount="indefinite"
                        path={path}
                      />
                    </circle>
                  )}
                </>
              )}
            </g>
          );
        })}

        {nodes.map((node) => {
          const selected = node.id === selectedId;
          const inActiveFlow =
            flowMode !== "idle" &&
            edges.some(
              (edge) =>
                edge.modes.includes(flowMode) &&
                (edge.from === node.id || edge.to === node.id),
            );

          return (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx={14}
                className={`fill-slate-950 ${layerStroke[node.layer]} ${
                  selected
                    ? "stroke-blue-400"
                    : inActiveFlow
                      ? "stroke-blue-500/80"
                      : ""
                }`}
                strokeWidth={selected ? 2.5 : 1.5}
                style={{
                  filter: selected
                    ? "drop-shadow(0 0 12px rgba(59,130,246,0.45))"
                    : inActiveFlow && playing
                      ? "drop-shadow(0 0 8px rgba(96,165,250,0.35))"
                      : undefined,
                }}
              />
              <foreignObject
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
              >
                <div className="h-full w-full">
                  <button
                    type="button"
                    onClick={() => onSelect(node.id)}
                    aria-pressed={selected}
                    className="flex h-full w-full flex-col items-start justify-center rounded-[14px] px-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {node.role}
                    </span>
                    <span className="mt-1 text-sm font-semibold leading-snug text-white">
                      {node.label}
                    </span>
                  </button>
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
