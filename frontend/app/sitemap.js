import { getContent } from "@backend/content/store";
import { absolute } from "@/lib/seo";

/* /sitemap.xml — built from the content store, so a project added in the panel
   appears here the moment it is saved. */
export default async function sitemap() {
  const content = await getContent();
  const { meta, projects } = content;
  const now = new Date();

  const pages = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.9, changeFrequency: "monthly" },
  ];

  const projectPages = (projects || []).map((p) => ({
    path: p.caseStudy || `/projects/${p.id}`,
    priority: p.caseStudy ? 0.8 : 0.7,
    changeFrequency: "yearly",
  }));

  const seen = new Set();
  return [...pages, ...projectPages]
    .filter((p) => !seen.has(p.path) && seen.add(p.path))
    .map((p) => ({
      url: absolute(meta, p.path),
      lastModified: content.updatedAt ? new Date(content.updatedAt) : now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    }));
}
