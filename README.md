# Rishabh Jaiswal — portfolio

Next.js 15 (App Router) · Tailwind CSS 3 · Framer Motion. Minimal white corporate look, built from the three resume versions.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## What's on the site

| Page | What it holds |
| --- | --- |
| `/` | Hero with a three-way role switcher (AI / Full-Stack / Python Backend), animated statistics, About, animated skill bars + skill chips, experience timeline, 4 featured projects, education, contact form |
| `/projects` | All 10 projects with category filters, plus a "Live from GitHub" strip that pulls your latest public repos |
| `/projects/[id]` | A detail page per project: longer write-up, facts, what it does and why, and every screenshot full size with its own caption. Content lives in `backend/data/projectDetails.js`, keyed by the project `id` in `backend/data/site.js` |
| `/projects/ai-crm` | The deeper AGF Lead Portal case study — 20 screens across 6 sections (`data/crmCase.js`). `/projects/crm` redirects here |
| `/api/contact` | Contact form endpoint: validates, throttles per IP, logs the message |

Features asked for and where they live:

- **Downloadable PDF resume** — all three PDFs sit in `public/resume/`. The nav "Download CV" menu offers each one; the hero button downloads the version matching the selected role.
- **Project portfolio** — `backend/data/site.js` → `PROJECTS`; cards in `components/ProjectCard.jsx`.
- **Experience timeline** — `components/Experience.jsx`, with "show more" per role.
- **Contact form** — `components/Contact.jsx` + `frontend/app/api/contact/route.js`.
- **GitHub / LinkedIn** — profile links everywhere, plus the live repo feed in `components/GithubStrip.jsx`.
- **Animated skills and statistics** — `CountUp` in `components/ui.jsx`, bars in `components/Skills.jsx`. All animation respects `prefers-reduced-motion`.

## Things to fill in

1. **Live project links.** Four are set and verified (each site was fetched and its title matched the project): `agfgroupindia.com`, `91plots.com`, `houseofmisha.com`, `apslsolutions.com`. The rest sit in `LINKS` at the top of `backend/data/site.js` — paste a URL and that card gains a "Visit the site" link and a `live` badge.

   Note: `workora.in` is a *different* Workora (virtual internships), so it is deliberately not linked. Send me the real URL if there is one.

2. **Project screenshots.** Several projects show real screenshots in a gallery (arrows + dots):

   | Project | Source |
   | --- | --- |
   | 91plots | captured live from `91plots.com` — the parcel map and the homepage |
   | House of Misha | live homepage from `houseofmisha.com`, plus shop/product/cart from the `Home Decore` repo |
   | AGF Group Website | `AGF/docs/screenshots/` (home, Casa Corbett, contact) |
   | APSL Solutions | captured live from `apslsolutions.com` |

   The remaining four — the AI CRM, the request router, the MCP server, Workora, Face Recognition and Marg — have no public site and no screenshots anywhere in the repos, so they show a drawn SVG of their real interface (`components/ProjectShots.jsx`). Nothing is a stock photo standing in for a screenshot.

   To add a real one, drop files in `frontend/public/shots/` and list them on that project in `backend/data/site.js`:
   ```js
   images: [
     { src: "/shots/workora-dashboard.png", alt: "Workora dashboard" },
     { src: "/shots/workora-payroll.png", alt: "Payroll module" },
   ],
   ```
   The card switches to the gallery automatically.

3. **The CRM screenshots are redacted.** `public/shots/crm/` holds 20 screens from the live AGF Lead Portal. Every phone number, the one email address and the Meta verify token have been pixelated and blurred in place (`01-leads-board`, `05-leads-list`, `06-followups`, `08-duplicates`, `09-inbox`, `13-users`, `17-integrations`, `18-logs`, `20-lead-card`). The redaction is destructive — the pixels are gone, not covered.

   What is still visible and worth a second look before a public deploy: lead and staff **names**, user IDs (UR0xx), internal lead IDs, and the CRM hostname `crm.agfgroupindia.com`. If AGF would rather none of that were public, re-capture the screens from a demo workspace with fake leads, or drop the screens that carry names and keep the ones that do not (dashboard totals, LLM providers, MCP access, permissions, distribution, automations, report).

   The case study reads fine with fewer screens — remove an entry from `CRM_SECTIONS` in `data/crmCase.js` and it disappears from the page.

