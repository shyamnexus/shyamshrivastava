"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";
import ArchitectureDetailPanel from "@/components/architecture/ArchitectureDetailPanel";
import SecuredIpCameraDiagram from "@/components/architecture/SecuredIpCameraDiagram";
import type {
  ArchitectureFlowMode,
  ArchitecturePageContent,
} from "@/types/architecture";

const flowOptions: Array<{ id: ArchitectureFlowMode; label: string }> = [
  { id: "idle", label: "Idle" },
  { id: "data", label: "Data path" },
  { id: "trust", label: "Trust chain" },
];

interface ArchitectureExplorerProps {
  content: ArchitecturePageContent;
}

export default function ArchitectureExplorer({
  content,
}: ArchitectureExplorerProps) {
  const [selectedId, setSelectedId] = useState(content.defaultNodeId);
  const [flowMode, setFlowMode] = useState<ArchitectureFlowMode>("idle");
  const [playing, setPlaying] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const selectedNode = useMemo(
    () =>
      content.nodes.find((node) => node.id === selectedId) ?? content.nodes[0],
    [content.nodes, selectedId],
  );

  const activeFlow = flowMode !== "idle";
  const animationPlaying = playing && !reduceMotion && activeFlow;

  function selectFlow(mode: ArchitectureFlowMode) {
    setFlowMode(mode);
    if (mode === "idle") {
      setPlaying(false);
      return;
    }
    if (!reduceMotion) setPlaying(true);
  }

  function togglePlay() {
    if (reduceMotion) return;

    if (!playing) {
      if (flowMode === "idle") setFlowMode("data");
      setPlaying(true);
      return;
    }

    setPlaying(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Architecture flow mode"
          className="flex flex-wrap gap-2"
        >
          {flowOptions.map((option) => {
            const active = flowMode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => selectFlow(option.id)}
                aria-pressed={active}
                className={`min-h-11 rounded-xl border px-4 text-sm font-medium transition ${
                  active
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-slate-700 bg-slate-950 text-slate-300 hover:border-blue-500/60 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={reduceMotion}
          onClick={togglePlay}
          aria-pressed={animationPlaying}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
            animationPlaying
              ? "border-blue-500 bg-blue-600 text-white"
              : "border-slate-700 bg-slate-950 text-slate-200 hover:border-blue-500"
          }`}
        >
          {animationPlaying ? (
            <Pause aria-hidden="true" className="size-4" />
          ) : (
            <Play aria-hidden="true" className="size-4" />
          )}
          {reduceMotion
            ? "Motion reduced"
            : animationPlaying
              ? "Pause flow"
              : "Play flow"}
        </button>
      </div>

      <p className="text-sm text-slate-400" aria-live="polite">
        {reduceMotion
          ? "System reduced-motion is on — paths highlight without animation."
          : animationPlaying
            ? `Animating the ${flowMode === "trust" ? "trust chain" : "data path"}.`
            : activeFlow
              ? "Path highlighted. Press Play to animate signal flow."
              : "Press Play, or choose Data path / Trust chain."}
      </p>

      <p className="sr-only" aria-live="polite">
        Selected subsystem: {selectedNode.label}
      </p>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(20rem,0.9fr)] lg:items-start">
        <SecuredIpCameraDiagram
          nodes={content.nodes}
          edges={content.edges}
          selectedId={selectedNode.id}
          flowMode={flowMode}
          playing={animationPlaying}
          onSelect={setSelectedId}
        />

        <div className="lg:sticky lg:top-24">
          <ArchitectureDetailPanel node={selectedNode} />
        </div>
      </div>
    </div>
  );
}
