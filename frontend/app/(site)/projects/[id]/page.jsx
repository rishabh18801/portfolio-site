import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getContent } from "@backend/content/store";
import { JsonLd, breadcrumbSchema, pageMetadata, projectSchema } from "@/lib/seo";
import { DETAILS } from "@backend/data/projectDetails";
import { Ico } from "@/components/icons";
import { Reveal, SectionBg, SectionHead } from "@/components/ui";
import SHOTS from "@/components/ProjectShots";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const content = await getContent();
  const p = content.projects.find((x) => x.id === id);
  if (!p) return {};
  return pageMetadata(content, {
    path: `/projects/${p.id}`,
    title: p.name,
    description: p.desc.slice(0, 180),
    image: p.images?.[0]?.src,
    type: "article",
  });
}

function Shot({ s }) {
  return (
    <figure className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
      <div className="shot-frame max-h-[520px] overflow-y-auto overscroll-contain rounded-2xl border border-line/90 bg-surface shadow-[0_18px_44px_-22px_rgba(16,21,28,0.22)] ring-1 ring-inset ring-white/80">
        <Image
          src={s.src}
          alt={s.alt}
          width={s.w}
          height={s.h}
          sizes="(max-width: 1024px) 100vw, 680px"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="lg:pt-2">
        <h3 className="font-display text-[19px] font-bold tracking-tight text-ink">{s.title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink2">{s.blurb}</p>
      </figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const content = await getContent();
  const { projects: PROJECTS, profile: PROFILE, resumes: RESUMES } = content;

  const p = PROJECTS.find((x) => x.id === id);
  if (!p) notFound();

  /* a project can point at a longer, hand-built case study */
  if (p.caseStudy) redirect(p.caseStudy);

  const d = DETAILS[id] || {};
  const live = Boolean(p.live && p.live.length);
  const gallery = d.gallery || [];

  const sections = d.sections;
  const shotCount = d.shotCount || gallery.length;
  /* the highlights block takes 01, so gallery sections start after it */
  const headOffset = d.highlights && d.highlights.length > 0 ? 1 : 0;
  const Drawn = SHOTS[p.shot];

  const others = PROJECTS.filter((o) => o.id !== id).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          projectSchema(content, p),
          breadcrumbSchema(content, [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: p.name, path: `/projects/${p.id}` },
          ]),
        ]}
      />
      <section className="glow relative overflow-clip border-b border-line">
        <SectionBg src={`/bg/projects/${p.id}.webp`} veilClass="bg-gradient-to-r from-paper/75 via-paper/35 to-paper/10" />
        <div className="wrap relative py-16 sm:py-20">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 px-3.5 py-1.5 font-mono text-[12px] text-ink2 no-underline shadow-sm backdrop-blur-md transition-colors hover:border-accent/40 hover:text-accent"
          >
            ← All projects
          </Link>

          <p className="eyebrow mt-6 text-accent">{p.role}</p>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink">
            {p.name}
          </h1>
          {d.tagline && (
            <p className="mt-2.5 font-display text-[clamp(18px,2.4vw,23px)] font-bold text-ink2">{d.tagline}</p>
          )}
          <p className="mt-5 max-w-[66ch] text-[16px] leading-[1.68] text-ink2">{d.overview || p.desc}</p>

          {d.facts && (
            <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {d.facts.map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-2xl border border-line/90 bg-paper/85 px-5 py-4 shadow-card ring-1 ring-inset ring-white/75 backdrop-blur-md"
                >
                  <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-accent">{k}</dt>
                  <dd className="mt-1.5 text-[14px] font-medium leading-snug text-ink2">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex flex-wrap gap-1.5">
            {(p.stack || []).map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {live ? (
              <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">
                Visit the site <Ico.ext />
              </a>
            ) : (
              <span className="btn pointer-events-none border-dashed text-muted">
                {p.note || "Internal product"}
              </span>
            )}
            <a className="btn" href={RESUMES[0]?.file || "#"} download>
              Download CV <Ico.download />
            </a>
            <Link className="btn" href="/#contact">
              Ask about this build <Ico.arrow />
            </Link>
          </div>

          {shotCount > 0 && (
            <p className="mt-6 font-mono text-[11.5px] text-muted">
              {shotCount} screens from the running product
              {live ? "" : " · internal product, not publicly reachable"}
            </p>
          )}
        </div>
      </section>

      {d.highlights && d.highlights.length > 0 && (
        <section className="border-b border-line bg-surface">
          <div className="wrap py-14 sm:py-16">
            <SectionHead n="01" title="What it does, and why that way" />
            <div className="grid gap-5 md:grid-cols-2">
              {d.highlights.map((h, i) => (
                <Reveal key={h.h} delay={Math.min(i, 3) * 0.05}>
                  <article className="card card-hover h-full">
                    <span className="font-mono text-[11px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-display text-[19px] font-bold tracking-tight text-ink">{h.h}</h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink2">{h.p}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {sections ? (
        sections.map((sec, i) => (
          <section
            key={sec.id}
            id={sec.id}
            className={`scroll-mt-16 border-b border-line ${i % 2 === 0 ? "" : "bg-surface"}`}
          >
            <div className="wrap py-14 sm:py-16">
              <SectionHead n={String(i + 1 + headOffset).padStart(2, "0")} title={sec.title} note={sec.intro} />
              <div className="grid gap-12">
                {sec.shots.map((sh, n) => (
                  <Reveal key={sh.src} delay={Math.min(n, 3) * 0.05}>
                    <Shot s={sh} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))
      ) : (
      <section className="border-b border-line">
        <div className="wrap py-14 sm:py-16">
          <div className="mb-10 flex flex-wrap items-end gap-x-5 gap-y-3 border-b border-line pb-5">
            <span className="eyebrow text-accent">{d.highlights ? "02" : "01"}</span>
            <h2 className="font-display text-[clamp(23px,3.4vw,32px)] font-bold">
              {gallery.length > 0 ? "The interface" : "The interface, drawn"}
            </h2>
            <p className="max-w-[46ch] text-[14.5px] text-muted sm:ml-auto">
              {gallery.length > 0
                ? `${gallery.length} screen${gallery.length > 1 ? "s" : ""} from the running product.`
                : "No public deployment and no screenshots to share, so this is a drawing of the real interface — not a stock image standing in for one."}
            </p>
          </div>

          {gallery.length > 0 ? (
            <div className="grid gap-12">
              {gallery.map((s, n) => (
                <Reveal key={s.src} delay={Math.min(n, 3) * 0.05}>
                  <Shot s={s} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mx-auto max-w-[760px] overflow-hidden rounded-xl border border-line">
                {Drawn ? <Drawn /> : null}
              </div>
            </Reveal>
          )}
        </div>
      </section>
      )}

      <section className="border-b border-line bg-surface">
        <div className="wrap py-14">
          <h2 className="font-display text-[clamp(21px,3vw,28px)] font-bold">More work</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.id}
                href={o.caseStudy || `/projects/${o.id}`}
                className="card card-hover group h-full no-underline"
              >
                <p className="font-mono text-[11px] text-muted">{o.role}</p>
                <h3 className="mt-1.5 font-display text-[16.5px] font-bold transition-colors group-hover:text-accent">
                  {o.name}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
                  View project <Ico.arrow />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link className="btn" href="/projects">← Back to all projects</Link>
            <a className="btn" href={`mailto:${PROFILE.email}`}>
              <Ico.mail /> Email me about this build
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
