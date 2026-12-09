"use client";

import { useContent } from "@/lib/content-context";


/* A quiet band of the stack, scrolling slowly. Pauses on hover and stops
   entirely for anyone who asked for reduced motion (see globals.css). */
export default function Marquee() {
  const { marquee: ITEMS } = useContent();

  return (
    <div className="relative overflow-hidden border-y border-line/90 bg-surface/90 py-3.5 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-surface via-surface/85 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-surface via-surface/85 to-transparent" />
      <div className="marquee flex w-max gap-4">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center gap-4" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line/90 bg-paper/90 px-3.5 py-1.5 font-mono text-[12.5px] font-medium text-ink2 shadow-[0_1px_2px_rgba(16,21,28,0.04)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.logo}
                  alt=""
                  width={18}
                  height={18}
                  loading="lazy"
                  className="h-[18px] w-[18px] flex-none object-contain"
                />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
