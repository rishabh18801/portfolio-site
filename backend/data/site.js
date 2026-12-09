/* =========================================================================
   EDIT HERE. Paste a public URL for any project and its card turns into a
   real "Live demo" link; leave "" and the card shows it as internal/private.
   ========================================================================= */
export const LINKS = {
  agfSite: "https://agfgroupindia.com",
  plots91: "https://91plots.com",
  workora: "",
  misha: "https://houseofmisha.com",
  apsl: "https://apslsolutions.com",
  crm: "",
  faceRepo: "",
  margRepo: "",
};

export const PROFILE = {
  name: "Rishabh Jaiswal",
  location: "Noida, India",
  phone: "+91 89576 42284",
  email: "rishabh1839@gmail.com",
  github: "https://github.com/rishabh18801",
  githubLabel: "github.com/rishabh18801",
  linkedin: "https://linkedin.com/in/rishabh-jaiswal-846b6b201",
  linkedinLabel: "linkedin.com/in/rishabh-jaiswal-846b6b201",
};

/* Three positionings, one person — matches your three resume versions. */
export const ROLES = {
  ai: {
    label: "AI Developer",
    title: "AI Developer",
    sub: "Claude API · AI agents · MCP · Python · FastAPI",
    summary:
      "I build LLM features that survive production: a Claude-powered CRM assistant with three specialised agents, a reserved-quota backup agent that takes over on token exhaustion, and a database-first router that cut LLM token usage by about 40%.",
    skills: [
      {
        h: "LLM & agent systems",
        hot: true,
        items: ["Claude API", "Multi-agent workflows", "Leads Agent", "Sales Agent", "Follow-up Agent", "Backup AI Agent"],
      },
      {
        h: "Reliability & optimisation",
        items: ["Reserved-token failover", "Context continuation", "AI request routing", "Database-first retrieval", "Token optimisation", "Caching"],
      },
      {
        h: "Agent integration",
        items: ["Model Context Protocol", "Python MCP SDK", "External platform integration", "Data-sharing workflows"],
      },
      {
        h: "Backend & data",
        items: ["Python", "FastAPI", "REST APIs", "WebSockets", "RQ", "PostgreSQL", "MongoDB", "Redis"],
      },
      {
        h: "Security & deployment",
        items: ["JWT", "RBAC", "Injection prevention", "Docker", "Docker Compose", "GitHub Actions", "VPS monitoring"],
      },
    ],
  },
  full: {
    label: "Full-Stack",
    title: "Full-Stack Developer",
    sub: "Next.js · React · Go · FastAPI · PostgreSQL",
    summary:
      "I ship web and mobile products end to end — responsive interfaces and APIs through database design, security and production deployment. Land marketplaces with interactive maps, business platforms, e-commerce and real-time CRM dashboards.",
    skills: [
      {
        h: "Frontend & mobile",
        hot: true,
        items: ["React", "Next.js 16", "React 19", "React Native", "Expo", "Svelte", "Tailwind CSS v4", "Responsive UI"],
      },
      {
        h: "Backend & APIs",
        items: ["Go", "Gin", "GORM", "Python FastAPI", "Django", "Node.js", "REST APIs", "WebSockets", "RQ"],
      },
      {
        h: "Databases & integration",
        items: ["PostgreSQL", "MongoDB", "Redis", "MCP Server", "Claude API", "WhatsApp workflows"],
      },
      {
        h: "Architecture & security",
        items: ["Full-stack system design", "Casbin", "JWT", "RBAC", "bcrypt", "Validation", "CORS", "HTTPS"],
      },
      {
        h: "Delivery & performance",
        items: ["Docker", "Docker Compose", "GitHub Actions", "VPS deployment", "Redis caching", "Rate limiting", "Load balancing", "Razorpay"],
      },
    ],
  },
  backend: {
    label: "Python Backend",
    title: "Python Backend Developer",
    sub: "FastAPI · PostgreSQL · Redis · Go · MCP",
    summary:
      "I design secure APIs and production services: CRM backend workflows, asynchronous jobs, real-time communication, monitoring and role-based authorisation — with about 40% lower LLM token usage and a reported 55–60% efficiency gain from caching.",
    skills: [
      {
        h: "Backend",
        hot: true,
        items: ["FastAPI", "Django", "Go (Gin)", "Node.js", "REST APIs", "WebSockets", "RQ", "GORM"],
      },
      {
        h: "Databases & cache",
        items: ["PostgreSQL", "MongoDB", "Redis", "Data modelling", "Query optimisation", "Caching"],
      },
      {
        h: "Integration & AI",
        items: ["MCP Server", "MCP SDK", "Claude API", "AI request routing", "Agent orchestration", "WhatsApp integrations"],
      },
      {
        h: "Security",
        items: ["JWT", "RBAC", "Casbin", "bcrypt", "Input validation", "SQL/NoSQL injection prevention", "Secrets management"],
      },
      {
        h: "DevOps & quality",
        items: ["Docker", "Docker Compose", "GitHub Actions", "Linux", "Hostinger VPS", "Logging", "Monitoring", "Load balancing"],
      },
    ],
  },
};

