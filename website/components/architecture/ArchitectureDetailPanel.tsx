import type { ArchitectureNode } from "@/types/architecture";

const layerLabels: Record<ArchitectureNode["layer"], string> = {
  hw: "Hardware",
  bsp: "BSP / Platform",
  app: "Application",
  security: "Security",
  edge: "Edge / Field",
};

interface ArchitectureDetailPanelProps {
  node: ArchitectureNode;
}

export default function ArchitectureDetailPanel({
  node,
}: ArchitectureDetailPanelProps) {
  return (
    <article
      key={node.id}
      className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-[0_0_0_1px_rgba(37,99,235,0.08)] transition-opacity duration-300"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-400">
        {layerLabels[node.layer]}
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-white">{node.label}</h2>
      <p className="mt-1 text-sm text-slate-400">{node.role}</p>
      <p className="mt-5 leading-7 text-slate-300">{node.summary}</p>

      <section className="mt-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
          What it does
        </h3>
        <ul className="mt-3 space-y-3">
          {node.details.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-6 text-slate-400"
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-500"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
          Interfaces
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {node.interfaces.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
          Security notes
        </h3>
        <ul className="mt-3 space-y-3">
          {node.securityNotes.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-sm leading-6 text-slate-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
