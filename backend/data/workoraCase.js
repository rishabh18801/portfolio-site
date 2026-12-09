/* The Workora screens, grouped the way the product is used.
   Contact details, salary figures and the internal hostname are blurred in
   the PNGs themselves. See README. */

export const WORKORA_SECTIONS = [
  {
    id: "hr",
    n: "01",
    title: "The HR core",
    intro:
      "Everything else reads from the employee record. One directory, one department tree, one onboarding form.",
    shots: [
      {
        src: "/shots/workora/02-hr-dashboard.png", w: 1916, h: 868,
        title: "HR dashboard",
        alt: "Workora HR dashboard with headcount, leave and attendance tiles",
        blurb:
          "Headcount, active employees, who is on leave and how many departments exist. Below those, pending leave requests, payroll processed and present today. Each tile links into its module.",
      },
      {
        src: "/shots/workora/03-dashboard-lower.png", w: 1912, h: 870,
        title: "Recent joiners, departments, quick actions",
        alt: "Recent employees list, department distribution bars and quick action cards",
        blurb:
          "The newest employees with their department, a distribution bar per department, and four quick actions: add employee, mark attendance, approve leave, run payroll.",
      },
      {
        src: "/shots/workora/04-employees.png", w: 1917, h: 866,
        title: "Employee directory",
        alt: "Employee table with ID, department, designation, status and join date",
        blurb:
          "Searchable by name, email or employee ID, filterable by department and status. The system issues the employee ID, which is what the attendance device and payroll both point at.",
      },
      {
        src: "/shots/workora/05-add-employee.png", w: 1917, h: 867,
        title: "Onboarding",
        alt: "Add Employee form with auto-generated ID, photo upload and basic information",
        blurb:
          "A stepped form: photo, then basic information with the employee ID already generated. The biometric ID field links the record to the attendance hardware and is captured here.",
      },
      {
        src: "/shots/workora/06-organisation.png", w: 1917, h: 871,
        title: "Departments",
        alt: "Department cards with codes, headcount and department heads",
        blurb:
          "Each department has a code, a colour, a head and a live headcount. The colour carries through to the attendance calendar and the reports.",
      },
    ],
  },
  {
    id: "time",
    n: "02",
    title: "Time, leave and pay",
    intro:
      "The chain from a punch to a payslip. Each step has its own screen, so a wrong payroll figure can be traced back a step at a time.",
    shots: [
      {
        src: "/shots/workora/07-attendance.png", w: 1916, h: 866,
        title: "Attendance calendar",
        alt: "Monthly attendance calendar with per-day statuses and check in/out buttons",
        blurb:
          "A month per view. Each day lists who was present, absent, late or missed a punch, with a count and a +N more when the team outgrows the cell. Check in and check out sit in the header.",
      },
      {
        src: "/shots/workora/08-leave.png", w: 1916, h: 867,
        title: "Leave management",
        alt: "Leave overview with pending requests, approvals and department-wise breakdown",
        blurb:
          "Pending, approved this month, on leave today and total requests, with tabs for requests, leave types, balances and short leave. A department-wise bar shows whether absences are concentrated in one team.",
      },
      {
        src: "/shots/workora/09-payroll.png", w: 1917, h: 867,
        title: "Payroll",
        alt: "Payroll records with gross, deductions, net pay and draft status",
        blurb:
          "Salary structures on one tab, generated payroll records on the other. A record stays a draft until it is processed, so gross, deductions and net can be checked against attendance first. Figures and the employee name are blurred here.",
      },
      {
        src: "/shots/workora/10-reports.png", w: 1917, h: 867,
        title: "Reports and analytics",
        alt: "Reports overview with headcount, attendance, leave and payroll summaries",
        blurb:
          "One tab per report: employee, attendance, leave and payroll, over a shared overview. Department distribution and the approved/pending leave split sit on the first screen. All of it exports.",
      },
    ],
  },
  {
    id: "tasks",
    n: "03",
    title: "Projects and task management",
    intro:
      "The same work in three views, plus a per-person completion report.",
    shots: [
      {
        src: "/shots/workora/11-projects.png", w: 1917, h: 867,
        title: "Projects",
        alt: "Project cards with task counts, completion bars, expiry and members",
        blurb:
          "25 projects, each with a task count, completion bar, overdue count and members. A project can carry a linked quotation and an expiry date, which ties delivery to billing.",
      },
      {
        src: "/shots/workora/12-task-board.png", w: 1917, h: 866,
        title: "Task board",
        alt: "Kanban board with pending, to do, in progress, in review and completed columns",
        blurb:
          "Drag-to-update kanban with six states, including blocked and archived. Cards show priority, category, assignee and days overdue. The header keeps a running count of everything overdue.",
      },
      {
        src: "/shots/workora/13-task-list.png", w: 1917, h: 867,
        title: "Task list",
        alt: "Task table with status, priority, assignees, creator and due date",
        blurb:
          "The same tasks as rows, filtered by status, priority and team member, and exportable. The assignee cell shows when that person last logged in.",
      },
      {
        src: "/shots/workora/14-task-reports.png", w: 1917, h: 861,
        title: "Task reports",
        alt: "Per-person task completion table with state counts and completion rate",
        blurb:
          "A row per person: total tasks, the count in each state, and a completion rate. The state counts sit beside the rate so a low number can be read against how many tasks are blocked.",
      },
    ],
  },
  {
    id: "erp",
    n: "04",
    title: "The ERP side: clients, quotes and invoices",
    intro:
      "The second half of the platform. Clients, what was quoted, what was invoiced, and which plans are about to lapse.",
    shots: [
      {
        src: "/shots/workora/15-erp-dashboard.png", w: 1910, h: 873,
        title: "ERP dashboard",
        alt: "ERP overview with an expired plan banner and client and partner counts",
        blurb:
          "Clients, active plans, plans expiring within ten days and plans at critical. Anything already expired gets a banner at the top with a Renew Now button on it.",
      },
      {
        src: "/shots/workora/16-erp-clients.png", w: 1917, h: 867,
        title: "Clients at a glance",
        alt: "Client cards showing contact, GST, location, website and assigned partner",
        blurb:
          "Each card carries contact details, GST number, location, website and the partner who brought the client in. Contact details and GST are blurred here.",
      },
      {
        src: "/shots/workora/17-erp-partners.png", w: 1916, h: 866,
        title: "Partners",
        alt: "Channel partner and affiliate cards below the client list",
        blurb:
          "Partners are typed as channel partner or affiliate and carry their own company, GST and contact. Every client card names its partner, so attribution is a database join.",
      },
      {
        src: "/shots/workora/22-clients.png", w: 1917, h: 866,
        title: "Client directory",
        alt: "Full client directory with search and view, edit and delete actions",
        blurb:
          "The full directory behind the dashboard summary. Search covers name, company, email, phone and location. View, edit and delete per card, plus a CSV export.",
      },
      {
        src: "/shots/workora/23-partners.png", w: 1917, h: 870,
        title: "Partner directory",
        alt: "Partner directory with channel partner and affiliate badges",
        blurb:
          "The same surface for partners, with the type badge carried through. Clients and partners share one search, because people look for a name without remembering which list it is on.",
      },
      {
        src: "/shots/workora/19-quotations.png", w: 1917, h: 870,
        title: "Quotations",
        alt: "Quotation list with number, date, client, grand total and remaining",
        blurb:
          "Quotations numbered per year, with a grand total and the outstanding amount in red. Each row can view, edit, download the PDF, email it or send it on WhatsApp.",
      },
      {
        src: "/shots/workora/20-quotation-detail.png", w: 1917, h: 870,
        title: "A quotation, rendered",
        alt: "Rendered quotation document with branding, HSN codes and line items",
        blurb:
          "The branded document, with an HSN code against each line of service as an Indian GST document requires. The PDF, the email attachment and the WhatsApp message all use this render.",
      },
      {
        src: "/shots/workora/21-new-invoice.png", w: 1917, h: 867,
        title: "New invoice",
        alt: "Invoice form with project and client pickers that auto-fill billing details",
        blurb:
          "Picking a project and a saved client fills the billing block. The invoice number is pre-allocated and the client phone field is labelled WhatsApp, which is where the finished document goes.",
      },
      {
        src: "/shots/workora/18-proposals.png", w: 1917, h: 863,
        title: "Proposals",
        alt: "Empty proposals screen with a create call to action",
        blurb:
          "Proposals sit upstream of quotations. Shown empty, with the one button that creates the first record.",
      },
    ],
  },
  {
    id: "ops",
    n: "05",
    title: "Field work, access and the hardware join",
    intro:
      "The parts for staff who are not at desks, and the settings that let one deployment serve several companies.",
    shots: [
      {
        src: "/shots/workora/25-on-duty.png", w: 1917, h: 865,
        title: "On-duty tracking",
        alt: "On-duty tracking with active, pending approval and completed filters",
        blurb:
          "Field staff raise an on-duty request, a manager approves it, and the session is tracked until it closes. Without it, a salesperson at a client site is marked absent.",
      },
      {
        src: "/shots/workora/24-announcements.png", w: 1915, h: 862,
        title: "Announcements",
        alt: "Company announcements with priority levels and pinning",
        blurb:
          "Company-wide posts with four priority levels and pinning, counted by urgency at the top.",
      },
      {
        src: "/shots/workora/26-user-management.png", w: 1917, h: 865,
        title: "Users and access",
        alt: "User list with role dropdown, per-module access chips and last login",
        blurb:
          "Three access levels: admin, manager and employee, set inline. Chips show whether a user reaches ERP and Tasks. Last login sits in the same row as the controls that change it.",
      },
      {
        src: "/shots/workora/27-third-party-api.png", w: 1917, h: 867,
        title: "Biometric device integration",
        alt: "Third-party API configuration for biometric attendance data",
        blurb:
          "Workora exposes an endpoint the biometric device posts to, and can forward the same payload to another system in parallel. Method, auth type, content type and format are configurable, because attendance vendors differ. The hostname is blurred.",
      },
      {
        src: "/shots/workora/01-settings.png", w: 1916, h: 868,
        title: "Settings",
        alt: "Company settings with info, working hours, holidays, notifications and security",
        blurb:
          "Company identity, working hours, the holiday calendar, notification rules and security. Working hours and holidays feed attendance directly, so they are stored per company instead of fixed in code.",
      },
    ],
  },
];

export const WORKORA_SHOT_COUNT = WORKORA_SECTIONS.reduce((n, s) => n + s.shots.length, 0);