export const STATS = [
  { n: "2.5+", l: "Years building production software" },
  { n: "~40%", l: "Lower LLM token usage from DB-first routing" },
  { n: "55–60%", l: "Reported efficiency gain from Redis caching" },
  { n: "120–130", l: "Sales agents working in the CRM daily" },
];

export const JOBS = [
  {
    role: "DevOps Manager",
    co: "AGF Group",
    place: "Greater Noida",
    when: "Jan 2026 – Present",
    bullets: [
      "Build and maintain an enterprise Lead Management CRM on Next.js, Python FastAPI and PostgreSQL, handling ~100–150 incoming leads a day and workflows for 120–130 sales agents.",
      "Implement a Claude API assistant with Leads, Sales and Follow-up agents for lead reporting, conversion analytics, agent performance, follow-up assignment and personalised message drafting.",
      "Build a separate Backup AI Agent with reserved token allocation that takes over when a primary agent exhausts its quota, continuing with available conversation context.",
      "Develop a database-first AI request router: routine CRM questions answered straight from PostgreSQL, analytical requests routed to the LLM — about 40% fewer tokens.",
      "Build a Python MCP server with the MCP SDK to expose CRM data to connected external platforms for data sharing, synchronisation and backup workflows.",
      "Run RQ with Redis for background jobs and FastAPI WebSockets for real-time updates; Redis caching, rate limiting and load balancing, with a reported 55–60% efficiency improvement.",
      "Implement CRM monitoring and audit visibility: WhatsApp alerts and events, event timestamps, AI activity, application and error logs, user login activity.",
      "Build WhatsApp document tracking for shared landing pages and assets — recipient number, page-open duration, most-viewed page, and forwarded-viewer device/OS where available.",
      "Automate document sync from AGF Inventory to CRM; bulk lead transfer and bulk stage changes, with explicit confirmation for destructive actions such as lead deletion.",
      "Containerise frontend, backend, PostgreSQL and Redis with Docker Compose; GitHub Actions for build and deployment; deploy on a Hostinger VPS. Build a React Native/Expo mobile app on the shared backend.",
    ],
  },
  {
    role: "Automation Engineer",
    co: "Dixon Technologies",
    place: "Noida",
    when: "Jun 2024 – Nov 2025",
    bullets: [
      "Troubleshot electrical, mechanical and PLC-programming faults across automated production equipment — sensors, servo and stepper motors, encoders, robotics.",
      "Read and modified PLC ladder logic and HMI parameters under senior-engineer guidance; prepared NPI, FPY, CAPA and yield-analysis reports.",
      "Managed maintenance orders and preventive-maintenance plans in SAP PM.",
    ],
  },
  {
    role: "Python Developer Intern",
    co: "Go Find A Pro",
    place: "Aligarh",
    when: "May 2021 – Aug 2021",
    bullets: [
      "Developed Python automation and data-processing scripts for reporting, system monitoring, file handling and data validation.",
      "Worked with senior developers to debug and optimise existing applications.",
    ],
  },
];

export const FILTERS = [
  { k: "all", l: "All work" },
  { k: "ai", l: "AI & agents" },
  { k: "web", l: "Products & platforms" },
  { k: "lab", l: "Lab" },
];

