import Image from "next/image";
import { getProjectVisual } from "@/lib/project-visual";
import type { ProjectCaseStudy } from "@/types/project";

interface ProjectCardMediaProps {
  project: Pick<ProjectCaseStudy, "slug" | "emoji" | "title" | "company" | "facts" | "images">;
  compact?: boolean;
}

export default function ProjectCardMedia({
  project,
  compact = false,
}: ProjectCardMediaProps) {
  const visual = getProjectVisual(project.slug);
  const domain =
    project.facts.find((fact) => fact.label === "Domain")?.value ??
    project.company;
  const hero = project.images?.hero;
  const alt = project.images?.alt ?? project.title;

  if (hero) {
    return (
      <div
        className={`relative mb-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 ${
          compact ? "aspect-[16/10]" : "aspect-[16/10]"
        }`}
      >
        <div className={`absolute inset-x-0 top-0 z-10 h-1.5 bg-gradient-to-r ${visual.bar}`} />
        <Image
          src={hero}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <span
          className={`absolute bottom-3 right-3 z-10 rounded-md bg-slate-950/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur ${visual.text}`}
        >
          {domain}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative mb-5 overflow-hidden rounded-xl bg-gradient-to-br ${visual.panel}`}
    >
      <div className={`h-1.5 bg-gradient-to-r ${visual.bar}`} />
      <div
        className={`flex items-end justify-between px-5 ${
          compact ? "min-h-24 pb-4 pt-7" : "min-h-28 pb-5 pt-8"
        }`}
      >
        <span className={compact ? "text-3xl" : "text-5xl"}>{project.emoji}</span>
        <span
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${visual.text}`}
        >
          {domain}
        </span>
      </div>
    </div>
  );
}
