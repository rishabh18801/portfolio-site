"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-context";
import { Reveal, SectionBg, SectionHead } from "./ui";

function Job({ job, first, last }) {
  const [open, setOpen] = useState(false);
  const shown = open ? job.bullets : job.bullets.slice(0, 4);
  const hidden = job.bullets.length - 4;

  return (
    <article className="relative pl-9 sm:pl-12">
      {/* gradient timeline rail & node */}
      <span
        className={`absolute left-[6px] top-6 z-10 h-3.5 w-3.5 rounded-full border-2 ${
          first
            ? "border-signal bg-signal ring-4 ring-signalSoft"
            : "border-accent bg-paper ring-4 ring-accentSoft/70"
        }`}
        aria-hidden="true"
      />
      {!last && (
        <span
          className="absolute bottom-[-32px] left-[12px] top-10 w-[2px] bg-gradient-to-b from-accent/45 via-line to-line"
          aria-hidden="true"
        />
      )}

      <div className="card card-hover">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-lineSoft pb-4">
          <h3 className="font-display text-[20px] font-bold tracking-tight text-ink">{job.role}</h3>
          <span className="rounded-lg border border-accent/20 bg-accentSoft/70 px-2.5 py-0.5 text-[13.5px] font-semibold text-accent">
            {job.co}
          </span>
          <span className="font-mono text-[12px] text-muted">· {job.place}</span>
          <div className="flex items-center gap-2 sm:ml-auto">
            {first && (
              <span className="rounded-[3px] border border-signal/40 px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-signal">
                current
              </span>
            )}
            <span className="rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink2">
              {job.when}
            </span>
          </div>
        </div>

        <ul className="mt-4 grid gap-2.5">
          {shown.map((b, i) => (
            <li key={i} className="relative pl-5 text-[14.5px] leading-relaxed text-ink2">
              <span
                className={`absolute left-0 top-[10px] h-1.5 w-1.5 rounded-[2px] ${
                  first ? "bg-signal/75" : "bg-accent/70"
                }`}
                aria-hidden="true"
              />
              {b}
            </li>
          ))}
        </ul>

        {hidden > 0 && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-accent/25 bg-accentSoft/60 px-3 py-1.5 font-mono text-[12px] font-medium text-accent transition-colors hover:border-accent/45 hover:bg-accentSoft"
          >
            {open ? "− Show fewer highlights" : `+ Show ${hidden} more responsibilities`}
          </button>
        )}
      </div>
    </article>
  );
}

export default function Experience() {
  const { jobs: JOBS } = useContent();

  return (
    <section id="experience" className="relative scroll-mt-16 overflow-clip border-b border-line">
      <SectionBg src="/bg/experience.webp" veilClass="bg-gradient-to-b from-paper/50 via-paper/20 to-paper/30" />
      <div className="wrap relative py-20">
        <SectionHead
          n="03"
          title="Experience"
          note="From PLC ladder logic on a production line to agent orchestration in a CRM."
        />
        <div className="grid gap-8">
          {JOBS.map((j, i) => (
            <Reveal key={j.co} delay={i * 0.06}>
              <Job job={j} first={i === 0} last={i === JOBS.length - 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
