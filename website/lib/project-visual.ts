const accents = {
  sky: {
    panel: "from-sky-500/25 via-slate-950 to-slate-950",
    bar: "from-sky-400 to-blue-600",
    glow: "bg-sky-500/20",
    text: "text-sky-300",
  },
  rose: {
    panel: "from-rose-500/25 via-slate-950 to-slate-950",
    bar: "from-rose-400 to-rose-700",
    glow: "bg-rose-500/20",
    text: "text-rose-300",
  },
  amber: {
    panel: "from-amber-500/25 via-slate-950 to-slate-950",
    bar: "from-amber-400 to-orange-600",
    glow: "bg-amber-500/20",
    text: "text-amber-300",
  },
  emerald: {
    panel: "from-emerald-500/25 via-slate-950 to-slate-950",
    bar: "from-emerald-400 to-teal-700",
    glow: "bg-emerald-500/20",
    text: "text-emerald-300",
  },
  cyan: {
    panel: "from-cyan-500/25 via-slate-950 to-slate-950",
    bar: "from-cyan-400 to-blue-700",
    glow: "bg-cyan-500/20",
    text: "text-cyan-300",
  },
  violet: {
    panel: "from-violet-500/25 via-slate-950 to-slate-950",
    bar: "from-violet-400 to-indigo-700",
    glow: "bg-violet-500/20",
    text: "text-violet-300",
  },
} as const;

export type ProjectAccent = keyof typeof accents;

const bySlug: Record<string, ProjectAccent> = {
  "ai-ip-camera": "sky",
  "smart-patch": "rose",
  "fire-alarm-panel": "amber",
  "industrial-iot": "emerald",
  "automotive-test": "cyan",
  "custom-embedded-systems": "violet",
};

export function getProjectVisual(slug: string) {
  const accent = bySlug[slug] ?? "sky";
  return accents[accent];
}
