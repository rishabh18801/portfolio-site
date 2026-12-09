import { WORKORA_SECTIONS, WORKORA_SHOT_COUNT } from "./workoraCase";
import { PLOTS91_SECTIONS, PLOTS91_SHOT_COUNT } from "./plots91Case";

/* Per-project detail pages (/projects/[id]).
   Each entry holds a longer write-up than the card, the facts worth stating,
   what the build involved, and full-size screenshots with captions.
   The AI CRM has its own longer case study at /projects/ai-crm. */

export const DETAILS = {
  plots91: {
    tagline: "A land marketplace where the map is the product",
    overview:
      "Dholera SIR is a planned industrial city, and buying land there means reading a land-use plan before reading a price. 91plots puts both on one screen: developer-parcel boundaries drawn over the DSIRDA plan, switchable against satellite and street basemaps, with filters for budget, zone and sale stage.",
    facts: [
      ["Role", "Full-stack: Go backend, Next.js front end, React Native app"],
      ["Surface", "Public marketplace + internal back-office CRM"],
      ["Authorisation", "Casbin policies, creator hierarchy, developer-scoped data"],
      ["Status", "Live at 91plots.com"],
    ],
    highlights: [
      {
        h: "The parcel map",
        p: "Developer parcels are drawn as boundaries over the DSIRDA land-use plan, so a buyer can see whether a plot sits in a residential, commercial or industrial zone before enquiring. Satellite, street and plan basemaps toggle under the same geometry.",
      },
      {
        h: "Filters that stack",
        p: "Budget, area, sale stage and resale status narrow the same result set together. Shortlisted plots can be compared side by side, with driving directions and distances to landmarks.",
      },
      {
        h: "A back-office that matches the business",
        p: "Leads, customers, plots, developers, bookings, payments, brokers and site visits, each with its own lifecycle. Casbin enforces authorisation server-side: a developer sees their own inventory and a creator sees the hierarchy under them.",
      },
      {
        h: "One API, three clients",
        p: "The Go/Gin service backs the marketplace, the admin CRM and a React Native app, which keeps the business rules in one place.",
      },
    ],
    sections: PLOTS91_SECTIONS,
    shotCount: PLOTS91_SHOT_COUNT,
    gallery: [],
  },

  misha: {
    tagline: "A décor storefront with its admin panel in the same codebase",
    overview:
      "House of Misha sells home décor. The storefront has to present a product well and the back office has to keep orders, refunds and coupons straight. Both halves share one codebase: a Next.js front end over a Node API, with Razorpay for payments and Redis for carts and sessions.",
    facts: [
      ["Role", "Full-stack: storefront, admin panel and payment flows"],
      ["Payments", "Razorpay, including refund and cancellation tracking"],
      ["Stack", "Next.js · Node.js · MongoDB · Redis"],
      ["Status", "Live at houseofmisha.com"],
    ],
    highlights: [
      {
        h: "Browsing that narrows quickly",
        p: "Collections, search, and filters by material, colour, price and style. A wishlist and saved addresses put a returning customer two clicks from checkout.",
      },
      {
        h: "Checkout and after checkout",
        p: "Razorpay payment flows and order history, with refunds and cancellations tracked as their own states so support can answer a payment question without opening the Razorpay dashboard.",
      },
      {
        h: "Admin tools",
        p: "Products, orders and coupons are managed in the same app. Coupon rules and order status changes reach the storefront immediately.",
      },
    ],
    gallery: [
      {
        src: "/shots/misha-live-home.png",
        w: 1440,
        h: 900,
        title: "Live homepage",
        alt: "House of Misha homepage — Timeless Décor For Modern Living",
        blurb: "The site as it runs today at houseofmisha.com.",
      },
      {
        src: "/shots/misha-shop.png",
        w: 1440,
        h: 1800,
        title: "Shop",
        alt: "Shop all pieces — filters by material, colour, price and style",
        blurb: "The catalogue with its filter rail. Material, colour, price and style narrow the same grid.",
      },
      {
        src: "/shots/misha-product.png",
        w: 1440,
        h: 1800,
        title: "Product page",
        alt: "Product detail page",
        blurb: "Gallery, specification and add-to-cart, with wishlist beside it.",
      },
      {
        src: "/shots/misha-cart.png",
        w: 1440,
        h: 1800,
        title: "Cart and checkout",
        alt: "Cart and checkout",
        blurb: "Cart, saved addresses and the Razorpay handoff.",
      },
      {
        src: "/shots/misha-home.png",
        w: 1440,
        h: 1800,
        title: "Storefront home, full page",
        alt: "House of Misha storefront homepage",
        blurb: "The whole homepage in one frame: collections, featured pieces and the founder's note.",
      },
    ],
  },

  agf: {
    tagline: "The corporate site in front of the CRM",
    overview:
      "agfgroupindia.com is the public site for the business whose sales floor runs on the Lead Portal. Project pages, an admin panel so marketing can change copy and imagery without a deploy, SEO groundwork, and enquiry forms that land in the CRM.",
    facts: [
      ["Role", "Front end, admin panel and backend workflows"],
      ["Stack", "Svelte · Go"],
      ["Connected to", "The AGF Lead Portal. Enquiries arrive as leads"],
      ["Status", "Live at agfgroupindia.com"],
    ],
    highlights: [
      {
        h: "Project pages",
        p: "Each real-estate project gets its own page with imagery, location, plan and enquiry form, all editable from the admin panel.",
      },
      {
        h: "Enquiries become leads",
        p: "A form submission enters the CRM through the same intake path as a Meta lead ad, with a source attached so the routing rules can act on it.",
      },
      {
        h: "SEO groundwork",
        p: "Server-rendered pages, structured metadata and clean URLs per project. Organic search is the cheapest lead source for this business.",
      },
    ],
    gallery: [
      {
        src: "/shots/agf/01-home.png",
        w: 1920,
        h: 880,
        title: "Homepage",
        alt: "AGF Group homepage — rotating hero over the portfolio and headline figures",
        blurb:
          "The hero rotates through the portfolio, each slide with its own photography and headline, over the four figures the business leads with. Explore Properties and Schedule Site Visit both start an enquiry.",
      },
      {
        src: "/shots/agf/02-nextgen-village.png",
        w: 1920,
        h: 880,
        title: "A project page: NextGen Village",
        alt: "NextGen Village project page with total, plot and road area figures",
        blurb:
          "Every project page is one template filled from the admin panel: portfolio and location as an eyebrow, the development's name, and three area figures for total, plot and road. Book Site Visit and Enquire Now both bind to this project as the lead source.",
      },
      {
        src: "/shots/agf/03-vedic-village.png",
        w: 1920,
        h: 880,
        title: "The same template, a different project",
        alt: "Vedic Village project page using the same layout and figures",
        blurb:
          "Vedic Village on the same layout. Marketing adds a development, uploads its imagery and enters its figures, and the page exists without a deploy.",
      },
      {
        src: "/shots/agf/04-about.png",
        w: 1920,
        h: 880,
        title: "About",
        alt: "AGF Group about page with positioning and a milestones timeline",
        blurb:
          "Positioning above, then a milestones timeline. Editorial pages use the same content model as the project pages, so copy changes here do not need an engineer.",
      },
      {
        src: "/shots/agf/05-channel-partner.png",
        w: 1920,
        h: 880,
        title: "Channel partner",
        alt: "Channel partner programme page with join and brochure actions",
        blurb:
          "Channel partners get a separate intake path with their own form and brochure download. A broker signing up and a buyer enquiring are different lead types, and the CRM separates them at the source.",
      },
      {
        src: "/shots/agf/06-contact.png",
        w: 1920,
        h: 880,
        title: "Contact",
        alt: "AGF Group contact page with office details and a meeting form",
        blurb:
          "Office details beside a Schedule a Meeting form. Submissions land in the AGF Lead Portal as leads with their source attached.",
      },
    ],
  },

  apsl: {
    tagline: "A survey-equipment catalogue, and the sites around it",
    overview:
      "APSL sells geospatial survey equipment, which buyers compare on long specification sheets before calling. The site is a catalogue built for that comparison, with an enquiry path on every item. Two further client sites, Globstay and Anantara Agri Forest, were built on the same foundation.",
    facts: [
      ["Role", "Front end and backend"],
      ["Stack", "Svelte · Go · PostgreSQL"],
      ["Also delivered", "Globstay and Anantara Agri Forest sites"],
      ["Status", "Live at apslsolutions.com"],
    ],
    highlights: [
      {
        h: "Catalogue over brochure",
        p: "Products are structured records with specification fields instead of PDF attachments, so categories, search and comparison work on them.",
      },
      {
        h: "Enquiry on every item",
        p: "The enquiry form carries the product it came from, so the sales reply can be about that instrument.",
      },
      {
        h: "Reused for two more clients",
        p: "The same Svelte/Go setup was adapted for Globstay and Anantara Agri Forest, which kept the second and third builds short.",
      },
    ],
    gallery: [
      {
        src: "/shots/apsl/01-home.png", w: 1897, h: 863,
        title: "Homepage",
        alt: "APSL Solutions homepage — Measure the world with precision",
        blurb:
          "The live site. A category switcher sits on the hero for GNSS receivers, total stations, survey drones and survey software, so the first click goes into the catalogue.",
      },
      {
        src: "/shots/apsl/02-admin-products.png", w: 1896, h: 867,
        title: "Products, in the admin panel",
        alt: "Admin product list with category, price, image count and actions",
        blurb:
          "32 products, filterable by name or category, each showing its public slug, price state and image count. The star marks the products featured on the homepage, which is set here, not in code.",
      },
      {
        src: "/shots/apsl/03-edit-product.png", w: 1238, h: 761,
        title: "Editing a product",
        alt: "Product editor with category, brand, descriptions, price and images",
        blurb:
          "Name, category, brand, a short description for listings and a markdown description for the product page. An empty price renders as 'price on request', which is how most survey instruments are sold. New categories are created inline, and the first image becomes the main photo.",
      },
      {
        src: "/shots/apsl/04-admin-blog.png", w: 1916, h: 867,
        title: "Blog",
        alt: "Blog admin with an empty state and an add-post action",
        blurb:
          "A blog the client writes themselves, aimed at the long-tail search terms a catalogue page will not rank for. Shown empty, with the one button that creates the first post.",
      },
      {
        src: "/shots/apsl/05-hero-slides.png", w: 1701, h: 545,
        title: "Hero slides",
        alt: "Hero slide manager explaining the built-in fallback slides",
        blurb:
          "Background images and copy for the homepage slideshow. With no slides configured the site falls back to four built-in ones, so deleting a slide cannot leave the homepage empty.",
      },
      {
        src: "/shots/apsl/06-enquiries.png", w: 1753, h: 821,
        title: "Enquiries",
        alt: "Enquiry inbox showing a product enquiry with its source product",
        blurb:
          "Messages from the contact and quote forms, each carrying the product it came from with its brand, category and listed price. The customer's name, phone and email are blurred here.",
      },
    ],
  },

  workora: {
    tagline: "Eight modules, one login, 48+ client companies",
    overview:
      "Workora covers what a small company usually buys four products for: HR, attendance, task management, payroll, ERP and client CRM behind one login, with three levels of role-based access for owner, manager and employee.",
    facts: [
      ["Role", "Full-stack across the module set"],
      ["Reach", "8+ modules, 48+ client companies"],
      ["Access model", "Three-level role-based access control"],
      ["Stack", "Next.js · Node.js · MongoDB · Redis"],
    ],
    highlights: [
      {
        h: "Modules that share one dataset",
        p: "Attendance feeds payroll, tasks feed performance, and the client CRM shares the same people directory, so an employee record exists once.",
      },
      {
        h: "Three-level access",
        p: "Owner, manager and employee see progressively narrower slices of the same screens, so one deployment serves 48 companies without separate builds.",
      },
      {
        h: "GST invoicing",
        p: "Invoices are generated with GST handled correctly for Indian clients, including the tax breakdown on the document itself.",
      },
      {
        h: "Live signal",
        p: "Real-time alerts, dashboards and activity feeds, so an owner can read the day without asking for a status update.",
      },
    ],
    sections: WORKORA_SECTIONS,
    shotCount: WORKORA_SHOT_COUNT,
    gallery: [],
  },

  router: {
    tagline: "A database-first router in front of the CRM assistant",
    overview:
      "Most questions put to the AGF CRM assistant are lookups, not reasoning tasks. How many leads came in today, who owns lead 7433, what is overdue: all of those are SQL. The router classifies each request and answers the operational ones from PostgreSQL, sending only analytical questions to Claude. LLM token usage fell by about 40% with no change in answer quality.",
    facts: [
      ["Role", "Design and implementation"],
      ["Result", "~40% fewer LLM tokens"],
      ["Stack", "Python · PostgreSQL · Claude API"],
      ["Status", "Internal service inside the AGF Lead Portal"],
    ],
    highlights: [
      {
        h: "Classify, then route",
        p: "Each request is sorted into operational or analytical before anything is sent. Operational requests resolve against the database with a parameterised query. Analytical ones go to the model with only the context they need.",
      },
      {
        h: "Accuracy as well as cost",
        p: "A database answer is exact, so routing lookups away from the model improved precision at the same time as it cut cost.",
      },
      {
        h: "It funds the failover budget",
        p: "Spending fewer tokens on routine traffic leaves a reserved allocation for the backup agent, which takes over when a primary agent runs out mid-conversation.",
      },
    ],
    gallery: [],
  },

  mcp: {
    tagline: "The CRM, opened to any AI client that speaks MCP",
    overview:
      "A Python MCP server built on the MCP SDK, exposing the CRM over HTTP so Claude, ChatGPT or an agent builder can read and act on the same data as the portal. Each key acts as a chosen CRM user and inherits that user's permissions. Phone numbers and email addresses are never sent out.",
    facts: [
      ["Role", "Design and implementation"],
      ["Protocol", "Model Context Protocol, Python MCP SDK"],
      ["Access", "Per-key, bound to a CRM user's own permissions"],
      ["Status", "Internal service inside the AGF Lead Portal"],
    ],
    highlights: [
      {
        h: "Permissions come from the CRM",
        p: "A key has no access rules of its own. It acts as a named CRM user and inherits that user's role, so what an integration can see is already defined in the CRM.",
      },
      {
        h: "Contact details are stripped",
        p: "Phone numbers and email addresses are removed from every response, so opening the CRM to an outside tool does not expose the contact list.",
      },
      {
        h: "Everything is logged",
        p: "Every lookup and change made through a key is written to a call log attached to that key. The busiest one has close to 2,000 calls.",
      },
    ],
    gallery: [
      {
        src: "/shots/crm/12-mcp-access.png",
        w: 1897,
        h: 873,
        title: "MCP access in the portal",
        alt: "MCP endpoint, keys and the log of every call made through them",
        blurb:
          "The endpoint, the keys and the call log beneath them. Each key names the CRM user it acts as.",
      },
    ],
  },

  face: {
    tagline: "Detection and recognition, on a file or a live camera",
    overview:
      "A computer-vision project built on OpenCV covering both halves of the problem: detecting faces in an image or camera stream, and recognising which known face it is. Most of the work was preprocessing, since match stability depends on the frames reaching the matcher.",
    facts: [
      ["Role", "Personal project"],
      ["Stack", "Python · OpenCV"],
      ["Inputs", "Still images and live camera stream"],
    ],
    highlights: [
      {
        h: "Two pipelines, one codebase",
        p: "A still-image path and a live-camera path share the same detection and matching stages, so a change applies to both.",
      },
      {
        h: "Preprocessing drove the accuracy",
        p: "Greyscale conversion, normalisation and alignment before matching did more for stability than changes to the matcher.",
      },
    ],
    gallery: [],
  },

  marg: {
    tagline: "A route planner weighted for accessibility",
    overview:
      "Marg is an assistive navigation concept. The route planner weights kerbs, steps, gradients and surfaces alongside distance, paired with an ESP32 board that gives directional feedback without a screen.",
    facts: [
      ["Role", "Personal project"],
      ["Stack", "Python · ESP32"],
      ["Idea", "Accessible routes, not just short ones"],
    ],
    highlights: [
      {
        h: "Accessibility before distance",
        p: "Shortest-path routing can send a wheelchair user up a flight of steps. Marg scores segments on accessibility first and length second.",
      },
      {
        h: "Feedback off the screen",
        p: "An ESP32 board carries directional feedback, so following a route does not require watching a phone.",
      },
    ],
    gallery: [],
  },
};
