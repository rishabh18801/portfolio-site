"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-context";
import { Ico } from "./icons";

export default function Footer() {
  const { profile: PROFILE, resumes: RESUMES } = useContent();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-5 py-10 text-[13.5px] text-muted">
        <div className="flex items-center gap-2.5">
          {PROFILE.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={PROFILE.logo}
              alt={`${PROFILE.name} logo`}
              width={28}
              height={28}
              className="h-7 w-7 flex-none rounded-md object-contain"
            />
          ) : (
            <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-[#3554e0] to-accent font-mono text-[10.5px] font-bold text-white">
              RJ
            </span>
          )}
          <span className="font-mono text-[12.5px] text-ink2">
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/" className="no-underline transition-colors hover:text-ink">
            Home
          </Link>
          <Link href="/projects" className="no-underline transition-colors hover:text-ink">
            Projects
          </Link>
          <Link href="/#experience" className="no-underline transition-colors hover:text-ink">
            Experience
          </Link>
          <Link href="/#contact" className="no-underline transition-colors hover:text-ink">
            Contact
          </Link>
          <a href={RESUMES[0]?.file || "#"} download className="no-underline transition-colors hover:text-ink">
            Resume (PDF)
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-paper text-ink2 transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Ico.github />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-paper text-ink2 transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Ico.linkedin />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-paper text-ink2 transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Ico.mail />
          </a>
        </div>
      </div>
    </footer>
  );
}
