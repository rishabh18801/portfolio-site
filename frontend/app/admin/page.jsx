import Link from "next/link";
import Shell from "@/components/admin/Shell";
import { SECTIONS } from "@backend/content/schema";
import { getContent, storeStatus } from "@backend/content/store";

export const dynamic = "force-dynamic";

function count(section, value) {
  if (section.kind === "list") return `${(value || []).length} items`;
  if (section.kind === "map") return `${Object.keys(value || {}).length} keys`;
  if (section.kind === "object") return `${(section.fields || []).length} fields`;
  return "single value";
}

export default async function AdminHome() {
  const content = await getContent();
  const store = await storeStatus();
  const edited = new Set(store.edited);

  return (
    <Shell sections={SECTIONS}>
      <div className="grid gap-5">
        <div>
          <h1 className="font-display text-[28px] font-extrabold tracking-tight text-ink">Overview</h1>
          <p className="mt-1.5 max-w-[70ch] font-ui text-[14px] text-muted">
            Every section of the site is editable here. Changes are written to{" "}
            <code className="rounded bg-surface2 px-1.5 py-0.5 font-mono text-[12.5px]">content/portfolio.json</code>{" "}
            and show on the site on the next page load. Anything you have not edited keeps the content the site shipped
            with, and “Restore defaults” puts a section back.
          </p>
        </div>

        <dl className="grid gap-3 sm:grid-cols-3">
          {[
            ["Sections", Object.keys(SECTIONS).length],
            ["Edited", store.edited.length],
            ["Last saved", store.updatedAt ? new Date(store.updatedAt).toLocaleString() : "never"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line bg-white px-4 py-3">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">{k}</dt>
              <dd className="mt-1 font-display text-[19px] font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-3 sm:grid-cols-2">
          {Object.entries(SECTIONS).map(([key, section]) => (
            <Link
              key={key}
              href={`/admin/${key}`}
              className="group rounded-xl border border-line bg-white p-4 no-underline transition-colors hover:border-accent/50"
            >
              <div className="flex items-center gap-2">
                <h2 className="font-display text-[16.5px] font-bold text-ink group-hover:text-accent">
                  {section.label}
                </h2>
                {edited.has(key) ? (
                  <span className="rounded-full border border-signal/30 bg-signalSoft px-2 py-0.5 font-mono text-[10px] font-semibold text-signal">
                    edited
                  </span>
                ) : null}
                <span className="ml-auto font-mono text-[11px] text-muted">{count(section, content[key])}</span>
              </div>
              <p className="mt-1.5 font-ui text-[13px] text-muted">{section.blurb}</p>
            </Link>
          ))}
        </div>

        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-display text-[16.5px] font-bold text-ink">The API behind this panel</h2>
          <p className="mt-1.5 font-ui text-[13.5px] text-muted">
            Everything the panel does is a plain REST call, so the same edits can be scripted.
          </p>
          <ul className="mt-3 grid gap-1.5 font-mono text-[12px] text-ink2">
            <li><b className="text-accent">GET</b> /api/content — the published content, public</li>
            <li><b className="text-accent">GET · PUT · DELETE</b> /api/admin/content — read, replace, reset everything</li>
            <li><b className="text-accent">GET · PUT · PATCH · POST · DELETE</b> /api/admin/sections/[section]</li>
            <li><b className="text-accent">GET · PUT · PATCH · DELETE</b> /api/admin/sections/[section]/[id]</li>
            <li><b className="text-accent">POST · DELETE</b> /api/admin/upload — images and PDFs</li>
          </ul>
        </div>
      </div>
    </Shell>
  );
}
