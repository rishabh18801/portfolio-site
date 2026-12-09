"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useContent } from "@/lib/content-context";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  const { projects: PROJECTS, filters: FILTERS } = useContent();
  const [f, setF] = useState("all");
  const list = useMemo(
    () => (f === "all" ? PROJECTS : PROJECTS.filter((p) => p.tag === f)),
    [f, PROJECTS],
  );

  return (
    <>
      <div
        className="mb-8 inline-flex flex-wrap gap-1 rounded-full border border-line/90 bg-paper/90 p-1 shadow-[0_2px_12px_-6px_rgba(16,21,28,0.08)] backdrop-blur-md"
        role="group"
        aria-label="Filter projects"
      >
        {FILTERS.map((x) => {
          const count = x.k === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.tag === x.k).length;
          const active = f === x.k;
          return (
            <button
              key={x.k}
              aria-pressed={active}
              onClick={() => setF(x.k)}
              className={`seg relative z-10 ${active ? "text-white" : "text-muted hover:text-ink"}`}
            >
              {active && (
                <motion.span
                  layoutId="projects-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-ink shadow-sm"
                />
              )}
              {x.l} <span className="tabular-nums opacity-65">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {list.map((p, i) => (
          <ProjectCard key={p.id} p={p} index={PROJECTS.indexOf(p)} delay={Math.min(i, 3) * 0.05} />
        ))}
      </div>
    </>
  );
}
