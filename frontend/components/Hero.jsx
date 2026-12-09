"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useContent, useRoles } from "@/lib/content-context";
import { Ico } from "./icons";
import { CountUp, Reveal, SectionBg } from "./ui";

export default function Hero({ roleKey, setRoleKey }) {
  const { profile: PROFILE, stats: STATS, resumes: RESUMES } = useContent();
  const ROLES = useRoles();
  const r = ROLES[roleKey] ?? Object.values(ROLES)[0];
  const resume = RESUMES.find((x) => x.key === roleKey) ?? RESUMES[0];
  if (!r) return null;
  const reduce = useReducedMotion();

  return (
    <section id="top" className="glow relative overflow-clip border-b border-line">
      <SectionBg src="/bg/hero.webp" veilClass="bg-gradient-to-r from-paper/75 via-paper/35 to-paper/10" />
      <div className="wrap relative pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <Reveal>
            <div className="flex items-center gap-3 font-mono text-[11.5px] text-ink2">
              <span className="h-px w-7 shrink-0 bg-signal" aria-hidden="true" />
              Open to AI &amp; backend roles · {PROFILE.location}
            </div>

            <h1 className="mt-6 font-display text-[clamp(42px,6.8vw,74px)] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink">
              Rishabh Jaiswal
            </h1>

            <AnimatePresence mode="wait">
              <motion.div
                key={roleKey}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <p className="bg-gradient-to-r from-accent to-[#1b319c] bg-clip-text font-display text-[clamp(20px,2.7vw,28px)] font-extrabold text-transparent">
                    {r.title}
                  </p>
                  <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />
                  <p className="font-mono text-[12.5px] text-muted">{r.sub}</p>
                </div>
                <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.68] text-ink2">{r.summary}</p>
              </motion.div>
            </AnimatePresence>

            <div
              className="mt-7 inline-flex flex-wrap gap-1 rounded-full border border-line/90 bg-paper/90 p-1 shadow-[0_2px_12px_-6px_rgba(16,21,28,0.08)] backdrop-blur-md"
              role="group"
              aria-label="Choose a profile"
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
                        layoutId="hero-role-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ink shadow-sm"
                      />
                    )}
                    {ROLES[k].label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={resume.file} download>
                Download {r.label} CV <Ico.download />
              </a>
              <Link className="btn" href="/projects">
                Explore all projects <Ico.arrow />
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-3 text-[13px] text-muted">
              <span className="font-mono text-[11.5px] uppercase tracking-[0.1em]">Connect</span>
              <span className="h-px w-6 bg-line" aria-hidden="true" />
              {[
                { href: PROFILE.github, label: "GitHub", icon: <Ico.github />, external: true },
                { href: PROFILE.linkedin, label: "LinkedIn", icon: <Ico.linkedin />, external: true },
                { href: `mailto:${PROFILE.email}`, label: "Email", icon: <Ico.mail />, external: false },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-paper/90 text-ink2 shadow-[0_1px_2px_rgba(16,21,28,0.04)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-[0_6px_16px_-6px_rgba(45,74,208,0.25)]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Dark obsidian flagship telemetry console floating over the bright glass artwork */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-[#1f293d] bg-[#0c111b] text-[#e5ebf5] shadow-[0_28px_64px_-22px_rgba(16,21,28,0.45),0_0_0_1px_rgba(255,255,255,0.06)]">
              {/* subtle ambient glow inside the terminal */}
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#2d4ad0]/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[#0f7a5a]/20 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
                  <span className="ml-2 font-mono text-[11.5px] text-white/60">agent_failover.log</span>
                </div>
                <span className="font-mono text-[11px] tracking-[0.08em] text-[#6ee7b7]/75">
                  failover ready
                </span>
              </div>

              <div className="relative space-y-2 px-5 py-5 font-mono text-[12.3px] leading-relaxed">
                <p>
                  <span className="text-white/40">12:04:11</span>{" "}
                  <span className="text-[#8ea6ff]">sales_agent</span>{" "}
                  <span className="text-white/80">token quota exhausted</span>
                </p>
                <p>
                  <span className="text-white/40">12:04:11</span>{" "}
                  <span className="text-[#fbbf24]">router</span>{" "}
                  <span className="text-white/80">handing off → backup_agent</span>
                </p>
                <p>
                  <span className="text-white/40">12:04:12</span>{" "}
                  <span className="text-[#6ee7b7]">backup_agent</span>{" "}
                  <span className="text-white/80">context restored (14 turns)</span>
                </p>
                <p>
                  <span className="text-white/40">12:04:12</span>{" "}
                  <span className="text-[#6ee7b7]">backup_agent</span>{" "}
                  <span className="text-white/80">reply delivered · 0 dropped requests</span>
                </p>

                <div className="!mt-4 border-t border-white/10 pt-4">
                  <p>
                    <span className="text-[#8ea6ff]">router.explain</span>
                    <span className="text-white/45">()</span>
                  </p>
                  <p className="mt-1 text-white/80">
                    → routine queries resolved via <span className="text-[#6ee7b7]">PostgreSQL</span>
                  </p>
                  <p className="text-white/80">
                    → LLM tokens <span className="text-[#6ee7b7]">▼ ~40%</span> month over month
                  </p>
                  <p className="mt-1">
                    <span className="text-white/45">$</span>{" "}
                    <span className="ml-1 inline-block h-[13px] w-[7px] translate-y-[2px] animate-blink bg-[#8ea6ff]" />
                  </p>
                </div>
              </div>

              <div className="relative grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-white/[0.02] text-center font-mono text-[10.5px] text-white/60">
                <div className="px-3 py-2.5">
                  <span className="block font-semibold text-[#6ee7b7]">SQL First</span>
                  <span>Direct cache</span>
                </div>
                <div className="px-3 py-2.5">
                  <span className="block font-semibold text-[#8ea6ff]">Reserved</span>
                  <span>Backup quota</span>
                </div>
                <div className="px-3 py-2.5">
                  <span className="block font-semibold text-white">0 Dropped</span>
                  <span>Live SLA</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Elevated glass KPI metrics strip */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={0.05 * i}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-line/90 bg-paper/85 px-5 py-6 shadow-card ring-1 ring-inset ring-white/75 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-card-hover">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted/80">
                  0{i + 1}
                </span>
                <b className="mt-2 block font-display text-[clamp(26px,3.6vw,36px)] font-extrabold leading-none tracking-tight text-ink tabular-nums">
                  <CountUp value={s.n} />
                </b>
                <span className="mt-2 block text-[13px] leading-snug text-ink2/80">{s.l}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