export const PROJECTS = [
  {
    id: "crm",
    name: "AI-Powered Lead Management CRM",
    tag: "ai",
    role: "AGF Group · enterprise product",
    shot: "crm",
    caseStudy: "/projects/ai-crm",
    images: [
      { src: "/shots/crm/02-dashboard.png", alt: "AGF Lead Portal dashboard — stage totals and worklists" },
      { src: "/shots/crm/03-ai-assistant.png", alt: "The Claude assistant panel with Leads, Follow-ups and Sales agents" },
      { src: "/shots/crm/01-leads-board.png", alt: "Lead pipeline board with per-stage columns" },
      { src: "/shots/crm/12-mcp-access.png", alt: "MCP access keys and call log" },
      { src: "/shots/crm/19-document-tracking.png", alt: "WhatsApp document tracking with opens and forwards" },
    ],
    desc: "Leads, Sales and Follow-up agents built on the Claude API for operational reporting, conversion analytics, follow-up assignment and message drafting. A reserved-quota Backup AI Agent takes over on token failover and continues with the existing conversation context.",
    stack: ["Claude API", "FastAPI", "Next.js", "PostgreSQL", "Redis", "RQ"],
    live: LINKS.crm,
    note: "Internal product",
  },
  {
    id: "router",
    name: "Database-First AI Request Router",
    tag: "ai",
    role: "AGF Group CRM · core service",
    shot: "router",
    desc: "Classifies every assistant request. Routine operational questions are answered from PostgreSQL and only analytical ones reach the LLM. Cut LLM token usage by about 40% with no drop in answer quality.",
    stack: ["Python", "PostgreSQL", "Claude API"],
    live: "",
    note: "Internal service",
  },
  {
    id: "mcp",
    name: "MCP Server for CRM",
    tag: "ai",
    role: "AGF Group · integration layer",
    shot: "mcp",
    images: [
      { src: "/shots/crm/12-mcp-access.png", alt: "MCP endpoint, access keys and the log of every call made through them" },
    ],
    desc: "A Python MCP server built on the MCP SDK that exposes CRM data to connected external software platforms, supporting data sharing, synchronisation and backup-related workflows.",
    stack: ["Python", "MCP SDK", "PostgreSQL"],
    live: "",
    note: "Internal service",
  },
  {
    id: "plots91",
    name: "91plots — Dholera SIR Land Marketplace",
    tag: "web",
    role: "Marketplace + admin CRM",
    shot: "map",
    images: [
      { src: "/shots/plots91/01-map-landuse.png", alt: "Dholera SIR land-use plan rendered as live map layers" },
      { src: "/shots/plots91/05-compare-land.webp", alt: "Compare two developers across sixteen measured metrics" },
      { src: "/shots/plots91/04-developer-profile.webp", alt: "Developer profile opened on the map" },
      { src: "/shots/plots91/06-filters.webp", alt: "Budget, plot size and sale-stage filters" },
      { src: "/shots/plots91/08-admin-dashboard.png", alt: "Back-office CRM dashboard" },
      { src: "/shots/plots91/13-land-location.png", alt: "Placing a developer's pin and drawing their boundary" },
      { src: "/shots/plots91-home.png", alt: "91plots homepage — find, compare and buy plots in Dholera SIR" },
    ],
    desc: "Interactive land discovery: developer-parcel boundaries drawn over the DSIRDA land-use plan, with satellite, street and plan basemaps, budget, area, sale-stage and resale filters, plot comparison, driving directions and landmark distances. The back-office CRM covers leads, customers, plots, developers, bookings, payments, brokers and site visits, with server-side Casbin authorisation, creator hierarchy and developer-scoped access.",
    stack: ["Go", "Gin", "GORM", "Casbin", "PostgreSQL", "Next.js 16", "React 19", "Tailwind v4", "React Native"],
    live: LINKS.plots91,
    note: "Client project, link on request",
  },
  {
    id: "workora",
    name: "Workora — All-in-One Business Platform",
    tag: "web",
    role: "8+ modules · 48+ clients",
    shot: "modules",
    images: [
      { src: "/shots/workora/02-hr-dashboard.png", alt: "Workora HR dashboard — headcount, leave and attendance tiles" },
      { src: "/shots/workora/12-task-board.png", alt: "Task board with pending, to do, in progress and review columns" },
      { src: "/shots/workora/07-attendance.png", alt: "Monthly attendance calendar with per-day statuses" },
      { src: "/shots/workora/15-erp-dashboard.png", alt: "ERP dashboard with plan expiry alerts and client counts" },
      { src: "/shots/workora/19-quotations.png", alt: "Quotations with PDF, email and WhatsApp actions" },
      { src: "/shots/workora/26-user-management.png", alt: "User management with three-level role access" },
    ],
    desc: "HR, attendance, task management, payroll, ERP and client CRM in one platform, with three-level role-based access, GST invoicing, real-time alerts, dashboards and activity feeds.",
    stack: ["Next.js", "Node.js", "MongoDB", "Redis"],
    live: LINKS.workora,
    note: "Client project, link on request",
  },
  {
    id: "misha",
    name: "House of Misha — E-commerce Store",
    tag: "web",
    role: "Storefront + admin",
    shot: "shop",
    images: [
      { src: "/shots/misha-live-home.png", alt: "House of Misha homepage — Timeless Décor For Modern Living" },
      { src: "/shots/misha-home.png", alt: "House of Misha storefront homepage" },
      { src: "/shots/misha-shop.png", alt: "Shop all pieces — filters by material, colour, price and style" },
      { src: "/shots/misha-product.png", alt: "Product detail page" },
      { src: "/shots/misha-cart.png", alt: "Cart and checkout" },
    ],
    desc: "Product collections, search, wishlist, cart, saved addresses, order history, Razorpay payment flows and refund/cancellation tracking, with admin tools for products, orders and coupons.",
    stack: ["Next.js", "Node.js", "MongoDB", "Redis", "Razorpay"],
    live: LINKS.misha,
    note: "Client project, link on request",
  },
  {
    id: "agf",
    name: "AGF Group Website",
    tag: "web",
    role: "Corporate site + admin panel",
    shot: "site",
    images: [
      { src: "/shots/agf/01-home.png", alt: "AGF Group homepage — rotating hero over the portfolio" },
      { src: "/shots/agf/02-nextgen-village.png", alt: "NextGen Village project page" },
      { src: "/shots/agf/03-vedic-village.png", alt: "Vedic Village project page" },
      { src: "/shots/agf/05-channel-partner.png", alt: "Channel partner programme page" },
      { src: "/shots/agf/06-contact.png", alt: "AGF Group contact page" },
    ],
    desc: "agfgroupindia.com: real-estate project pages, an admin panel for content, SEO groundwork and secure backend workflows.",
    stack: ["Svelte", "Go"],
    live: LINKS.agfSite,
    note: "",
  },
  {
    id: "apsl",
    name: "APSL Solutions & Client Websites",
    tag: "web",
    role: "Catalogue + enquiry sites",
    shot: "catalog",
    images: [
      { src: "/shots/apsl/01-home.png", alt: "APSL Solutions homepage — survey equipment catalogue" },
      { src: "/shots/apsl/02-admin-products.png", alt: "Admin catalogue of 32 survey products" },
      { src: "/shots/apsl/03-edit-product.png", alt: "Product editor with price-on-request and images" },
      { src: "/shots/apsl/06-enquiries.png", alt: "Enquiry inbox, each message carrying its source product" },
    ],
    desc: "A geospatial survey-equipment catalogue and enquiry website, plus client websites for Globstay and Anantara Agri Forest.",
    stack: ["Svelte", "Go", "PostgreSQL"],
    live: LINKS.apsl,
    note: "Client project, link on request",
  },
  {
    id: "face",
    name: "Face Recognition Application",
    tag: "lab",
    role: "Computer vision",
    shot: "face",
    desc: "Image and live-camera face detection and recognition workflows built on OpenCV, with image preprocessing for more stable matches.",
    stack: ["Python", "OpenCV"],
    live: LINKS.faceRepo,
    note: "Personal project",
  },
  {
    id: "marg",
    name: "Marg — Accessible Navigation Aid",
    tag: "lab",
    role: "Assistive hardware concept",
    shot: "nav",
    desc: "An assistive navigation concept that helps people with disabilities identify accessible routes, pairing Python with an ESP32 board.",
    stack: ["Python", "ESP32"],
    live: LINKS.margRepo,
    note: "Personal project",
  },
];

