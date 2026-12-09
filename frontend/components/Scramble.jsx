"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* The decode alphabet. Only symbols, so a line that has not resolved yet
   reads as noise rather than as a different word. */
const GLYPHS = "()*&%$#[]{}></?:".split("");

const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

/**
 * Text that resolves out of symbol noise, left to right.
 *
 * Every character holds a glyph until its own moment, so the element keeps
 * its final width for the whole run and nothing beside it shifts. The real
 * string stays in aria-label; the animating glyphs are hidden from readers.
 *
 * While running it writes straight to the DOM node rather than through
 * React state: a panel cascades ~30 of these at once, and 30 concurrent
 * setState loops at 20fps is enough re-rendering to drop frames.
 *
 * delay  ms to hold as noise before this line starts resolving — the knob
 *        that turns a group of these into a top-to-bottom wave
 * on     "mount" runs when it appears (and again whenever `text` changes),
 *        "hover" on pointer enter / focus, "view" when scrolled into view
 */
export default function Scramble({
  text = "",
  as: Tag = "span",
  on = "mount",
  hover = false,
  delay = 0,
  stagger = 42,
  className = "",
  ...rest
}) {
  const reduce = useReducedMotion();
  const [out] = useState(text); // server and first paint show the real text
  const [run, setRun] = useState(0);
  const armed = useRef(on === "mount");
  const host = useRef(null);
  const inner = useRef(null);

  /* "view" arms itself the first time the line crosses into the viewport. */
  useEffect(() => {
    if (on !== "view" || reduce || !host.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        armed.current = true;
        setRun((n) => n + 1);
        io.disconnect();
      },
      { rootMargin: "-10% 0px" }
    );
    io.observe(host.current);
    return () => io.disconnect();
  }, [on, reduce]);

  useEffect(() => {
    const node = inner.current;
    if (!node) return;
    if (reduce || !armed.current) {
      node.textContent = text;
      return;
    }

    const chars = [...text];
    if (!chars.length) return;

    /* the per-character offset shrinks on long strings so a whole sentence
       still resolves in about a second instead of crawling left to right */
    const step = Math.min(stagger, 900 / chars.length);
    const end = chars.map((_, i) => delay + i * step + 180 + Math.random() * 320);
    const last = Math.max(...end);

    /* hold the line as noise from the very first frame, so a delayed line is
       already scrambling while the lines above it resolve */
    node.textContent = chars.map((c) => (c === " " ? " " : pick())).join("");

    let raf = 0;
    let t0 = 0;
    let painted = -Infinity;

    const tick = (t) => {
      if (!t0) t0 = t;
      const e = t - t0;

      /* repaint at ~18fps: fast enough to read as flicker, slow enough that
         a whole cascading panel is not rewriting text every frame */
      if (e - painted >= 55) {
        painted = e;
        node.textContent = chars
          .map((c, i) => (c === " " ? " " : e >= end[i] ? c : pick()))
          .join("");
      }

      if (e < last) raf = requestAnimationFrame(tick);
      else node.textContent = text;
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, run, delay, stagger, reduce]);

  /* `hover` re-decodes on pointer enter on top of whatever `on` does, so a
     line can both join a cascade and replay when you point at it. */
  const hoverProps =
    (on === "hover" || hover) && !reduce
      ? {
          onMouseEnter: () => {
            armed.current = true;
            setRun((n) => n + 1);
          },
          onFocus: () => {
            armed.current = true;
            setRun((n) => n + 1);
          },
        }
      : null;

  return (
    <Tag ref={host} className={className} aria-label={text} {...hoverProps} {...rest}>
      <span ref={inner} aria-hidden="true">
        {out}
      </span>
    </Tag>
  );
}
