/* The one description of every editable section, shared by the API routes and
   the admin panel. The API uses `kind` and `idKey` to find and validate items;
   the panel builds its forms from `fields`.

   kind:
     "object" — a single record (profile, meta, about)
     "list"   — an ordered collection with add / edit / delete / reorder
     "map"    — a free-form key→value map (links)
     "scalar" — a single string (github username)

   field types: text · textarea · url · email · number · image · select ·
                strings (string[]) · pairs ([key, value][]) · objects (list of
                sub-records, described by `fields`) · bool
*/

export const SECTIONS = {
  meta: {
    kind: "object",
    label: "Site & SEO",
    blurb: "Browser title, meta description and the Open Graph card.",
    icon: "globe",
    fields: [
      { name: "title", label: "Browser title", type: "text", required: true },
      {
        name: "titleTemplate",
        label: "Title template",
        type: "text",
        help: "%s is replaced by the page title. Leave empty for none.",
      },
      {
        name: "description",
        label: "Meta description",
        type: "textarea",
        help: "Aim for 150–160 characters — Google truncates past that.",
      },
      { name: "keywords", label: "Keywords", type: "text", help: "Comma separated." },
      {
        name: "siteUrl",
        label: "Canonical site URL",
        type: "url",
        help: "No trailing slash. Drives canonicals, the sitemap and robots.txt.",
      },
      { name: "ogTitle", label: "Open Graph title", type: "text" },
      { name: "ogDescription", label: "Open Graph description", type: "textarea" },
      {
        name: "ogImage",
        label: "Social share image",
        type: "image",
        help: "1200×630. Leave empty to use the generated card at /og.",
      },
      { name: "twitter", label: "X / Twitter handle", type: "text", help: "With the @." },
      { name: "jobTitle", label: "Job title (structured data)", type: "text" },
      { name: "locale", label: "Locale", type: "text", help: "e.g. en_IN" },
      { name: "googleVerification", label: "Google site verification", type: "text" },
      { name: "noindex", label: "Hide the site from search engines", type: "bool" },
    ],
  },

  profile: {
    kind: "object",
    label: "Profile",
    blurb: "Name, location and every way to reach you.",
    icon: "user",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      {
        name: "logo",
        label: "Logo",
        type: "image",
        help: "Shown in the header. Leave empty to fall back to the RJ monogram.",
      },
      { name: "location", label: "Location", type: "text" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "github", label: "GitHub URL", type: "url" },
      { name: "githubLabel", label: "GitHub label", type: "text" },
      { name: "linkedin", label: "LinkedIn URL", type: "url" },
      { name: "linkedinLabel", label: "LinkedIn label", type: "text" },
    ],
  },

  about: {
    kind: "object",
    label: "About",
    blurb: "The section note and the two write-up cards beneath it.",
    icon: "doc",
    fields: [
      { name: "note", label: "Section note", type: "textarea" },
      {
        name: "cards",
        label: "Cards",
        type: "objects",
        idKey: "id",
        fields: [
          { name: "id", label: "Key", type: "text", required: true },
          { name: "kicker", label: "Kicker", type: "text" },
          {
            name: "tone",
            label: "Accent colour",
            type: "select",
            options: [
              { value: "accent", label: "Accent (blue)" },
              { value: "signal", label: "Signal" },
            ],
          },
          { name: "title", label: "Heading", type: "text", required: true },
          { name: "body", label: "Body", type: "textarea" },
          { name: "facts", label: "Facts", type: "pairs" },
        ],
      },
    ],
  },

  roles: {
    kind: "list",
    label: "Roles & positioning",
    blurb: "The three hero profiles — headline, summary and grouped skills.",
    icon: "layers",
    idKey: "key",
    titleKey: "title",
    fields: [
      { name: "key", label: "Key", type: "text", required: true, help: "Matches a resume key and a skill-bar key." },
      { name: "label", label: "Toggle label", type: "text", required: true },
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "sub", label: "Stack line", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      {
        name: "showcase",
        label: "Showcase project",
        type: "text",
        help: "A project slug. Shown in the hero panel as the work behind this stack.",
      },
      {
        name: "skills",
        label: "Skill groups",
        type: "objects",
        fields: [
          { name: "h", label: "Group heading", type: "text", required: true },
          { name: "hot", label: "Highlight this group", type: "bool" },
          { name: "items", label: "Skills", type: "strings" },
        ],
      },
    ],
  },

  skillBars: {
    kind: "list",
    label: "Skill levels",
    blurb: "The animated bars, one set per role.",
    icon: "chart",
    idKey: "key",
    titleKey: "key",
    fields: [
      { name: "key", label: "Role key", type: "text", required: true },
      {
        name: "bars",
        label: "Bars",
        type: "objects",
        fields: [
          { name: "n", label: "Skill", type: "text", required: true },
          { name: "v", label: "Level (0–100)", type: "number", min: 0, max: 100 },
        ],
      },
    ],
  },

  stats: {
    kind: "list",
    label: "Hero stats",
    blurb: "The four numbers under the hero.",
    icon: "chart",
    titleKey: "n",
    fields: [
      { name: "n", label: "Number", type: "text", required: true },
      { name: "l", label: "Label", type: "text", required: true },
    ],
  },

  jobs: {
    kind: "list",
    label: "Experience",
    blurb: "Every role on the timeline, newest first.",
    icon: "briefcase",
    idKey: "id",
    titleKey: "role",
    subtitleKey: "co",
    fields: [
      { name: "id", label: "Key", type: "text", generated: true },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "co", label: "Company", type: "text", required: true },
      { name: "place", label: "Location", type: "text" },
      { name: "when", label: "Dates", type: "text" },
      { name: "bullets", label: "Bullet points", type: "strings", long: true },
    ],
  },

  projects: {
    kind: "list",
    label: "Projects",
    blurb: "Cards, stacks, screenshots and live links.",
    icon: "grid",
    idKey: "id",
    titleKey: "name",
    subtitleKey: "role",
    fields: [
      { name: "id", label: "Slug", type: "text", required: true, help: "Used in the /projects/[id] URL." },
      { name: "name", label: "Name", type: "text", required: true },
      { name: "tag", label: "Filter", type: "select", optionsFrom: "filters" },
      { name: "role", label: "Role line", type: "text" },
      { name: "shot", label: "Shot key", type: "text", help: "Fallback artwork key when there are no images." },
      { name: "desc", label: "Description", type: "textarea", required: true },
      { name: "stack", label: "Stack", type: "strings" },
      { name: "live", label: "Live URL", type: "url", help: "Leave empty to show the project as internal or private." },
      { name: "note", label: "Note", type: "text" },
      { name: "caseStudy", label: "Case-study path", type: "text" },
      {
        name: "images",
        label: "Screenshots",
        type: "objects",
        fields: [
          { name: "src", label: "Image", type: "image", required: true },
          { name: "alt", label: "Alt text", type: "text" },
        ],
      },
    ],
  },

  education: {
    kind: "list",
    label: "Education",
    blurb: "Degrees and schooling.",
    icon: "cap",
    idKey: "id",
    titleKey: "h",
    subtitleKey: "sub",
    fields: [
      { name: "id", label: "Key", type: "text", generated: true },
      { name: "h", label: "Qualification", type: "text", required: true },
      { name: "sub", label: "Institution", type: "text" },
      { name: "facts", label: "Facts", type: "pairs" },
    ],
  },

  resumes: {
    kind: "list",
    label: "Resumes",
    blurb: "The downloadable PDFs behind the role toggle.",
    icon: "file",
    idKey: "key",
    titleKey: "label",
    fields: [
      { name: "key", label: "Role key", type: "text", required: true },
      { name: "label", label: "Label", type: "text", required: true },
      { name: "file", label: "File", type: "image", accept: ".pdf", required: true },
    ],
  },

  filters: {
    kind: "list",
    label: "Project filters",
    blurb: "The tabs above the project grid.",
    icon: "filter",
    idKey: "k",
    titleKey: "l",
    fields: [
      { name: "k", label: "Key", type: "text", required: true },
      { name: "l", label: "Label", type: "text", required: true },
    ],
  },

  marquee: {
    kind: "list",
    label: "Tech marquee",
    blurb: "The scrolling band of logos under the hero.",
    icon: "spark",
    idKey: "name",
    titleKey: "name",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "logo", label: "Logo", type: "image", accept: "image/svg+xml,image/png", required: true },
    ],
  },

  featured: {
    kind: "list",
    label: "Featured on home",
    blurb: "Which project slugs appear on the homepage, in order.",
    icon: "star",
    primitive: "string",
  },

  githubPinned: {
    kind: "list",
    label: "Pinned repositories",
    blurb: "The repos the GitHub strip shows, in this order. Empty it to show the most recent instead.",
    icon: "github",
    primitive: "string",
  },

  links: {
    kind: "map",
    label: "Shared links",
    blurb: "A reference list of the URLs behind the work. A project card uses its own Live URL field.",
    icon: "link",
  },

  github: {
    kind: "scalar",
    label: "GitHub username",
    blurb: "Drives the live repository strip.",
    icon: "github",
  },
};

export const SECTION_KEYS = Object.keys(SECTIONS);

export function getSection(key) {
  return Object.prototype.hasOwnProperty.call(SECTIONS, key) ? SECTIONS[key] : null;
}

/* How an item in a list section is addressed by the API: its own id field when
   it has one, otherwise its position. Both forms work in the URL. */
export function itemKey(sectionKey, item, index) {
  const section = SECTIONS[sectionKey];
  const idKey = section?.idKey;
  if (idKey && item && typeof item === "object" && item[idKey] != null) return String(item[idKey]);
  return String(index);
}

export function findIndex(sectionKey, list, id) {
  const section = SECTIONS[sectionKey];
  const idKey = section?.idKey;
  if (idKey) {
    const byId = list.findIndex((item) => item && String(item[idKey]) === String(id));
    if (byId !== -1) return byId;
  }
  if (section?.primitive === "string") {
    const byValue = list.findIndex((item) => String(item) === String(id));
    if (byValue !== -1) return byValue;
  }
  const n = Number(id);
  if (Number.isInteger(n) && n >= 0 && n < list.length) return n;
  return -1;
}
