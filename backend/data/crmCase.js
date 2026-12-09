/* Case study for the AGF Lead Portal, the CRM behind the "AI-Powered Lead
   Management CRM" project card. Screenshots are from the running product.
   Each entry: the image, what the screen is, and what it was built to solve. */

export const CRM_META = {
  name: "AGF Lead Portal",
  tagline: "An enterprise lead management CRM with Claude agents built in",
  summary:
    "One portal for 120 sales people and about 3,100 live leads. A pipeline worked by phone and WhatsApp, a Claude-powered assistant that answers questions about that pipeline, an MCP server that opens the same data to outside AI tools, and an audit trail under all of it.",
  stack: ["Python FastAPI", "Next.js", "PostgreSQL", "Redis", "RQ", "Claude API", "MCP SDK", "WhatsApp Cloud API", "Docker", "GitHub Actions"],
  facts: [
    ["Scale", "~3,100 leads · 100–150 new a day · 120 users across 7 roles"],
    ["AI", "Leads, Sales and Follow-up agents, plus a reserved-quota backup agent"],
    ["Saving", "~40% fewer LLM tokens from database-first routing"],
    ["Ops", "Docker Compose, GitHub Actions, Hostinger VPS"],
  ],
};

export const CRM_SECTIONS = [
  {
    id: "day-to-day",
    n: "01",
    title: "The day-to-day pipeline",
    intro:
      "What a manager and a caller need in the first two clicks. Where the pipeline stands, which leads have gone cold, and what to do on the next call.",
    shots: [
      {
        src: "/shots/crm/02-dashboard.png",
        w: 1902,
        h: 870,
        title: "Dashboard",
        alt: "CRM dashboard with per-user stage totals and three worklists",
        blurb:
          "Per-person totals across every stage, above three worklists: leads never contacted, oldest first, overdue follow-ups, and site visits that have not happened yet. Each row carries the owner and the due time.",
      },
      {
        src: "/shots/crm/05-leads-list.png",
        w: 1897,
        h: 866,
        title: "Leads",
        alt: "Lead list with source, stage and project filters",
        blurb:
          "3,142 leads, 36 of them today. Source, stage, project and date filters narrow the same result set together, and that set switches between list and board. Each row shows its assignee with a role chip and its stage as a coloured pill.",
      },
      {
        src: "/shots/crm/01-leads-board.png",
        w: 1893,
        h: 856,
        title: "Board view",
        alt: "Kanban board of lead stages with per-column counts",
        blurb:
          "The same pipeline as a board. Stages are chosen per view, three of ten here, and each column keeps its own count and scroll, so a column holding 1,836 leads does not swamp the others. Cards show the source project, the owner and whether the next action is late.",
      },
      {
        src: "/shots/crm/20-lead-card.png",
        w: 525,
        h: 852,
        title: "After the call",
        alt: "Lead quick card with call, WhatsApp, stage change, reminder and remark",
        blurb:
          "What a caller touches after a call: dial or WhatsApp, move the stage, set a reminder for one hour, tomorrow 10 AM or a chosen date, and leave a remark. One panel and one Save.",
        narrow: true,
      },
      {
        src: "/shots/crm/06-followups.png",
        w: 1900,
        h: 867,
        title: "Follow-ups",
        alt: "Follow-up queues split into overdue, due today and upcoming",
        blurb:
          "Overdue, due today and upcoming, with a Start calling mode that walks the queue. Call and WhatsApp sit side by side on every row. The right panel lists the day's closed work with the stage, the remark and who wrote it.",
      },
    ],
  },
  {
    id: "assistant",
    n: "02",
    title: "The Claude assistant",
    intro:
      "Three specialised agents over the same database, a backup agent holding reserved tokens, and a router that keeps routine questions off the model.",
    shots: [
      {
        src: "/shots/crm/03-ai-assistant.png",
        w: 1898,
        h: 870,
        title: "Ask AI",
        alt: "AI assistant panel with Leads, Follow-ups and Sales tabs",
        blurb:
          "A tab per agent: Leads, Follow-ups and Sales. Quick actions cover the daily questions, which are today's arrivals, pipeline health, which prospects to prioritise and what has gone silent. The panel shows any change for approval before saving it.",
      },
      {
        src: "/shots/crm/04-ai-history.png",
        w: 1905,
        h: 871,
        title: "Past chats",
        alt: "Saved AI conversations grouped by date with question counts",
        blurb:
          "Conversations are kept per agent with their date and question count, so an analysis can be reopened instead of re-asked. One thread here ran eight questions over eleven days. The backup agent picks up this stored context when a primary agent runs out of tokens mid-conversation.",
      },
      {
        src: "/shots/crm/11-llm-providers.png",
        w: 1917,
        h: 862,
        title: "LLM providers",
        alt: "Workspace model providers with health status and a test button",
        blurb:
          "Model vendors are configured per workspace with their own credentials, a health check and a test call. Agents point at a provider instead of a hard-coded key, which is what makes failover work: the backup agent draws on a separate allocation.",
      },
      {
        src: "/shots/crm/12-mcp-access.png",
        w: 1897,
        h: 873,
        title: "MCP access",
        alt: "MCP endpoint, keys and the log of every call made through them",
        blurb:
          "The MCP server, exposed over HTTP so the CRM can be reached from Claude, ChatGPT or an agent builder. A key acts as a chosen CRM user and inherits that user's permissions. Phone numbers and email addresses are never sent out. Every lookup and change is written to the log underneath, 1,923 calls on the key shown.",
      },
    ],
  },
  {
    id: "intake",
    n: "03",
    title: "Getting leads in, and keeping them clean",
    intro:
      "Leads arrive from ad forms, spreadsheets and WhatsApp. Each one has to land once, with an owner.",
    shots: [
      {
        src: "/shots/crm/07-imports.png",
        w: 1897,
        h: 867,
        title: "Imports",
        alt: "Import history showing rows read against leads created",
        blurb:
          "Spreadsheet imports with the outcome per file: rows read against leads created, and how many are waiting, held or failed. A file that produced 555 rows and zero leads shows up as clearly as one that worked.",
      },
      {
        src: "/shots/crm/08-duplicates.png",
        w: 1901,
        h: 867,
        title: "Duplicates",
        alt: "Pending duplicate leads with the record each one collides with",
        blurb:
          "Incoming leads are matched against existing records and held for review instead of being merged automatically. Each row names who added it, the source, the existing lead it collides with, and who owns that one.",
      },
      {
        src: "/shots/crm/15-distribution.png",
        w: 1917,
        h: 870,
        title: "Lead routes",
        alt: "Distribution rules per project and source, running or paused",
        blurb:
          "A route per project and source, each running or paused, with lifetime and today's counts. A Facebook form or a WhatsApp number is bound here to a project and to the rule that decides who receives its leads.",
      },
      {
        src: "/shots/crm/17-integrations.png",
        w: 1898,
        h: 852,
        title: "Meta lead ads",
        alt: "Facebook Lead Ads integration settings with callback URLs",
        blurb:
          "Facebook and Instagram lead forms arrive directly, with no Pabbly or Zapier in between. The screen supplies the three values the Meta app asks for: OAuth redirect URI, webhook callback and verify token.",
      },
      {
        src: "/shots/crm/16-automations.png",
        w: 1900,
        h: 867,
        title: "Automations",
        alt: "Workflow canvas with a trigger step and a distribution step",
        blurb:
          "A canvas for what happens after a lead lands: a trigger, then steps such as team distribution. Workflows can be paused, each step shows how many leads passed through it, and an analytics tab covers the whole flow.",
      },
    ],
  },
  {
    id: "reach",
    n: "04",
    title: "Reaching the customer, and knowing what happened next",
    intro:
      "WhatsApp is the channel customers read, so it gets its own surfaces, including tracking for a brochure after it is forwarded.",
    shots: [
      {
        src: "/shots/crm/09-inbox.png",
        w: 1901,
        h: 867,
        title: "Inbox",
        alt: "WhatsApp alert threads per agent with delivery and read receipts",
        blurb:
          "Every WhatsApp alert the system sends, by recipient, with delivery and read receipts. 42 sent and 42 delivered on this day. New-lead cards carry the source, budget note and remark. The footer states the platform limit: replies open only when the agent writes in, and a free-form message is possible only within 24 hours of their last one.",
      },
      {
        src: "/shots/crm/19-document-tracking.png",
        w: 1897,
        h: 868,
        title: "Document tracking",
        alt: "Brochure tracking showing opens, time viewed and forwarding chain",
        blurb:
          "A shared brochure stays measurable after it is sent: 21 opens, 9m 45s of viewing across 5 devices. The table separates the lead's own opens from forwards, with who forwarded it, the device and OS, the first open and the time viewed. Per document it also records how often it was opened and which page was viewed longest.",
      },
    ],
  },
  {
    id: "oversight",
    n: "05",
    title: "Proof of what happened",
    intro:
      "Reporting and an audit trail. At 120 users the common question is who touched a record and when.",
    shots: [
      {
        src: "/shots/crm/10-report.png",
        w: 1896,
        h: 870,
        title: "Report",
        alt: "Stage totals and a per-user performance table with CSV export",
        blurb:
          "Stage totals across the whole base, then a row per user and profile with the total, today's count, and a column for every stage through to booked, sold and junk. Filter by project and date range, and export as CSV.",
      },
      {
        src: "/shots/crm/18-logs.png",
        w: 1896,
        h: 867,
        title: "Logs",
        alt: "Read-only activity, assignment, system audit and AI logs",
        blurb:
          "Four read-only logs: lead activity, assignment, system audit and AI. Entries are written as sentences, covering status changes, remarks, documents opened and WhatsApp alerts sent, with timing such as first contact eight minutes after the lead arrived. Nothing here can be edited.",
      },
    ],
  },
  {
    id: "access",
    n: "06",
    title: "Who sees what",
    intro:
      "Seven roles over one dataset, with limits on the destructive actions.",
    shots: [
      {
        src: "/shots/crm/13-users.png",
        w: 1901,
        h: 865,
        title: "Users",
        alt: "User directory filtered by profile with coordinator and status",
        blurb:
          "120 users across seven profiles, each with an ID, a role and the coordinator they report to. Deleted users move to their own list instead of being erased, because their leads and remarks still need an author.",
      },
      {
        src: "/shots/crm/14-permissions.png",
        w: 1902,
        h: 870,
        title: "Profiles & permissions",
        alt: "Role editor with permissions, data scope, field access and login rules",
        blurb:
          "A role carries five things: what it can do, which records it sees, which fields it sees, which screens appear, and its login rules. Permissions are per module and per action, with the limits written beside them. Delete is soft and goes to a recycle bin, and export applies a row cap and phone masking.",
      },
    ],
  },
];

export const CRM_SHOT_COUNT = CRM_SECTIONS.reduce((n, s) => n + s.shots.length, 0);
