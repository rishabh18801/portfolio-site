import Image from "next/image";
import Link from "next/link";
import { CRM_META, CRM_SECTIONS, CRM_SHOT_COUNT } from "@backend/data/crmCase";
import { getContent } from "@backend/content/store";
import { JsonLd, breadcrumbSchema, pageMetadata, projectSchema } from "@/lib/seo";
import { Ico } from "@/components/icons";
import { Reveal, SectionBg, SectionHead } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const content = await getContent();
  return pageMetadata(content, {
    path: "/projects/ai-crm",
    title: `${CRM_META.name} — case study`,
    description: CRM_META.summary.slice(0, 180),
    image: CRM_SECTIONS?.[0]?.shots?.[0]?.src,
    type: "article",
  });
}

function Shot({ s }) {
  return (
    <figure className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
      <div
        className={`shot-frame max-h-[520px] overflow-y-auto overscroll-contain rounded-2xl border border-line/90 bg-surface shadow-[0_18px_44px_-22px_rgba(16,21,28,0.22)] ring-1 ring-inset ring-white/80 ${
          s.narrow ? "lg:max-w-[360px]" : ""
        }`}
      >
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

export default async function CrmCaseStudy() {
  const content = await getContent();
  const { profile: PROFILE, resumes: RESUMES } = content;
  const project = content.projects.find((p) => p.caseStudy === "/projects/ai-crm");

  return (
    <>
      <JsonLd
        data={[
          project
            ? projectSchema(content, project)
            : {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: CRM_META.name,
                description: CRM_META.summary,
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web",
              },
          breadcrumbSchema(content, [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: CRM_META.name, path: "/projects/ai-crm" },
          ]),
        ]}
      />
      <section className="glow relative overflow-clip border-b border-line">
        <SectionBg src="/bg/projects/ai-crm.webp" veilClass="bg-gradient-to-r from-paper/75 via-paper/35 to-paper/10" />
        <div className="wrap relative py-16 sm:py-20">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 px-3.5 py-1.5 font-mono text-[12px] text-ink2 no-underline shadow-sm backdrop-blur-md transition-colors hover:border-accent/40 hover:text-accent"
          >
            ← All projects
          </Link>

          <p className="eyebrow mt-6 text-accent">Case study · AGF Group</p>
          <h1 className="mt-3 font-display text-[clamp(34px,5.2vw,54px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink">
            {CRM_META.name}
          </h1>
          <p className="mt-2.5 font-display text-[clamp(18px,2.4vw,23px)] font-bold text-ink2">{CRM_META.tagline}</p>
          <p className="mt-5 max-w-[66ch] text-[16px] leading-[1.68] text-ink2">{CRM_META.summary}</p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CRM_META.facts.map(([k, v]) => (
              <div
                key={k}
                className="rounded-2xl border border-line/90 bg-paper/85 px-5 py-4 shadow-card ring-1 ring-inset ring-white/75 backdrop-blur-md"
              >
                <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-accent">{k}</dt>
                <dd className="mt-1.5 text-[14px] font-medium leading-snug text-ink2">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {CRM_META.stack.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={RESUMES[0]?.file || "#"} download>
              Download CV <Ico.download />
            </a>
            <Link className="btn" href="/#contact">
              Ask for a walkthrough <Ico.arrow />
            </Link>
          </div>

          <p className="mt-6 font-mono text-[11.5px] text-muted">
            {CRM_SHOT_COUNT} screens from the running product · internal tool, not publicly reachable
          </p>
        </div>
      </section>

      {CRM_SECTIONS.map((sec, i) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`scroll-mt-16 border-b border-line ${i % 2 === 1 ? "bg-surface" : ""}`}
        >
          <div className="wrap py-14 sm:py-16">
            <SectionHead n={sec.n} title={sec.title} note={sec.intro} />

            <div className="grid gap-12">
              {sec.shots.map((s, n) => (
                <Reveal key={s.src} delay={Math.min(n, 3) * 0.05}>
                  <Shot s={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-b border-line">
        <div className="wrap py-14">
          <h2 className="font-display text-[clamp(21px,3vw,28px)] font-bold">What I would tell you in an interview</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {[
              [
                "The failover is the part I am proudest of",
                "A primary agent exhausting its token quota used to end the conversation. The backup agent holds its own reserved allocation, picks up the stored context and answers in the same thread, so the person asking never files a ticket about it.",
              ],
              [
                "Most questions never reach the model",
                "“How many leads came in today” is a SQL query, not a reasoning task. Routing those to PostgreSQL and sending only analytical questions to Claude cut token usage by about 40% with no change in answer quality.",
              ],
              [
                "Destructive actions ask first",
                "Bulk transfer, bulk stage change and deletion all confirm before they run, delete is soft, and exports keep a row cap and phone masking. At 120 users, the expensive mistakes are the quiet ones.",
              ],
            ].map(([h, p]) => (
              <Reveal key={h}>
                <article className="card card-hover h-full">
                  <h3 className="font-display text-[17px] font-bold">{h}</h3>
                  <p className="mt-2.5 text-[14.5px] text-ink2">{p}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link className="btn" href="/projects">
              ← Back to all projects
            </Link>
            <a className="btn" href={`mailto:${PROFILE.email}`}>
              <Ico.mail /> Email me about this build
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
