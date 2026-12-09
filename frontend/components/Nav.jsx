"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useContent } from "@/lib/content-context";
import { Ico } from "./icons";

const ITEMS = [
  { href: "/#about", l: "About" },
  { href: "/#skills", l: "Skills" },
  { href: "/#experience", l: "Experience" },
  { href: "/projects", l: "Projects" },
  { href: "/#contact", l: "Contact" },
];

export default function Nav() {
  const { resumes: RESUMES, profile: PROFILE } = useContent();

  const [open, setOpen] = useState(false);
  const [cv, setCv] = useState(false);

  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest?.("[data-cv]")) setCv(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/75 shadow-[0_1px_0_rgba(255,255,255,0.6),0_10px_30px_-22px_rgba(16,21,28,0.18)] backdrop-blur-xl">
      <div className="wrap flex h-[54px] items-center gap-4">
        <Link href="/" className="group flex items-center gap-2.5 font-mono text-[14px] font-bold no-underline">
          {PROFILE.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={PROFILE.logo}
              alt={`${PROFILE.name} logo`}
              width={32}
              height={32}
              className="h-7 w-7 flex-none rounded-lg object-contain transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <span className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-gradient-to-br from-[#3554e0] to-accent text-[11.5px] font-bold text-white shadow-[0_4px_12px_-3px_rgba(45,74,208,0.5)] transition-transform duration-200 group-hover:scale-105">
              RJ
            </span>
          )}
          <span className="tracking-tight text-ink">
            rishabh<span className="text-accent">_jaiswal</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 rounded-full border border-line/70 bg-surface/70 px-1.5 py-[3px] md:flex">
          {ITEMS.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="rounded-full px-3.5 py-1 font-ui text-[13.5px] font-medium text-ink2 no-underline transition-all hover:bg-paper hover:text-ink hover:shadow-[0_1px_3px_rgba(16,21,28,0.06)]"
            >
              {i.l}
            </Link>
          ))}
        </nav>

        <div className="relative ml-auto md:ml-2" data-cv>
          <button
            onClick={() => setCv((v) => !v)}
            aria-expanded={cv}
            aria-haspopup="true"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-paper/95 px-3.5 py-1.5 font-mono text-[12.5px] font-medium text-ink shadow-[0_1px_2px_rgba(16,21,28,0.04)] transition-all hover:border-accent/40 hover:bg-surface hover:text-accent"
          >
            Download CV <Ico.download />
          </button>
          {cv && (
            <div className="absolute right-0 top-[calc(100%+10px)] w-[248px] overflow-hidden rounded-2xl border border-line/90 bg-paper/95 p-1.5 shadow-[0_24px_48px_-12px_rgba(16,21,28,.18)] backdrop-blur-xl">
              <p className="px-3 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                Choose resume track
              </p>
              {RESUMES.map((r) => (
                <a
                  key={r.key}
                  href={r.file}
                  download
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 font-ui text-[13.5px] font-medium text-ink2 no-underline transition-colors hover:bg-accentSoft/70 hover:text-accent"
                  onClick={() => setCv(false)}
                >
                  <span>{r.label}</span>
                  <span className="rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
                    PDF
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        <button
          className="rounded-xl border border-line bg-paper p-2 text-ink transition-colors hover:bg-surface md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper/95 backdrop-blur-xl md:hidden">
          <div className="wrap flex flex-col py-2">
            {ITEMS.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                onClick={() => setOpen(false)}
                className="border-b border-lineSoft py-3.5 font-ui text-[15px] font-medium text-ink2 no-underline transition-colors last:border-0 hover:text-accent"
              >
                {i.l}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
