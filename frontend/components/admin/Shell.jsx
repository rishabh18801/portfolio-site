"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "./api";

/* The frame around every panel screen: the section rail on the left, who is
   signed in on top, and the link back to the live site. */
export default function Shell({ sections, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [session, setSession] = useState(null);

  useEffect(() => {
    api.session().then(setSession).catch(() => setSession(null));
  }, []);

  async function signOut() {
    await api.logout().catch(() => {});
    router.replace("/admin/login");
    router.refresh();
  }

  const entries = Object.entries(sections);

  return (
    <div className="min-h-screen bg-surface font-ui text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
          <Link href="/admin" className="font-display text-[17px] font-extrabold tracking-tight text-ink no-underline">
            Portfolio admin
          </Link>
          <span className="rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
            content
          </span>
          <div className="ml-auto flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="rounded-lg border border-line px-2.5 py-1.5 text-[12.5px] font-semibold text-ink2 no-underline hover:border-accent/50 hover:text-accent"
            >
              View site ↗
            </Link>
            {session?.user ? (
              <span className="font-mono text-[12px] text-muted">{session.user}</span>
            ) : null}
            <button
              type="button"
              onClick={signOut}
              className="rounded-lg border border-line px-2.5 py-1.5 text-[12.5px] font-semibold text-ink2 hover:border-red-300 hover:text-red-600"
            >
              Sign out
            </button>
          </div>
        </div>
        {session?.store && session.store.writable === false ? (
          <p className="border-t border-amber/20 bg-amber/10 px-5 py-1.5 text-center font-ui text-[12.5px] text-amber">
            This deployment serves content read-only — you can look around, but saving is disabled here.
            Edit on the instance with the content disk mounted.
          </p>
        ) : null}
        {session?.usingDefaultPassword ? (
          <p className="border-t border-amber/20 bg-amber/10 px-5 py-1.5 text-center font-ui text-[12.5px] text-amber">
            You are using the fallback password. Set ADMIN_USERNAME and ADMIN_PASSWORD in .env.local.
          </p>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-[1240px] gap-6 px-5 py-6">
        <nav className="hidden w-[228px] shrink-0 lg:block">
          <div className="sticky top-[84px] grid gap-1">
            <Link
              href="/admin"
              className={`rounded-lg px-3 py-2 text-[13.5px] font-semibold no-underline ${
                pathname === "/admin" ? "bg-accent text-white" : "text-ink2 hover:bg-white"
              }`}
            >
              Overview
            </Link>
            <p className="mt-3 px-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">Sections</p>
            {entries.map(([key, section]) => {
              const active = pathname === `/admin/${key}`;
              return (
                <Link
                  key={key}
                  href={`/admin/${key}`}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13.5px] no-underline ${
                    active ? "bg-accent text-white" : "text-ink2 hover:bg-white"
                  }`}
                >
                  <span className="font-semibold">{section.label}</span>
                  <span className={`font-mono text-[10.5px] ${active ? "text-white/70" : "text-muted"}`}>
                    {section.kind}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
