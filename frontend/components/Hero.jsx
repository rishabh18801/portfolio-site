"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useContent, useRoles, useSkillBars } from "@/lib/content-context";
import { Ico } from "./icons";
import { CountUp, Reveal, SectionBg } from "./ui";
import Scramble from "./Scramble";

export default function Hero({ roleKey, setRoleKey }) {
  const { profile: PROFILE, stats: STATS, resumes: RESUMES, projects: PROJECTS } = useContent();
  const ROLES = useRoles();
  const SKILL_BARS = useSkillBars();
  const reduce = useReducedMotion();
  const r = ROLES[roleKey] ?? Object.values(ROLES)[0];
  const resume = RESUMES.find((x) => x.key === roleKey) ?? RESUMES[0];

  /* The panel re-decodes whenever the role changes, so the hero introduces
     each profile by itself. Two rules keep that from being annoying: it only
     runs while the hero is actually on screen, and the visitor's first click
     on a profile stops it for good - nothing should move the ground under
     someone who has just made a choice. */
  const [autoRotate, setAutoRotate] = useState(true);
  const sectionRef = useRef(null);
  const keysRef = useRef([]);
  keysRef.current = Object.keys(ROLES);
  const roleCount = keysRef.current.length;

  useEffect(() => {
    if (!autoRotate || reduce || roleCount < 2) return;
    const el = sectionRef.current;
    if (!el) return;

    let timer = 0;
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      timer = setInterval(() => {
        if (document.hidden) return; // nothing to watch in a background tab
        const keys = keysRef.current;
        setRoleKey((k) => keys[(keys.indexOf(k) + 1) % keys.length]);
      }, 7000); // one full cascade is ~3.5s, then time to read it
    };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [autoRotate, reduce, roleCount, setRoleKey]);

  if (!r) return null;

  /* three groups keeps the hero from growing past the copy beside it */
  const groups = (r?.skills || []).slice(0, 3);
  const skillCount = (r?.skills || []).reduce((n, g) => n + (g.items?.length || 0), 0);
  const bars = (SKILL_BARS[roleKey] || []).slice(0, 3);

  /* Every line in the panel decodes out of symbol noise, one beat after the
     line above it, so the whole card resolves as a wave from top to bottom.
     beat() is called in render order, so the wave follows the markup. */
  let line = 0;
  const beat = () => line++ * 60;

  /* The work behind the stack: the project this role puts forward, so the
     claims above it have something to point at. Falls back to the first
     project sharing the role's tag if the slug no longer exists. */
  const showcase =
    (PROJECTS || []).find((p) => p.id === r?.showcase) ||
    (PROJECTS || []).find((p) => p.tag === (roleKey === "full" ? "web" : "ai")) ||
    null;

  return (
    <section id="top" ref={sectionRef} className="glow relative overflow-clip border-b border-line">
      <SectionBg src="/bg/hero.webp" veilClass="bg-gradient-to-r from-paper/75 via-paper/35 to-paper/10" />
      <div className="wrap relative pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <Reveal>
            <div className="flex items-center gap-3 font-mono text-[11.5px] text-ink2">
              <span className="h-px w-7 shrink-0 bg-signal" aria-hidden="true" />
              <Scramble text={`Open to AI & backend roles · ${PROFILE.location}`} />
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
                  <Scramble as="p" text={r.sub} className="font-mono text-[12.5px] text-muted" />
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
                    onClick={() => {
                      setAutoRotate(false); // their choice wins from here on
                      setRoleKey(k);
                    }}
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

          {/* The stack for whichever role is selected, read from the content
              store. The old panel was a hand-written log that said the same
              thing for all three roles, so the toggle above it changed the
              headline and nothing else. */}
          <Reveal delay={0.1} className="lg:-mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleKey}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                /* capped to the viewport so the hero always fits the page;
                   only the skill list scrolls, the rest stays put */
                className="relative flex max-h-[calc(100vh-7rem)] flex-col overflow-hidden rounded-2xl border border-[#1f293d] bg-[#0c111b] text-[#e5ebf5] shadow-[0_28px_64px_-22px_rgba(16,21,28,0.45),0_0_0_1px_rgba(255,255,255,0.06)]"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#2d4ad0]/25 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-[#0f7a5a]/20 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="truncate font-mono text-[11.5px] text-white/60">
                    <span className="text-white/35">~/</span>
                    <Scramble text={`${roleKey}.stack`} delay={beat()} />
                  </span>
                  <Scramble
                    text={`${skillCount} tools`}
                    delay={beat()}
                    className="shrink-0 rounded-full border border-[#6ee7b7]/25 bg-[#6ee7b7]/10 px-2 py-0.5 font-mono text-[10.5px] tracking-[0.08em] text-[#6ee7b7]/90"
                  />
                </div>

                <div className="panel-scroll relative z-10 grid min-h-0 flex-1 content-start gap-4 overflow-y-auto px-5 py-4">
                  {groups.map((g) => (
                    <div key={g.h}>
                      <p className="mb-2 flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/40">
                        <span
                          className={`h-1 w-1 rounded-full ${g.hot ? "bg-[#6ee7b7]" : "bg-white/30"}`}
                          aria-hidden="true"
                        />
                        <Scramble text={g.h} delay={beat()} />
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {(g.items || []).slice(0, 6).map((item) => (
                          <li
                            key={item}
                            className={`rounded-md border px-2 py-1 font-mono text-[11.5px] ${
                              g.hot
                                ? "border-[#8ea6ff]/30 bg-[#8ea6ff]/10 text-[#c7d4ff]"
                                : "border-white/10 bg-white/[0.04] text-white/70"
                            }`}
                          >
                            <Scramble text={item} delay={beat()} />
                          </li>
                        ))}
                        {(g.items || []).length > 6 ? (
                          <li className="px-1 py-1 font-mono text-[11.5px] text-white/35">
                            <Scramble text={`+${g.items.length - 6}`} delay={beat()} />
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  ))}
                </div>

                {bars.length ? (
                  <div className="relative z-10 grid shrink-0 gap-2.5 border-t border-white/10 bg-white/[0.02] px-5 py-3.5">
                    {bars.map((b) => {
                      /* one beat for the whole row, so the label, the number
                         and the bar all move together */
                      const d = beat();
                      return (
                        <div key={b.n} className="grid gap-1.5">
                          <div className="flex items-baseline justify-between gap-3 font-mono text-[11px]">
                            <Scramble className="truncate text-white/65" text={b.n} delay={d} />
                            <Scramble
                              className="shrink-0 tabular-nums text-white/35"
                              text={String(b.v)}
                              delay={d}
                            />
                          </div>
                          <div className="h-1 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-[#8ea6ff] to-[#6ee7b7]"
                              initial={reduce ? false : { width: 0 }}
                              animate={{ width: `${b.v}%` }}
                              transition={{
                                duration: 1.4,
                                delay: d / 1000,
                                ease: [0.2, 0.7, 0.3, 1],
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {showcase ? (
                  <Link
                    href={showcase.caseStudy || `/projects/${showcase.id}`}
                    className="group/proof relative z-10 block shrink-0 border-t border-white/10 bg-white/[0.02] px-5 py-3.5 no-underline transition-colors hover:bg-white/[0.05]"
                  >
                    <Scramble
                      as="p"
                      text="Shipped with this stack"
                      delay={beat()}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/35"
                    />
                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Scramble
                          as="p"
                          text={showcase.name}
                          delay={beat()}
                          className="truncate font-display text-[14.5px] font-bold text-white/90 group-hover/proof:text-[#c7d4ff]"
                        />
                        <Scramble
                          as="p"
                          text={[showcase.role, showcase.live ? "live" : showcase.note]
                            .filter(Boolean)
                            .join(" · ")}
                          delay={beat()}
                          className="mt-0.5 truncate font-mono text-[11px] text-white/45"
                        />
                      </div>
                      <span className="mt-0.5 shrink-0 text-white/35 transition-transform duration-200 group-hover/proof:translate-x-0.5 group-hover/proof:text-[#c7d4ff]">
                        <Ico.arrow />
                      </span>
                    </div>
                  </Link>
                ) : null}

                <Link
                  href="/#skills"
                  className="relative z-10 flex shrink-0 items-center justify-center gap-1.5 border-t border-white/10 px-5 py-2.5 font-mono text-[11.5px] text-white/50 no-underline transition-colors hover:bg-white/[0.03] hover:text-[#c7d4ff]"
                >
                  <Scramble text="See the full stack" delay={beat()} hover /> <Ico.arrow />
                </Link>
              </motion.div>
            </AnimatePresence>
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
