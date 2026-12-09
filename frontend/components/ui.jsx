"use client";

import { motion, useReducedMotion } from "framer-motion";
import Scramble from "./Scramble";

/* ---------- motion helpers ---------- */
export function Reveal({ children, delay = 0, y = 14, className = "" }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Renders KPI metric values cleanly with tabular numerals (no JS frame-by-frame
   flicker or 0-state SSR flash). */
export function CountUp({ value }) {
  return <span className="tabular-nums">{value}</span>;
}

export function SectionHead({ n, title, note, action, label }) {
  return (
    <div className="mb-10 border-b border-line/90 pb-6">
      {/* editorial index: an outlined numeral, then a rule that runs out to the
          edge of the column. No pill, no fill — the h2 carries the weight. */}
      <div className="flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className="flex h-9 min-w-[38px] items-center justify-center rounded-[7px] border border-accent/30 px-2 font-display text-[17px] font-extrabold leading-none tracking-[-0.02em] text-accent"
        >
          {n}
        </span>
        {label ? (
          <Scramble
            text={label}
            on="view"
            className="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] text-muted"
          />
        ) : null}
        <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" aria-hidden="true" />
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 className="max-w-[22ch] font-display text-[clamp(27px,3.8vw,40px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink">
          {title}
        </h2>
        {note ? (
          <p className="max-w-[46ch] text-[15px] leading-relaxed text-ink2/85 sm:text-right">{note}</p>
        ) : null}
        {action ? <div>{action}</div> : null}
      </div>
    </div>
  );
}


/* Renders a 4K high-definition background image inside a viewport-capped
   sticky layer so tall sections never stretch the image past 1:1 sharpness,
   with a light top-weighted readability veil. */
export function SectionBg({ src, tone = "paper", veilClass }) {
  const defaultVeil =
    tone === "surface"
      ? "bg-gradient-to-b from-surface/45 via-surface/15 to-surface/25"
      : "bg-gradient-to-b from-paper/45 via-paper/15 to-paper/25";
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="sticky top-0 h-full max-h-screen w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="h-full w-full select-none object-cover object-center"
        />
        <div className={`absolute inset-0 ${veilClass ?? defaultVeil}`} />
      </div>
    </div>
  );
}