4. **The Workora screenshots are redacted too.** `frontend/public/shots/workora/` holds 27 screens. Blurred in place, destructively: staff email addresses (employee directory, task list, task reports, user management), client and partner phone numbers, emails and GST numbers (the ERP client/partner cards and directories), the quotation's client email, the payroll row's employee name and salary figures, the company phone and email in Settings, the internal API hostname on the Third-Party API screen, and the browser status-bar URL on the ERP clients screen.

   Still visible: staff and client **names**, company names, client websites, employee IDs and the project/task titles. Those are the same judgement call as the CRM set — fine to show as portfolio work, worth checking with Magicwebs before the site is public.

5. **91plots and APSL screenshots are redacted as well.** `frontend/public/shots/plots91/` holds 17 screens and `frontend/public/shots/apsl/` holds 6. Blurred in place: the team and roles email and phone columns plus the audit-log entries that quote an email (`16-team`, `17-roles-audit`), the lead contact numbers (`09-admin-leads`), the developer contact fields (`11-edit-developer`, `12-edit-developer-more`), and the customer name, phone and email on the APSL enquiry (`06-enquiries`).

   Most of the 91plots admin data is obvious seed/test data (`sdfs`, `SDFSFDS`, `ramesh@91plots.com`), but one real address appeared in the audit log, so the whole column went.

6. **Skill percentages.** `SKILL_BARS` in `backend/data/site.js` are your own self-rating — change the numbers to whatever you'd defend in an interview.
7. **Contact email delivery.** The endpoint logs submissions out of the box. To receive mail, create `.env.local`:
   ```
   RESEND_API_KEY=re_xxx
   CONTACT_TO=rishabh1839@gmail.com
   ```
   then uncomment the Resend block in `frontend/app/api/contact/route.js` (any provider works — Resend, SendGrid, Nodemailer/SMTP).

## Deploy

Vercel: push the repo, import it, and set **Root Directory** to `frontend` (Vercel usually picks this itself). Leave the install/build/output commands on their defaults and keep "Include files outside the Root Directory" on, since the app imports `../backend`. Add the env vars above if you enable mail delivery. The GitHub repo feed revalidates hourly.

---

# Admin panel & content API

Every section of the site is editable at **`/admin`** — no code change, no redeploy. The panel writes to `backend/storage/portfolio.json`; the site reads that file on each request and falls back to the content in `backend/data/site.js` for anything that has never been edited.

## Signing in

Credentials come from `.env.local` (see `.env.example`):

```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<your password>
AUTH_SECRET=<a long random string>
```

Without `ADMIN_PASSWORD` the panel falls back to `admin` / `admin123` and shows a warning banner — fine for `npm run dev`, not for anything public. The session is a signed, httpOnly cookie that lasts 12 hours; `frontend/middleware.js` sends a signed-out browser to `/admin/login` and answers any write request with a 401.

## What can be edited

| Section | Shape | What it drives |
|---|---|---|
| Site & SEO | object | Title, description, keywords, canonical URL, social card, verification, noindex |
| Profile | object | Name, location, phone, email, GitHub, LinkedIn |
| About | object | The section note and both write-up cards, with their fact rows |
| Roles & positioning | list | The three hero profiles and their grouped skills |
| Skill levels | list | The animated bars, one set per role |
| Hero stats | list | The four numbers under the hero |
| Experience | list | The timeline, with bullet points |
| Projects | list | Cards, stacks, screenshots, live links, case-study paths |
| Education | list | Degrees and schooling |
| Resumes | list | The downloadable PDFs behind the role toggle |
| Project filters | list | The tabs above the project grid |
| Tech marquee | list | The scrolling logo band |
| Featured on home | list | Which project slugs appear on the homepage, in order |
| Shared links | map | A reference list of URLs |
| GitHub username | scalar | The account the repository strip reads |
| Pinned repositories | list | Which repos the strip shows, in order — empty it for most-recent |

Every list supports add, edit, reorder and delete. Every section has **Edit as JSON** for bulk work and **Restore defaults** to throw its edits away. Images and PDFs can be uploaded (they land in `frontend/public/uploads/`) or picked from everything already in `frontend/public/`.

Each save backs the previous document up to `backend/storage/backups/` and keeps the last twenty, then writes atomically, so a crash mid-save cannot leave a half-written file.

## The REST API

The panel is a thin client over these routes. Writing routes need the session cookie.

