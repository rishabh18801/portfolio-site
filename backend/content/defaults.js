/* The shipped content. Everything the admin panel can edit starts from here:
   the JSON store in /content/portfolio.json only holds what has been changed,
   so an empty store (or a reset) brings the site back to exactly this. */

import {
  EDUCATION,
  FILTERS,
  GITHUB_USER,
  JOBS,
  LINKS,
  PROFILE,
  PROJECTS,
  RESUMES,
  ROLES,
  SKILL_BARS,
  STATS,
} from "../data/site";

export const DEFAULT_META = {
  title: "Rishabh Jaiswal — AI & Full-Stack Developer",
  titleTemplate: "%s | Rishabh Jaiswal",
  description:
    "AI-focused software developer in Noida: Claude API agents, MCP servers, FastAPI and PostgreSQL backends, Next.js and Go products.",
  keywords: [
    "AI developer",
    "Claude API developer",
    "MCP server developer",
    "FastAPI developer",
    "Python backend developer",
    "Next.js developer",
    "full-stack developer Noida",
    "Rishabh Jaiswal",
  ].join(", "),
  siteUrl: "https://rishabh-jaiswal-portfolio.vercel.app",
  ogTitle: "Rishabh Jaiswal — AI & Full-Stack Developer",
  ogDescription:
    "Claude API agents, MCP servers, FastAPI and PostgreSQL backends, Next.js and Go products.",
  ogImage: "",
  twitter: "",
  jobTitle: "AI Developer",
  locale: "en_IN",
  googleVerification: "",
  noindex: false,
};

export const DEFAULT_ABOUT = {
  note: "An electronics graduate who moved from factory-floor automation into building AI-backed business software.",
  cards: [
    {
      id: "philosophy",
      kicker: "01 · Philosophy",
      tone: "accent",
      title: "How I work",
      body: "I like systems that keep running when something goes wrong. That is why the CRM assistant I built has a backup agent with its own reserved tokens, why routine questions never reach the model, and why deleting a lead asks for confirmation before anything leaves the database.",
      facts: [
        ["Now", "DevOps Manager at AGF Group, Greater Noida"],
        ["Before", "Automation Engineer at Dixon Technologies (PLC, SAP PM)"],
        ["Studied", "B.Tech ECE, DSMNR University Lucknow — CGPA 8.17"],
        ["Languages", "English, Hindi"],
      ],
    },
    {
      id: "production",
      kicker: "02 · In Production",
      tone: "signal",
      title: "What I am building right now",
      body: "An enterprise lead management CRM that takes 100–150 leads a day and serves 120–130 sales agents: a Claude API assistant with Leads, Sales and Follow-up agents, a Python MCP server exposing CRM data to external platforms, WhatsApp document tracking, and the whole stack containerised and shipped to a VPS through GitHub Actions.",
      facts: [
        ["Stack", "Python · FastAPI · Next.js · PostgreSQL · Redis · Go"],
        ["AI", "Claude API · MCP SDK · multi-agent routing"],
        ["Ops", "Docker Compose · GitHub Actions · Hostinger VPS"],
        ["Mobile", "React Native / Expo on the shared CRM backend"],
      ],
    },
  ],
};

export const DEFAULT_MARQUEE = [
  { name: "Claude API", logo: "/logos/claude.svg" },
  { name: "MCP SDK", logo: "/logos/mcp.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "FastAPI", logo: "/logos/fastapi.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "Redis", logo: "/logos/redis.svg" },
  { name: "RQ", logo: "/logos/rq.svg" },
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg" },
  { name: "Go · Gin", logo: "/logos/go.svg" },
  { name: "GORM", logo: "/logos/gorm.svg" },
  { name: "Casbin", logo: "/logos/casbin.svg" },
  { name: "MongoDB", logo: "/logos/mongodb.svg" },
  { name: "Docker", logo: "/logos/docker.svg" },
  { name: "GitHub Actions", logo: "/logos/githubactions.svg" },
  { name: "React Native", logo: "/logos/reactnative.svg" },
  { name: "WebSockets", logo: "/logos/websockets.svg" },
];

/* Roles are keyed (ai / full / backend); the admin panel edits them as a list
   so a role can be added, renamed or removed, then they are keyed again. */
/* The project each role puts forward in the hero panel, by slug. */
const ROLE_SHOWCASE = { ai: "crm", full: "plots91", backend: "router" };

const rolesAsList = Object.entries(ROLES).map(([key, r]) => ({
  key,
  showcase: ROLE_SHOWCASE[key] ?? "",
  ...r,
}));
const skillBarsAsList = Object.entries(SKILL_BARS).map(([key, bars]) => ({ key, bars }));

export const DEFAULT_CONTENT = {
  version: 1,
  updatedAt: null,
  meta: DEFAULT_META,
  profile: { ...PROFILE, logo: "/brand/rj-512.webp" },
  links: { ...LINKS },
  about: DEFAULT_ABOUT,
  marquee: DEFAULT_MARQUEE,
  roles: rolesAsList,
  skillBars: skillBarsAsList,
  stats: STATS,
  jobs: JOBS.map((j, i) => ({ id: `job-${i + 1}`, ...j })),
  filters: FILTERS,
  projects: PROJECTS,
  education: EDUCATION.map((e, i) => ({ id: `edu-${i + 1}`, ...e })),
  resumes: RESUMES,
  github: GITHUB_USER,
  /* The repos to show, in this order. Matched on the repo name,
     case-insensitively. Empty the list and the strip falls back to whatever
     GitHub says was pushed to most recently. */
  githubPinned: ["APSL-Website", "Apna-cart", "Web-Scrapping"],
  featured: ["crm", "plots91", "workora", "misha"],
};

/* A fresh deep copy every time, so a caller can never mutate the defaults. */
export function freshDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
}
