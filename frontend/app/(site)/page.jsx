"use client";

import { useState } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import ProjectCard from "@/components/ProjectCard";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";
import { useContent } from "@/lib/content-context";
import { Ico } from "@/components/icons";
import { Reveal, SectionBg, SectionHead } from "@/components/ui";

export default function Home() {
  const { projects: PROJECTS, education: EDUCATION, featured: FEATURED, roles } = useContent();
  const [roleKey, setRoleKey] = useState(roles?.[0]?.key || "ai");
  const featured = (FEATURED || [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <>
      <Hero roleKey={roleKey} setRoleKey={setRoleKey} />
      <Marquee />
      <About />
      <Skills roleKey={roleKey} setRoleKey={setRoleKey} />
      <Experience />

      <section id="projects" className="relative scroll-mt-16 overflow-clip border-b border-line">
        <SectionBg src="/bg/projects.webp" />
        <div className="wrap relative py-20">
          <SectionHead
            n="04"
            title="Featured projects"
            action={
              <Link
                href="/projects"
                className="btn py-2.5 text-[13.5px] font-mono text-accent hover:border-accent/40"
              >
                All {PROJECTS.length} projects <Ico.arrow />
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <ProjectCard key={p.id} p={p} index={i} delay={Math.min(i, 3) * 0.05} />
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="relative scroll-mt-16 overflow-clip border-b border-line bg-surface">
        <SectionBg src="/bg/education.webp" tone="surface" />
        <div className="wrap relative py-20">
          <SectionHead
            n="05"
            title="Education"
            note="Foundations in Electronics & Communication Engineering."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {EDUCATION.map((e, i) => (
              <Reveal key={e.h} delay={i * 0.07}>
                <article className="card card-hover flex h-full flex-col justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                      {i === 0 ? "Undergraduate Degree" : "Secondary Education"}
                    </span>
                    <h3 className="mt-2.5 font-display text-[20px] font-bold tracking-tight text-ink">{e.h}</h3>
                    <p className="mt-1.5 text-[14.5px] text-ink2">{e.sub}</p>
                  </div>
                  <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-lineSoft pt-5">
                    {e.facts.map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-lineSoft bg-surface/85 px-3.5 py-2.5">
                        <dt className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted">{k}</dt>
                        <dd className="mt-1 font-display text-[16px] font-bold tabular-nums text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
