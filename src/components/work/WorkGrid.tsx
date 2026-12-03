"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/cn";

const filters = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;

export function WorkGrid() {
  const [active, setActive] = useState<string>("All");
  const list = useMemo<Project[]>(() => (active === "All" ? projects : projects.filter((p) => p.category === active)), [active]);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={cn(
              "relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
              active === f ? "text-white" : "border border-line-strong text-muted hover:border-green hover:text-heading",
            )}
          >
            {active === f && (
              <motion.span layoutId="work-filter" className="absolute inset-0 -z-10 rounded-full bg-navy" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
            )}
            {f}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "project" : "projects"}
      </p>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              layout
              key={p.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
