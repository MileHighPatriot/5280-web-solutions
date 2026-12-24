export type Project = {
  slug: string;
  name: string;
  industry: string;
  location: string;
  url: string;
  summary: string;
  goal: string;
  decisions: { title: string; body: string }[];
  features: string[];
  stack: string;
  /** Hero screenshots, plus long captures that scroll inside the device frames. */
  images: {
    desktop: string;
    mobile: string;
    fullDesktop: string;
    fullMobile: string;
    /** How long the two long captures are, at 960 and 440 pixels wide. */
    long: { desktop: number; mobile: number };
  };
  /** A real client's site. Leave this out and the project is labeled as a concept, everywhere it appears. */
  client?: boolean;
  /** The light in the room it's shown in: a deep version of one of the site's own colors. */
  room: string;
  /** Retired from the Work grid. The case study page stays up so old links keep working. */
  archived?: boolean;
  /** Meta description, when `summary` (shown on the page) is too long for search results. */
  metaDescription?: string;
};

/**
 * Concept projects: fictional businesses designed as portfolio pieces.
 * Every card and case study labels them as concepts. Add real client work here as it comes in, with
 * `client: true`, and put its slug in listedProjects at the bottom of this file.
 */
export const projects: Project[] = [
  {
    slug: "helix-frame-siding",
    room: "#5c3a20",
    name: "Helix Frame & Siding",
    industry: "Framing & siding contractor",
    location: "Denver, CO",
    url: "https://helix.5280webs.com/",
    summary:
      "A contractor site with an interactive design studio: homeowners repaint the siding, trim, and deck on a real house before asking for an estimate.",
    goal: "Siding is a visual decision, and homeowners struggle to picture colors from a swatch. This concept turns the website into a sales tool: customers try colors on a real photo, and the estimate form picks up their choices.",
    decisions: [
      {
        title: "Let customers play",
        body: "A design studio repaints just the siding, gables, or trim on a real project photo. Sky, brick, and landscaping stay as photographed.",
      },
      {
        title: "Estimates that carry context",
        body: "The estimate form reuses the customer's design choices, so the first conversation starts with a clear scope.",
      },
      {
        title: "Show the process",
        body: "Blueprint and plan-sheet pages show the planning behind the work, which builds trust before the first call.",
      },
    ],
    features: [
      "Interactive color and material design studio",
      "Estimate, permit, and contact request forms",
      "Service, project, and blueprint detail pages",
      "Team, trade partner, and review pages",
      "Fast static hosting",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/helix-frame-siding-desktop.jpg",
      mobile: "/work/helix-frame-siding-mobile.jpg",
      fullDesktop: "/work/helix-frame-siding-full-desktop.jpg",
      fullMobile: "/work/helix-frame-siding-full-mobile.jpg",
      long: { desktop: 3070, mobile: 5864 },
    },
  },
  {
    slug: "summit-frame-build",
    room: "#55402b",
    name: "Summit Frame & Build",
    industry: "Framing contractor",
    location: "Aurora, CO",
    archived: true,
    url: "https://summit.5280webs.com/",
    summary:
      "An editorial, magazine-style site for a family-run framing crew, built to make a trade business look as premium as its work.",
    goal: "Most framing companies have a phone number and a few photos online. This concept shows how a small crew could stand out to custom-home builders and homeowners with a site that feels like a high-end design magazine and still gets straight to \"request an estimate.\"",
    decisions: [
      {
        title: "Lead with the work",
        body: "A full-screen drone video of a house going up opens the site. Visitors see the craftsmanship before they read a word.",
      },
      {
        title: "Editorial typography",
        body: "A refined serif paired with a clean sans gives the crew a premium voice that stands apart from typical contractor sites.",
      },
      {
        title: "Before & after proof",
        body: "Case studies use a draggable before/after slider that works with a mouse, a finger, or the keyboard.",
      },
    ],
    features: [
      "Full-bleed video hero with phone-sized version",
      "Accessible before/after slider",
      "Working contact form on a fully static site",
      "Local SEO: structured data, sitemap, social share image",
      "Motion that respects reduced-motion settings",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/summit-frame-build-desktop.jpg",
      mobile: "/work/summit-frame-build-mobile.jpg",
      fullDesktop: "/work/summit-frame-build-full-desktop.jpg",
      fullMobile: "/work/summit-frame-build-full-mobile.jpg",
      long: { desktop: 3600, mobile: 5866 },
    },
  },
  {
    slug: "platte-river-builders",
    room: "#5a4522",
    name: "Platte River Builders",
    industry: "General contractor",
    location: "Denver, CO",
    archived: true,
    url: "https://platte.5280webs.com/",
    summary:
      "A bold, high-contrast site for a full-service Denver contractor, with an online cost calculator and a page for every service.",
    goal: "Show that a contractor site can do real work before the phone rings: explain every service, answer permit questions, and give homeowners a ballpark cost in their browser.",
    decisions: [
      {
        title: "Built at altitude",
        body: "Condensed display type, a dark palette, and gold accents give the brand a confident, job-site feel.",
      },
      {
        title: "Answer the price question",
        body: "An estimate page with a cost calculator lets homeowners size up a project on their own schedule.",
      },
      {
        title: "A page for every search",
        body: "Framing, siding, permits, and additions each get a focused page, which helps the site show up for specific Google searches.",
      },
    ],
    features: [
      "Interactive estimate & cost calculator",
      "Dedicated pages for each service",
      "Reviews, project portfolio, and team pages",
      "LocalBusiness structured data for Google",
      "Hand-built HTML, CSS, and JavaScript, with no framework",
    ],
    stack: "HTML · CSS · JavaScript",
    images: {
      desktop: "/work/platte-river-builders-desktop.jpg",
      mobile: "/work/platte-river-builders-mobile.jpg",
      fullDesktop: "/work/platte-river-builders-full-desktop.jpg",
      fullMobile: "/work/platte-river-builders-full-mobile.jpg",
      long: { desktop: 3600, mobile: 5866 },
    },
  },
  {
    slug: "headgate-plumbing",
    room: "#0f4f49",
    metaDescription:
      "Headgate is a concept project for a Denver plumber. Customers tap what is wrong, see how urgent it is and the likely cost, and book a two-hour window.",
    name: "Headgate Plumbing & Drain",
    industry: "Plumbing, residential & commercial",
    location: "Denver, CO",
    url: "https://headgate.5280webs.com/",
    summary:
      "A site for a Denver plumbing shop that works like a dispatch desk. Customers tap what's wrong, see how urgent it is and what it'll likely cost, then book a two-hour arrival window.",
    goal: "Most plumbing sites look the same: blue and white, a van in the hero, and a phone number. This concept answers what people actually need at 3am: how urgent is this, what do I do right now, and what will it cost. It also gives commercial clients a reason to stay on an account.",
    decisions: [
      {
        title: "Sort by symptom, not by service",
        body: "Homeowners don't know what their problem is called. A couple of quick questions tell them how urgent it is, what to do in the next five minutes, and about what it'll cost.",
      },
      {
        title: "Built on real Denver rules",
        body: "The \"Whose pipe is it?\" diagram follows Denver Water's ownership rules, the water heater tool decodes real manufacturer serial codes, and Freeze Watch pulls the live forecast.",
      },
      {
        title: "A look plumbers don't use",
        body: "An oxidized-copper patina palette with a hi-vis accent and a single alert red for emergencies. The type was designed for legibility, and the panels are shaped like pipe fittings.",
      },
    ],
    features: [
      "Tap what's wrong, see how urgent it is and what to do next",
      "Two-hour arrival-window booking with a live service ticket",
      "Searchable price book and Care Plan savings calculator",
      "Interactive pipe-ownership diagram and water heater age decoder",
      "Live freeze forecast, backflow due-date tool, and ZIP checker",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/headgate-plumbing-desktop.jpg",
      mobile: "/work/headgate-plumbing-mobile.jpg",
      fullDesktop: "/work/headgate-plumbing-full-desktop.jpg",
      fullMobile: "/work/headgate-plumbing-full-mobile.jpg",
      long: { desktop: 3600, mobile: 4040 },
    },
  },
  {
    slug: "lamplight-bible-church",
    room: "#2c2f72",
    name: "Lamplight Bible Church",
    industry: "Church",
    location: "Greenwood Village, CO",
    url: "https://lamplight.5280webs.com/",
    summary:
      "A site for a verse-by-verse Bible church that makes the first visit easy and turns 1,000 sermons into a bookshelf you can browse.",
    goal: "Visitors check a church online before they ever walk in, and most church sites bury what they're looking for: service times, what to expect, and where the kids go. This concept puts the first visit up front and gives a teaching church a way to show its whole archive.",
    decisions: [
      {
        title: "Plan the first Sunday for them",
        body: "Four quick questions (which service, who's coming, kids' ages, how you're getting there) build a personal timeline for the morning, from parking to the right kids room, with a calendar file.",
      },
      {
        title: "The whole Bible on a shelf",
        body: "Sixty-six book spines fill with gold as they're taught. Every book opens to its messages, and each message shows the actual passage text, which can be read aloud.",
      },
      {
        title: "Warm, not churchy",
        body: "Evening indigo, parchment, and one lamp-gold accent, with an editorial serif for Scripture. The logo is an open Bible that forms an oil lamp.",
      },
    ],
    features: [
      "First-visit planner with kids room matching and .ics download",
      "Live stream countdown and fill-in sermon notes",
      "Book-by-book teaching archive with passage text and read-aloud",
      "Home group finder, reading plan with streaks, and inline Scripture for beliefs",
      "Giving demo with fee coverage, budget breakdown, events calendar, and prayer form",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/lamplight-bible-church-desktop.jpg",
      mobile: "/work/lamplight-bible-church-mobile.jpg",
      fullDesktop: "/work/lamplight-bible-church-full-desktop.jpg",
      fullMobile: "/work/lamplight-bible-church-full-mobile.jpg",
      long: { desktop: 3600, mobile: 5866 },
    },
  },
  {
    slug: "ditch-rider-brewing",
    room: "#64300f",
    name: "Ditch Rider Brewing & Kitchen",
    industry: "Brewpub & restaurant",
    location: "Greenwood Village, CO",
    url: "https://ditchrider.5280webs.com/",
    summary:
      "A brewpub site that answers \"what's pouring, is the patio open, and can I get food?\" in one look, with a live tap list, a flight builder, and pickup ordering.",
    goal: "Most brewery sites have a PDF menu and an outdated tap list. This concept treats the website as the front of the taproom: what's on right now, what goes with it, whether the patio is open, and how to take some home.",
    decisions: [
      {
        title: "The tap list is the homepage",
        body: "Seventeen beers with style filters, an ABV slider, pour prices, and keg levels, so \"kicking soon\" means something. Each glass is tinted to the beer's actual color.",
      },
      {
        title: "Built on Colorado rules",
        body: "Brewpubs must sell food, so every dish is paired with a beer. Beer can't be shipped, so to-go is pickup only with ID checked. The age gate covers only the beer pages, so families can still see the menu.",
      },
      {
        title: "A look of its own",
        body: "Named for the riders who ran the High Line Canal. Condensed sign-painter type, stout and kraft neutrals, a brick-red accent, and procedurally generated can labels for every beer.",
      },
    ],
    features: [
      "Live tap list with filters, keg levels, and a four-taster flight builder",
      "Pairing-aware kitchen menu with dietary filters",
      "Pickup pre-order with time slots and a 21+ step",
      "Patio status and five-day outlook from the live forecast",
      "Events calendar, private-event estimator, and Mug Club calculator",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/ditch-rider-brewing-desktop.jpg",
      mobile: "/work/ditch-rider-brewing-mobile.jpg",
      fullDesktop: "/work/ditch-rider-brewing-full-desktop.jpg",
      fullMobile: "/work/ditch-rider-brewing-full-mobile.jpg",
      long: { desktop: 3600, mobile: 5866 },
    },
  },
  {
    slug: "quality-air",
    room: "#17543a",
    name: "Quality Air",
    industry: "Heating & cooling",
    location: "Aurora, CO",
    url: "https://milehighpatriot.github.io/quality-air/",
    summary:
      "A concept site for a furnace and AC company in Aurora. A live weather card, a call button that never leaves the screen, a 30-second repair-or-replace check, and a no-heat checklist.",
    goal: "Heating and cooling calls happen when something's already wrong, often at night. This concept keeps the phone number one tap away on every screen, says whether the office is open right now, and answers the two big questions before anyone calls: can I fix it myself, and should I repair it or replace it?",
    decisions: [
      {
        title: "Keep the call button on screen",
        body: "On a phone, a call bar stays pinned to the bottom of the screen. It shows whether the office is open or the emergency line is on, based on the time in Denver.",
      },
      {
        title: "Use tonight's weather",
        body: "A live card pulls Aurora's temperature, tonight's low and tomorrow's high. It suggests a furnace tune-up when it's cold, an AC check when it's hot, and says to call on a hard-freeze night.",
      },
      {
        title: "Answer before they call",
        body: "A three-question repair-or-replace check gives a sample price range and fills in the booking form. A no-heat checklist covers the quick fixes, like snow on the vent pipes, and puts gas safety first.",
      },
    ],
    features: [
      "Call bar pinned to the bottom of the phone screen, with live office hours",
      "Live Aurora weather card that changes its advice with the forecast",
      "Repair-or-replace check that fills in the booking form",
      "No-heat and no-cool checklists, with gas and CO safety up top",
      "Sample price page, plus a calculator that shows whether a maintenance plan pays for itself",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/quality-air-desktop.jpg",
      mobile: "/work/quality-air-mobile.jpg",
      fullDesktop: "/work/quality-air-full-desktop.jpg",
      fullMobile: "/work/quality-air-full-mobile.jpg",
      long: { desktop: 3734, mobile: 5867 },
    },
  },
  {
    slug: "lumbre",
    room: "#1d3f86",
    name: "Lumbre",
    industry: "Mexican restaurant",
    location: "Denver, CO",
    url: "https://milehighpatriot.github.io/lumbre/",
    summary:
      "A concept site for a small Mexican kitchen on Santa Fe Drive. It shows the menu, a pickup and delivery order builder, daily promotions, and open-now hours.",
    goal: "Restaurant sites often hide the menu and the hours behind a PDF. This concept puts the food, the hours, and ordering on the home page, with promotions that follow the day and time.",
    decisions: [
      {
        title: "Lead with the food",
        body: "A warm photo, the menu board, and an order button open the page, so a visitor sees what the kitchen makes right away.",
      },
      {
        title: "Order in a few taps",
        body: "The order builder changes the price as heat, fillings, and add-ons change, then lets the guest pick a pickup window. No card is charged on the demo.",
      },
      {
        title: "Show what's on today",
        body: "Hours show whether the kitchen is open now, and the Tuesday, Thursday, and weekday afternoon promotions are listed in one place.",
      },
    ],
    features: [
      "Menu with prices and short dish descriptions",
      "Order builder with pickup or delivery and time windows",
      "Promotions: Tuesday tacos, Thursday margaritas, afternoon board",
      "Open-now status and full weekly hours",
      "Sample address, phone, and email, marked as not real",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/lumbre-desktop.jpg",
      mobile: "/work/lumbre-mobile.jpg",
      fullDesktop: "/work/lumbre-full-desktop.jpg",
      fullMobile: "/work/lumbre-full-mobile.jpg",
      long: { desktop: 2741, mobile: 5866 },
    },
  },
  {
    slug: "morainex",
    room: "#56481c",
    metaDescription:
      "Morainex is a concept project for a Denver-metro electrician: sample prices for each service, an EV charger and panel estimator, and a lighting slider.",
    name: "Morainex",
    industry: "Electrician",
    location: "Denver metro, CO",
    url: "https://milehighpatriot.github.io/morainex/",
    summary:
      "A concept site for a Denver-metro electrician. It lists sample prices for each service, lets visitors price an EV charger or panel upgrade, and includes a before and after lighting slider.",
    goal: "Most electricians won't give a number until they're standing in the garage. This concept shows sample price ranges for every service, a price tool, and a clear path for emergencies, so a homeowner knows where they stand before they call.",
    decisions: [
      {
        title: "Price it first",
        body: "Each service is shown as a numbered breaker with a sample price range. A price tool covers EV chargers and panel upgrades.",
      },
      {
        title: "Safety before sales",
        body: "A note near the top tells visitors to get everyone out and call 911 for a burning smell, sparks, or a hot panel, with a link to what to do next.",
      },
      {
        title: "Show the lighting work",
        body: "A draggable before and after slider shows the same house with the lights on and off, since lighting is the part of the job people see.",
      },
    ],
    features: [
      "Service list with sample price ranges",
      "EV charger and panel upgrade price tool",
      "Before and after lighting slider",
      "Care plan and pay-over-time examples marked as samples",
      "ZIP code checker, FAQ, and an emergency page",
    ],
    stack: "Next.js · TypeScript",
    images: {
      desktop: "/work/morainex-desktop.jpg",
      mobile: "/work/morainex-mobile.jpg",
      fullDesktop: "/work/morainex-full-desktop.jpg",
      fullMobile: "/work/morainex-full-mobile.jpg",
      long: { desktop: 3600, mobile: 5866 },
    },
  },
  {
    slug: "strathvane",
    room: "#403d84",
    metaDescription:
      "Strathvane is a concept project for a Denver-metro roofer. It opens with a drone inspection, shows a price range up front, and books an inspection window.",
    name: "Strathvane",
    industry: "Roofing contractor",
    location: "Denver metro, CO",
    url: "https://milehighpatriot.github.io/strathvane/",
    summary:
      "A concept site for a Denver-metro roofing company. It opens with a drone inspection, shows a price range before anyone climbs up, and books a two-hour inspection window.",
    goal: "Roofing sites often lead with a phone number and a photo of shingles. This concept answers the questions people ask first: what does the roof need, what will it cost, and when can someone look at it.",
    decisions: [
      {
        title: "Measure it from the sky",
        body: "The home page leads with a roof seen from above. Hotspots call out shingles, flashing, vents, and gutters, and a satellite measurement sits next to the drone report.",
      },
      {
        title: "A range before the ladder",
        body: "An estimator shows a sample price range on the home page. The written, itemized price comes before any work starts, and the page says so.",
      },
      {
        title: "Storm, emergency, and the yearly plan",
        body: "A storm check, an emergency checklist, and a roof-care plan live on the same site, so the urgent call and the routine checkup share one website.",
      },
    ],
    features: [
      "Drone inspection hotspots and a satellite measurement",
      "Price-range estimator and a clear estimate page",
      "Storm check, emergency checklist, and two-hour booking windows",
      "Roof care plan and a pay-over-time example, marked as concept",
      "Material choices: architectural, impact-resistant, metal, and tile",
    ],
    stack: "Next.js · TypeScript · Tailwind CSS",
    images: {
      desktop: "/work/strathvane-desktop.jpg",
      mobile: "/work/strathvane-mobile.jpg",
      fullDesktop: "/work/strathvane-full-desktop.jpg",
      fullMobile: "/work/strathvane-full-mobile.jpg",
      long: { desktop: 2259, mobile: 3846 },
    },
  },
  {
    slug: "joes-carwash",
    room: "#0d4c6b",
    metaDescription:
      "Joe's CarWash is a concept project for a tunnel car wash. It shows the wait time up front, prices every wash, and works out whether a membership pays off.",
    name: "Joe's CarWash",
    industry: "Car wash",
    location: "Aurora & Parker, CO",
    url: "https://5280webs.com/joes-carwash/",
    summary:
      "A concept site for a tunnel car wash with two locations. It shows whether the tunnel is open and how long the line is, prices every wash, and works out whether a membership pays off.",
    goal: "People decide on a car wash from the driver's seat, usually in under a minute. This concept answers their three questions on the first screen: is it open, how long is the line, and what does it cost. It's also the \"after\" side of the before and after slider on our home page.",
    decisions: [
      {
        title: "Open, and how long is the line",
        body: "A status chip at the top says whether the tunnel is open, the current wait, and when it closes. It follows the posted hours and the visitor's own clock.",
      },
      {
        title: "Ride through the tunnel",
        body: "The five wash stages light up one by one as you scroll, each with its time stamp, so a first-time customer knows what happens to their car.",
      },
      {
        title: "Let the math sell the membership",
        body: "A slider asks how often you wash and shows the monthly saving. If single washes are cheaper for you, it says so.",
      },
    ],
    features: [
      "Live open or closed status with a wait time",
      "Wash prices with a single or unlimited switch",
      "Membership savings calculator",
      "Scroll-driven walk through the five wash stages",
      "Directions and Join buttons pinned to the bottom of the phone screen",
    ],
    stack: "HTML · CSS · JavaScript (one hand-built page, no framework)",
    images: {
      desktop: "/work/joes-carwash-desktop.jpg",
      mobile: "/work/joes-carwash-mobile.jpg",
      fullDesktop: "/work/joes-carwash-full-desktop.jpg",
      fullMobile: "/work/joes-carwash-full-mobile.jpg",
      long: { desktop: 4046, mobile: 6820 },
    },
  },
];

export const kindOf = (project: Project) => (project.client ? "Client project" : "Concept project");

/** Projects shown on the Work page, in order. Archived ones keep their case study pages. */
export const listedProjects = ["headgate-plumbing", "helix-frame-siding", "ditch-rider-brewing", "lamplight-bible-church", "quality-air", "lumbre", "morainex", "strathvane", "joes-carwash"].map(
  (slug) => projects.find((project) => project.slug === slug)!,
);
