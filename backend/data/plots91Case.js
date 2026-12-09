/* 91plots: the public map, the buying tools around it, and the back-office
   CRM behind both. Emails and phone numbers are blurred in the PNGs. */

export const PLOTS91_SECTIONS = [
  {
    id: "map",
    n: "01",
    title: "The map is the product",
    intro:
      "Buying land in Dholera SIR means reading a land-use plan before reading a price. The plan is the base layer and everything else is drawn on top of it.",
    shots: [
      {
        src: "/shots/plots91/01-map-landuse.png", w: 1917, h: 876,
        title: "The DSIRDA land-use plan",
        alt: "Dholera SIR land-use plan with zone colours, villages and key landmarks",
        blurb:
          "The authority's plan as live map layers instead of a scanned PDF: TP scheme boundaries, gamtal, green space, industrial and residential zones, with the expressway, the proposed Ahmedabad-Dholera railway and the activation area over the top. The TATA fab, the solar park, the cargo rail station and the airport carry photo markers.",
      },
      {
        src: "/shots/plots91/02-map-legend.png", w: 1916, h: 865,
        title: "Legend and layer control",
        alt: "Map legend with land use, infrastructure and developer layers toggled",
        blurb:
          "Three layer groups, land use, infrastructure and developers, each switchable independently, with 27 legend entries under them. A buyer looking only at connectivity can turn the land use off.",
      },
      {
        src: "/shots/plots91/03-map-zoom-legend.webp", w: 1600, h: 944,
        title: "Zoomed to plot level",
        alt: "Close zoom on TP scheme parcels with developer logos placed on their land",
        blurb:
          "At plot zoom the TP scheme grid resolves to individual parcels, and each developer's logo sits on the land they hold. A builder's inventory is a polygon on the statutory plan, not a claim in a brochure.",
      },
      {
        src: "/shots/plots91/06-filters.webp", w: 1600, h: 944,
        title: "Filters",
        alt: "Filter panel with location, budget, plot size and sale stage controls",
        blurb:
          "Location, budget, plot size and sale stage, which is prelaunch, on sale, sold out or resale. The panel ends in a Zoom to N developer lands button. The note at the bottom states that plotted boundaries are indicative within a 1000 m radius.",
      },
    ],
  },
  {
    id: "decide",
    n: "02",
    title: "Deciding between two plots",
    intro:
      "Once the map has produced a shortlist, the questions turn comparative. Which is closer to the fab, which has road access, which is bigger.",
    shots: [
      {
        src: "/shots/plots91/04-developer-profile.webp", w: 1600, h: 944,
        title: "Developer profile",
        alt: "Developer card on the map with area, brochure and request-a-call actions",
        blurb:
          "Clicking a logo opens the developer in place: photos, recorded area in sqyd and acre, a sale-stage badge, and tabs for highlights, features, accessibility and record. Brochure, request a call and directions sit together.",
      },
      {
        src: "/shots/plots91/05-compare-land.webp", w: 1600, h: 1120,
        title: "Compare land",
        alt: "Side-by-side comparison of two developers across 16 measured metrics",
        blurb:
          "Two developers across sixteen metrics: recorded area against area measured from the drawn boundary, land-use zone, TP scheme, nearest plan road, and distance to each landmark. The better value is marked and a tally runs at the top. Every figure is computed from the DSIRDA plan and the landmark coordinates.",
      },
      {
        src: "/shots/plots91/07-directions.png", w: 1912, h: 865,
        title: "Directions and distance",
        alt: "Driving directions from the user's location to the TATA Semiconductor Fab",
        blurb:
          "Road distance and drive time from the buyer's location to any landmark or plot, here 1,049 km and 11h 53m to the TATA fab. The landmark panel beside it explains what the site is and why it affects land prices nearby.",
      },
    ],
  },
  {
    id: "crm",
    n: "03",
    title: "The back-office CRM",
    intro:
      "Every enquiry from the map lands here, alongside site visits, bookings, payments and the reports over them.",
    shots: [
      {
        src: "/shots/plots91/08-admin-dashboard.png", w: 1916, h: 876,
        title: "Dashboard",
        alt: "CRM dashboard with new leads, site visits, bookings, collected and outstanding",
        blurb:
          "Five numbers for the day: new leads, site visits, bookings, collected and outstanding. Below them, inventory status, the lead pipeline by stage and team performance. Outstanding is shown in red.",
      },
      {
        src: "/shots/plots91/09-admin-leads.png", w: 1916, h: 866,
        title: "Leads",
        alt: "Lead table with contact, priority, status, source and follow-up",
        blurb:
          "Board and list views over the same leads, filtered by source, salesperson and status. Call and WhatsApp buttons sit on the contact cell. The source column shows which public form the lead came through, since the Sell Land form and the map enquiry feed the same table.",
      },
      {
        src: "/shots/plots91/15-reports.png", w: 1917, h: 868,
        title: "Reports",
        alt: "Reports with bookings, booking value, collection and leads by source",
        blurb:
          "Bookings, booking value, collected and outstanding, over inventory status, leads by status, leads by source and team performance. The inventory table exports to CSV.",
      },
      {
        src: "/shots/plots91/14-resale.png", w: 1916, h: 862,
        title: "Resale listings",
        alt: "Resale land listings table with developer, location, area and map status",
        blurb:
          "Resale is modelled separately from primary inventory, with its own listing, pin, boundary and photos on the public map. The map's filter treats a resale plot and a developer's unsold land as different things.",
      },
    ],
  },
  {
    id: "developers",
    n: "04",
    title: "Developers, and putting their land on the map",
    intro:
      "The link between the back office and the public map: a builder record, and the geometry that places it on the DSIRDA plan.",
    shots: [
      {
        src: "/shots/plots91/10-admin-developers.png", w: 1917, h: 867,
        title: "Developers",
        alt: "Developer list with location, land area, projects, map status and actions",
        blurb:
          "Builder companies with logo, location, land area, project count and whether they have a map pin. A banner at the top warns that a developer without a pin will not appear on the public map.",
      },
      {
        src: "/shots/plots91/11-edit-developer.png", w: 1917, h: 875,
        title: "Edit developer",
        alt: "Developer editor with logo, location, land area, contact and status",
        blurb:
          "Logo, name, location, status, land area with its unit, and contact details. The logo field asks for a square transparent PNG, because the image sits inside the map pin.",
      },
      {
        src: "/shots/plots91/12-edit-developer-more.png", w: 1917, h: 866,
        title: "Projects, resale and sale stage",
        alt: "Lower half of the developer editor with photos, projects and sale stage",
        blurb:
          "Further down: a photo slideshow for the map profile, the projects under that developer, a separate resale listing, and the sale stage that badges the profile and drives the map's sale-stage filter.",
      },
      {
        src: "/shots/plots91/13-land-location.png", w: 1916, h: 868,
        title: "Placing the land",
        alt: "Map picker for dropping a developer pin and drawing their land boundary",
        blurb:
          "The geometry editor. Drop the pin where the logo marker should sit, optionally draw the boundary, and the panel computes the area in acre and shows it against the recorded figure. That pair is what the public Compare land view puts side by side.",
      },
    ],
  },
  {
    id: "access",
    n: "05",
    title: "Who can see what",
    intro:
      "Casbin policies on the server, a creator hierarchy, developer-scoped data, and an audit log over all of it.",
    shots: [
      {
        src: "/shots/plots91/16-team.png", w: 1915, h: 862,
        title: "Team",
        alt: "Team list with name, email, phone, role and edit access",
        blurb:
          "Everyone who can sign in, by role: global admin, manager, sales and buyer. Roles set the coarse permissions and Edit Access opens the per-user rules.",
      },
      {
        src: "/shots/plots91/17-roles-audit.png", w: 1917, h: 867,
        title: "Roles and audit log",
        alt: "Users and roles with per-user custom permissions and an audit log",
        blurb:
          "Roles are set inline, custom permission rules can be layered per user, and Login as lets an admin reproduce what someone else sees. The audit log beneath records every login-as and every permission change with who did it and when.",
      },
    ],
  },
];

export const PLOTS91_SHOT_COUNT = PLOTS91_SECTIONS.reduce((n, s) => n + s.shots.length, 0);
