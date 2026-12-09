"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useContent } from "@/lib/content-context";
import SHOTS from "./ProjectShots";
import { Ico } from "./icons";

/* Real screenshots when the project has them (data/site.js → images[]),
   otherwise the drawn SVG preview of that project's interface. */
function Gallery({ images, name }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const go = (d) => setI((v) => (v + d + images.length) % images.length);

  return (
    <div className="group/g relative aspect-[16/10] overflow-hidden bg-surface2">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={i}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="absolute inset-0"
        >
          <Image
            src={images[i].src}
            alt={images[i].alt || `${name} screenshot`}
            fill
            sizes="(max-width: 860px) 100vw, 560px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            priority={false}
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5" />

      {images.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label={`Previous screenshot of ${name}`}
            className="absolute left-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper/90 text-ink opacity-0 shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-paper focus-visible:opacity-100 group-hover/g:opacity-100"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            onClick={() => go(1)}
            aria-label={`Next screenshot of ${name}`}
            className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper/90 text-ink opacity-0 shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-paper focus-visible:opacity-100 group-hover/g:opacity-100"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line/80 bg-paper/85 px-2.5 py-1.5 shadow-sm backdrop-blur-md">
            {images.map((im, n) => (
              <button
                key={im.src}
                onClick={() => setI(n)}
                aria-label={`Screenshot ${n + 1} of ${images.length}`}
                aria-current={n === i}
                className={`h-1.5 rounded-full transition-all ${
                  n === i ? "w-5 bg-accent" : "w-1.5 bg-ink/25 hover:bg-ink/45"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectCard({ p, delay = 0, index }) {
  const { profile: PROFILE } = useContent();

  const Shot = SHOTS[p.shot];
  const live = Boolean(p.live && p.live.length);
  const real = Array.isArray(p.images) && p.images.length > 0;
  const reduce = useReducedMotion();
  const href = p.caseStudy || `/projects/${p.id}`;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line/90 bg-paper/85 shadow-card ring-1 ring-inset ring-white/75 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-accent/25 hover:shadow-card-hover"
    >
      <div className="relative border-b border-line/90 bg-surface">
        {real ? <Gallery images={p.images} name={p.name} /> : Shot ? <Shot /> : null}
        {!real && <Link href={href} aria-label={`Open ${p.name}`} className="absolute inset-0 z-[5]" />}

        {real ? (
          <>
            {typeof index === "number" && (
              <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-line/80 bg-paper/90 px-2.5 py-1 font-mono text-[10.5px] font-medium tabular-nums text-ink2 shadow-sm backdrop-blur-md">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span
              className={`pointer-events-none absolute right-3 top-3 rounded-[3px] border px-2 py-[3px] font-mono text-[10.5px] font-medium tracking-[0.06em] ${
                live ? "border-signal/40 bg-paper/95 text-signal" : "border-line/80 bg-paper/95 text-muted"
              }`}
            >
              {live ? "live" : "internal"}
            </span>
          </>
        ) : (
          <div className="pointer-events-none absolute right-3 top-[7px] flex items-center gap-1.5">
            {typeof index === "number" && (
              <span className="rounded-full border border-line bg-paper/95 px-1.5 py-[1px] font-mono text-[9.5px] tabular-nums text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span
              className={`rounded-[3px] border px-1.5 py-[1px] font-mono text-[9.5px] tracking-[0.06em] ${
                live ? "border-signal/40 bg-paper text-signal" : "border-line bg-paper text-muted"
              }`}
            >
              {live ? "live" : "internal"}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent/85">{p.role}</p>
          <h3 className="mt-1.5 font-display text-[20px] font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
            <Link href={href} className="text-inherit no-underline">
              {p.name}
            </Link>
          </h3>
        </div>

        <p className="text-[14.4px] leading-relaxed text-ink2">{p.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span
              key={s}
              className="rounded-md border border-lineSoft bg-surface/90 px-2.5 py-1 font-mono text-[11px] font-medium text-ink2 transition-colors group-hover:border-line"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-lineSoft pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent no-underline transition-transform hover:underline group-hover:translate-x-0.5"
          >
            {p.caseStudy ? "Read case study" : "View project"} <Ico.arrow />
          </Link>
          {live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink2 no-underline transition-colors hover:text-accent"
            >
              Live site <Ico.ext />
            </a>
          )}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-muted no-underline transition-colors hover:text-ink"
          >
            <Ico.github /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