export const EDUCATION = [
  {
    h: "B.Tech, Electronics & Communication Engineering",
    sub: "Dr. Shakuntala Misra National Rehabilitation University, Lucknow",
    facts: [["Years", "2020 – 2024"], ["CGPA", "8.17"]],
  },
  {
    h: "School",
    sub: "Sri NLK Vidya Mandir Inter College, Kanpur",
    facts: [["Intermediate", "76%"], ["High school", "85.33%"]],
  },
];

/* Resume files live in /public/resume — swap the PDFs there to update them. */
export const RESUMES = [
  { key: "ai", label: "AI Developer", file: "/resume/Rishabh_Jaiswal_AI_Developer.pdf" },
  { key: "full", label: "Full-Stack", file: "/resume/Rishabh_Jaiswal_Full_Stack_Developer.pdf" },
  { key: "backend", label: "Python Backend", file: "/resume/Rishabh_Jaiswal_Python_Backend_Developer.pdf" },
];

export const GITHUB_USER = "rishabh18801";

/* Self-assessed levels, shown as animated bars. Edit the numbers freely —
   they are your own rating, not a measurement. */
export const SKILL_BARS = {
  ai: [
    { n: "Claude API & agent design", v: 90 },
    { n: "Python", v: 90 },
    { n: "FastAPI", v: 88 },
    { n: "MCP / MCP SDK", v: 82 },
    { n: "PostgreSQL", v: 85 },
    { n: "Redis & queues", v: 80 },
  ],
  full: [
    { n: "React & Next.js", v: 88 },
    { n: "Tailwind CSS", v: 85 },
    { n: "Go (Gin, GORM)", v: 78 },
    { n: "Node.js", v: 80 },
    { n: "React Native / Expo", v: 72 },
    { n: "PostgreSQL & MongoDB", v: 85 },
  ],
  backend: [
    { n: "FastAPI & REST design", v: 90 },
    { n: "PostgreSQL & query tuning", v: 85 },
    { n: "Redis, RQ, WebSockets", v: 82 },
    { n: "Go (Gin, GORM)", v: 78 },
    { n: "Auth: JWT, RBAC, Casbin", v: 84 },
    { n: "Docker & GitHub Actions", v: 80 },
  ],
};
