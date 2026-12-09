import { notFound } from "next/navigation";
import Shell from "@/components/admin/Shell";
import SectionEditor from "@/components/admin/SectionEditor";
import { SECTIONS, getSection } from "@backend/content/schema";
import { getContent } from "@backend/content/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { section } = await params;
  const schema = getSection(section);
  return { title: schema ? `${schema.label} — portfolio admin` : "Portfolio admin" };
}

export default async function SectionPage({ params }) {
  const { section } = await params;
  const schema = getSection(section);
  if (!schema) notFound();

  const content = await getContent();

  /* a couple of fields offer choices drawn from another section */
  const options = {
    filters: (content.filters || []).map((f) => ({ value: f.k, label: f.l })),
  };

  return (
    <Shell sections={SECTIONS}>
      <SectionEditor sectionKey={section} schema={schema} initial={content[section]} options={options} />
    </Shell>
  );
}