```
GET    /api/content                            the published content, public

POST   /api/admin/login                        { username, password }
POST   /api/admin/logout
GET    /api/admin/session

GET    /api/admin/content                      everything, plus the section registry
PUT    /api/admin/content                      replace any set of sections
DELETE /api/admin/content                      reset the whole site to its defaults

GET    /api/admin/sections/:section            read one section
PUT    /api/admin/sections/:section            replace it
PATCH  /api/admin/sections/:section            merge fields, or { op:"reorder", order:[…] }
POST   /api/admin/sections/:section            append an item to a list
DELETE /api/admin/sections/:section            restore that section's defaults

GET    /api/admin/sections/:section/:id        one item
PUT    /api/admin/sections/:section/:id        replace it
PATCH  /api/admin/sections/:section/:id        merge fields, or { op:"move", by:-1|1 }
DELETE /api/admin/sections/:section/:id        delete it

GET    /api/admin/media                        everything in /public worth picking
POST   /api/admin/upload                       multipart, field `file` (8 MB, images + PDF)
DELETE /api/admin/upload?src=/uploads/x.png
```

`:id` is the item's own key — a project slug, a role key, a filter key — or its position when the section has no key. Bad input comes back as `422` with a per-field list; a duplicate project slug is refused.

```bash
# add a project from the shell
curl -b cookies.txt -X POST http://localhost:3000/api/admin/sections/projects \
  -H 'Content-Type: application/json' \
  -d '{"id":"new-build","name":"New build","tag":"web","desc":"…","stack":["Next.js"]}'
```

## SEO

Driven by the same store, so it is editable in **Site & SEO** rather than in code:

- **Canonicals and Open Graph** on every page, built from the canonical site URL.
- **`/sitemap.xml`** generated from the content — a project added in the panel appears in it immediately.
- **`/robots.txt`** keeps `/admin` and `/api` out of the index; the *Hide the site from search engines* switch turns the whole site to `Disallow: /`.
- **`/og`** renders a 1200×630 social card from the live content (title, byline, role). Per-page cards use the page's own title; a project page uses its first screenshot. Upload a fixed image to override all of it.
- **Structured data**: `Person` and `WebSite` site-wide, `SoftwareApplication` and `BreadcrumbList` on project pages, `CollectionPage` on the index.
- Title template, keywords, locale, Twitter handle and Google site verification are all fields in the panel.

Set the canonical site URL to the real domain before launch — the sitemap, robots and social cards all hang off it.

## Where things live

The repo is split in two. `frontend/` is the Next.js app and the only thing you
run; `backend/` is plain Node modules it imports through the `@backend/*` alias.

```
portfolio/
├─ frontend/                 the Next.js app — run every command from here
│  ├─ app/
│  │  ├─ (site)/             the public pages
│  │  ├─ admin/              the panel
│  │  ├─ api/                thin adapters: parse request → call backend
│  │  ├─ og/ robots.js sitemap.js
│  │  └─ layout.jsx globals.css
│  ├─ components/            site UI, plus components/admin/ for the panel
│  ├─ lib/
│  │  ├─ http.js             Next ⇄ backend adapter: session, errors, handler()
│  │  ├─ seo.jsx             metadata and structured data
│  │  └─ content-context.jsx server data → React context
│  ├─ public/                images, logos, resumes, uploads/
│  ├─ middleware.js          the gate in front of /admin and /api/admin
│  └─ package.json next.config.mjs tailwind.config.js jsconfig.json .env.local
│
└─ backend/                  no Next, no React, no framework
   ├─ auth/                  credentials and the signed session cookie
   ├─ content/               defaults · schema · store · validate
   ├─ data/                  seed content: site.js and the case studies
   ├─ services/              auth · content · media — every operation the API offers
   ├─ storage/               portfolio.json (the database) + backups/
   └─ errors.js              HttpError and its shorthands
```

The boundary is enforced by a rule, not a build step: **nothing in `backend/`
imports a web framework.** Services take and return plain data and throw
`HttpError` or `ValidationError`; `frontend/lib/http.js` maps those onto status
codes. A route file is four or five lines:

```js
export const POST = handler(async (req, ctx) => addItem(await key(ctx), await readJson(req)), { status: 201 });
```

So the same services can be driven by a CLI, a cron job or a different server
without touching Next. See `backend/README.md`.

## Running it

```bash
npm install --prefix frontend      # or: npm run install:all
npm run dev                        # from the repo root, proxies into frontend/
```

Or work inside `frontend/` and run `npm run dev` there — same thing. `.env.local`
lives in `frontend/`, because that is where Next looks for it.

The store defaults to `backend/storage/`, resolved from the working directory,
which is why commands run from `frontend/`. Set `CONTENT_DIR` to an absolute
path to move it — on a server, that is usually a persistent volume.

`backend/data/site.js` is still the source of the defaults — editing it changes what an un-edited site shows, and what *Restore defaults* goes back to.
