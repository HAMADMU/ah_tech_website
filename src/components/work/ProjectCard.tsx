import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectVisual } from "./ProjectVisual";
import { cn } from "@/lib/cn";

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1.5 font-mono text-[11.5px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-green" aria-hidden />
      Sample project
    </span>
  );
}

export function ProjectCard({ project, size = "md", priority }: { project: Project; size?: "md" | "lg"; priority?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block focus-visible:outline-offset-8"
      aria-label={`${project.name}: ${project.summary} (sample project)`}
      data-priority={priority ? "true" : undefined}
    >
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface">
        <ProjectVisual project={project} className={size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"} />
        <SampleBadge className="absolute top-4 left-4" />
        <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-green text-green-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100 sm:translate-y-2 sm:group-hover:translate-y-0">
          <ArrowUpRight className="size-5" strokeWidth={2.5} aria-hidden />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold tracking-[-0.03em] transition-colors group-hover:text-accent">{project.name}</h3>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{project.summary}</p>
        </div>
        <div className="shrink-0 text-right text-xs text-subtle">
          <p className="inline-block rounded-full border border-line-strong px-2.5 py-1 font-medium text-heading">{project.category}</p>
          <p className="mt-2">{project.industry}</p>
        </div>
      </div>
    </Link>
  );
}
