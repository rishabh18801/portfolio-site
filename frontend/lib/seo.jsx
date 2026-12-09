/* SEO helpers. Everything here reads the content store, so the title, the
   description, the canonical host and the social card are all editable in the
   admin panel without touching code. */

export function siteUrl(meta) {
  const raw = (meta?.siteUrl || "").trim().replace(/\/+$/, "");
  return raw || "http://localhost:3000";
}

export function absolute(meta, path = "/") {
  return `${siteUrl(meta)}${path.startsWith("/") ? path : `/${path}`}`;
}

export function shareImage(meta, { title, subtitle } = {}) {
  if (meta?.ogImage) return absolute(meta, meta.ogImage);
  const params = new URLSearchParams();
  if (title) params.set("title", title);
  if (subtitle) params.set("subtitle", subtitle);
  const query = params.toString();
  return absolute(meta, `/og${query ? `?${query}` : ""}`);
}

/** The metadata every page shares: canonical, Open Graph, Twitter, robots. */
export function pageMetadata(content, { path = "/", title, description, image, type = "website" } = {}) {
  const { meta, profile } = content;
  const resolvedTitle = title || meta.title;
  const resolvedDescription = description || meta.description;
  /* a page can nominate its own picture (a screenshot, say); otherwise the
     generated 1200×630 card is used, and only that one has known dimensions */
  const generated = !image;
  const card = image ? absolute(meta, image) : shareImage(meta, { title: resolvedTitle, subtitle: profile?.location });

  return {
    metadataBase: new URL(siteUrl(meta)),
    title: resolvedTitle,
    description: resolvedDescription,
    keywords: meta.keywords ? meta.keywords.split(",").map((k) => k.trim()).filter(Boolean) : undefined,
    authors: [{ name: profile.name, url: profile.github || undefined }],
    creator: profile.name,
    alternates: { canonical: absolute(meta, path) },
    robots: meta.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    verification: meta.googleVerification ? { google: meta.googleVerification } : undefined,
    openGraph: {
      type,
      url: absolute(meta, path),
      siteName: profile.name,
      locale: meta.locale || "en_IN",
      title: title || meta.ogTitle || meta.title,
      description: description || meta.ogDescription || meta.description,
      images: [generated ? { url: card, width: 1200, height: 630, alt: resolvedTitle } : { url: card, alt: resolvedTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [card],
      creator: meta.twitter || undefined,
    },
  };
}

/* ---------- structured data ---------- */

export function personSchema(content) {
  const { profile, meta, jobs, roles, education } = content;
  const current = jobs?.[0];
  const skills = (roles || []).flatMap((r) => (r.skills || []).flatMap((g) => g.items || []));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${absolute(meta, "/")}#person`,
    name: profile.name,
    url: absolute(meta, "/"),
    jobTitle: meta.jobTitle,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "IN" },
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    knowsAbout: Array.from(new Set(skills)).slice(0, 30),
    worksFor: current ? { "@type": "Organization", name: current.co } : undefined,
    alumniOf: (education || []).map((e) => ({ "@type": "EducationalOrganization", name: e.sub })).filter((e) => e.name),
  };
}

export function websiteSchema(content) {
  const { meta, profile } = content;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absolute(meta, "/")}#website`,
    url: absolute(meta, "/"),
    name: meta.title,
    description: meta.description,
    inLanguage: "en",
    publisher: { "@id": `${absolute(meta, "/")}#person` },
    author: { "@type": "Person", name: profile.name },
  };
}

export function projectSchema(content, project) {
  const { meta, profile } = content;
  const path = project.caseStudy || `/projects/${project.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    url: absolute(meta, path),
    description: project.desc,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    author: { "@type": "Person", name: profile.name, url: absolute(meta, "/") },
    keywords: (project.stack || []).join(", "),
    image: project.images?.[0]?.src ? absolute(meta, project.images[0].src) : undefined,
    sameAs: project.live || undefined,
  };
}

export function breadcrumbSchema(content, trail) {
  const { meta } = content;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: absolute(meta, step.path),
    })),
  };
}

/** Drop-in <script type="application/ld+json"> for any of the above. */
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(Array.isArray(data) ? data : [data]) }}
    />
  );
}
