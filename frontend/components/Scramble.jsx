"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* The decode alphabet. Only symbols, so a label that has not resolved yet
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
 * on="mount"  run once when it appears (and again whenever `text` changes)
 * on="hover"  run on pointer enter / focus
 * on="view"   run the first time it scrolls into view
 */
export default function Scramble({
  text = "",
  as: Tag = "span",
  on = "mount",
  stagger = 34,
  className = "",
  ...rest
}) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const [run, setRun] = useState(0);
  const armed = useRef(on === "mount");
  const host = useRef(null);

  /* "view" arms itself the first time the label crosses into the viewport. */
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
    if (reduce || !armed.current) {
      setOut(text);
      return;
    }

    const chars = [...text];
    if (!chars.length) return;

    /* The per-character offset shrinks on long strings so a whole sentence
       still resolves in about a second instead of crawling left to right. */
    const step = Math.min(stagger, 620 / chars.length);
    const end = chars.map((_, i) => i * step + 110 + Math.random() * 240);
    const last = Math.max(...end);

    let raf = 0;
    let t0 = 0;
    let painted = -1;

    const tick = (t) => {
      if (!t0) t0 = t;
      const e = t - t0;
      let done = true;

      /* repaint at ~22fps: fast enough to read as flicker, slow enough that
         React is not re-rendering the label on every frame */
      if (e - painted >= 45) {
        painted = e;
        setOut(
          chars
            .map((c, i) => {
              if (c === " ") return " ";
              if (e >= end[i]) return c;
              done = false;
              return pick();
            })
            .join("")
        );
      } else {
        done = e >= last;
      }

      if (!done) raf = requestAnimationFrame(tick);
      else setOut(text);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, run, stagger, reduce]);

  const hoverProps =
    on === "hover" && !reduce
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
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
