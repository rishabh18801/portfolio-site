"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRoles, useSkillBars } from "@/lib/content-context";
import { Reveal, SectionBg, SectionHead } from "./ui";

function Bar({ label, value, delay }) {
  const reduce = useReducedMotion();
  return (
    <div className="group">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[14px] font-medium text-ink2 transition-colors group-hover:text-ink">{label}</span>
        <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-ink2">
          {value}%
        </span>
      </div>
      <div className="mt-2 h-[7px] w-full overflow-hidden rounded-full bg-surface2/90 p-[1px]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent via-[#3e5be0] to-signal"
          initial={reduce ? false : { width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.85, delay: delay + 0.15, ease: [0.2, 0.7, 0.3, 1] }}
          style={reduce ? { width: `${value}%` } : undefined}
        />
      </div>
    </div>
  );
}

export default function Skills({ roleKey, setRoleKey }) {
  const ROLES = useRoles();
  const SKILL_BARS = useSkillBars();
  const r = ROLES[roleKey] ?? Object.values(ROLES)[0];
  const bars = SKILL_BARS[roleKey] ?? [];

  return (
    <section id="skills" className="relative scroll-mt-16 overflow-clip border-b border-line bg-surface">
      <SectionBg src="/bg/skills.webp" tone="surface" />
      <div className="wrap relative py-20">
        <SectionHead n="02" title="Skills" note="The same toolkit, grouped the way each kind of role reads it." />

        <div
          className="mb-8 inline-flex flex-wrap gap-1 rounded-full border border-line/90 bg-paper/90 p-1 shadow-[0_2px_12px_-6px_rgba(16,21,28,0.08)] backdrop-blur-md"
          role="group"
          aria-label="Skill profile"
        >
          {Object.keys(ROLES).map((k) => {
            const active = k === roleKey;
            return (
              <button
                key={k}
                aria-pressed={active}
                onClick={() => setRoleKey(k)}
                className={`seg relative z-10 ${active ? "text-white" : "text-muted hover:text-ink"}`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-role-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-ink shadow-sm"
                  />
                )}
                {ROLES[k].label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <Reveal>
            <div className="card card-hover h-full">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-[20px] font-bold tracking-tight text-ink">Core strengths</h3>
                  <p className="mt-1 text-[13.5px] text-muted">
                    Self-assessed for the <span className="font-medium text-ink2">{r.label.toLowerCase()}</span> track.
                  </p>
                </div>
                <span className="rounded-lg border border-accent/20 bg-accentSoft px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent">
                  {r.label}
                </span>
              </div>
              <div className="mt-7 grid gap-5">
                {bars.map((b, i) => (
                  <Bar key={`${roleKey}-${b.n}`} label={b.n} value={b.v} delay={i * 0.06} />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card card-hover h-full">
              {r.skills.map((g, gi) => (
                <div key={g.h} className={gi === 0 ? "" : "mt-5 border-t border-lineSoft pt-5"}>
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="eyebrow text-accent">{g.h}</h4>
                    <span className="font-mono text-[10.5px] text-muted/80">{g.items.length}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {g.items.map((i) => (
                      <span key={i} className={`chip ${g.hot ? "chip-hot" : ""}`}>
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
