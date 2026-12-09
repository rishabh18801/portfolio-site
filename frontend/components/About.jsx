"use client";

import { useContent } from "@/lib/content-context";
import { Reveal, SectionBg, SectionHead } from "./ui";

function Facts({ rows }) {
  return (
    <dl className="mt-6 grid gap-2.5 border-t border-lineSoft pt-5">
      {(rows || []).map(([k, v]) => (
        <div
          key={k}
          className="flex flex-wrap items-baseline gap-x-4 border-b border-lineSoft/70 pb-2.5 text-[14px] last:border-0 last:pb-0"
        >
          <dt className="min-w-[92px] font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-muted">
            {k}
          </dt>
          <dd className="flex-1 font-medium text-ink2">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function About() {
  const { about } = useContent();
  const cards = about?.cards || [];

  return (
    <section id="about" className="relative scroll-mt-16 overflow-clip border-b border-line">
      <SectionBg src="/bg/about.webp" />
      <div className="wrap relative py-20">
        <SectionHead n="01" title="About me" note={about?.note} />
        <div className="grid gap-6 lg:grid-cols-2">
          {cards.map((card, i) => {
            const tone = card.tone === "signal" ? "signal" : "accent";
            return (
              <Reveal key={card.id || i} delay={i * 0.08}>
                <article className="card card-hover h-full">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
                        tone === "signal" ? "text-signal" : "text-accent"
                      }`}
                    >
                      {card.kicker}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${tone === "signal" ? "bg-signal/60" : "bg-accent/60"}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-[21px] font-bold tracking-tight text-ink">{card.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink2">{card.body}</p>
                  <Facts rows={card.facts} />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
