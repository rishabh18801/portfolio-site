import Link from "next/link";
import ProjectGrid from "@/components/ProjectGrid";
import GithubStrip from "@/components/GithubStrip";
import { getContent } from "@backend/content/store";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { Ico } from "@/components/icons";
import { SectionBg } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const content = await getContent();
  const { projects, profile } = content;
  /* A summary, not a list of names: Google shows about 155 characters and
     tends to replace list-like descriptions with text from the page. */
  return pageMetadata(content, {
    path: "/projects",
    title: "Projects",
    description: `${projects.length} projects by ${profile.name}: Claude-powered AI agents, an MCP server, FastAPI and Go backends, and Next.js products, each with its stack and live links.`,
  });
}

export default async function ProjectsPage() {
  const content = await getContent();
  const { projects: PROJECTS, resumes: RESUMES, github, githubPinned, profile } = content;
  const counts = {
    ai: PROJECTS.filter((p) => p.tag === "ai").length,
    web: PROJECTS.filter((p) => p.tag === "web").length,
    lab: PROJECTS.filter((p) => p.tag === "lab").length,
  };

  return (
    <>
      <section className="glow relative overflow-clip border-b border-line">
        <SectionBg src="/bg/projects.webp" veilClass="bg-gradient-to-r from-paper/75 via-paper/35 to-paper/10" />
        <div className="wrap relative py-16 sm:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 px-3.5 py-1.5 font-mono text-[12px] text-ink2 no-underline shadow-sm backdrop-blur-md transition-colors hover:border-accent/40 hover:text-accent"
          >
            ← Back to home
          </Link>
          <h1 className="mt-6 font-display text-[clamp(36px,5.6vw,58px)] font-extrabold leading-[1.03] tracking-[-0.03em] text-ink">
            Projects
          </h1>
          <p className="mt-4 max-w-[64ch] text-[16.5px] leading-[1.68] text-ink2">
            {PROJECTS.length} builds in all: {counts.ai} AI and agent services running inside the AGF Group CRM,{" "}
            {counts.web} client products and platforms, and {counts.lab} lab projects. Each card shows the interface it
            ships, the stack behind it and where it runs. The AGF CRM has a full case study.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={RESUMES[0]?.file || "#"} download>
              Download CV <Ico.download />
            </a>
            <Link className="btn" href="/#contact">
              Discuss a project <Ico.arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-clip border-b border-line">
        <SectionBg src="/bg/about.webp" veilClass="bg-gradient-to-b from-paper/55 via-paper/25 to-paper/35" />
        <div className="wrap relative py-16">
          <ProjectGrid />
        </div>
      </section>

      <GithubStrip user={github} profile={profile} pinned={githubPinned} />

      <JsonLd
        data={[
          breadcrumbSchema(content, [
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Projects",
            description: `Every project by ${profile.name}.`,
            hasPart: PROJECTS.map((p) => ({
              "@type": "SoftwareApplication",
              name: p.name,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description: p.desc,
            })),
          },
        ]}
      />
    </>
  );
}
