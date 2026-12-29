import { serviceById, type ServiceId, type Status } from "@/data/services";

/**
 * The example pages under /examples/: one for each thing we do, each for a different
 * made-up company. The companies are the same ones as on the trade pages (data/blueprint.ts). Every name,
 * job and price in them is made up and the photos are stock photos, and each page says so (where each one
 * is from: data/photo-credits.json). The pages themselves are in components/examples.
 */
export type Example = {
  slug: string;
  /** What it's an example of. */
  name: string;
  /** The service it belongs to, which also says whether that's open. None: it's by quote, with no price on the site. */
  service?: ServiceId;
  /** Which part of the website work it shows (`websiteParts` in data/services.ts). */
  part?: string;
  /** The made-up company, and its trade's page (data/industries.ts). */
  company: string;
  trade: string;
  title: string;
  lede: string;
  /** One line, for lists. */
  short: string;
  /** What's made up in this one, besides the company. */
  madeUp: string;
};

export const examples: Example[] = [
  {
    slug: "new-website",
    name: "New website",
    service: "websites",
    part: "new-websites",
    company: "Fourpost Decks & Pavilions",
    trade: "decks",
    title: "A website for a deck builder.",
    lede: "This is a whole homepage, top to bottom, on a computer and on a phone. Scroll and both of them scroll with you.",
    short: "A whole homepage for a deck and pavilion builder, on a computer and a phone.",
    madeUp: "The projects, prices and phone number on the site are made up too. The photos are stock photos, not anybody’s real job here.",
  },
  {
    slug: "website-redesign",
    name: "Website redesign",
    service: "websites",
    part: "redesigns",
    company: "Tall Ladder Roofing",
    trade: "roofing",
    title: "Same roofer. A site people can use.",
    lede: "The old site asked people to print a form and fax it. The new one keeps the name, the phone number and the web address, and replaces nearly everything else.",
    short: "A roofer's old site and its new one, side by side.",
    madeUp: "Both websites and the prices on them are made up. The photos are stock photos.",
  },
  {
    slug: "website-care",
    name: "Hosting and care",
    service: "websites",
    part: "hosting-care",
    company: "Bluestem Lawn & Garden",
    trade: "landscaping",
    title: "You get a note. We handle the rest.",
    lede: "What a month of hosting and care could look like for a landscaper on the Growth plan.",
    short: "A month of hosting and care for a landscaper: the note, and an edit done by email.",
    madeUp: "The dates, checks and messages are samples, not a live status. The photos are stock photos.",
  },
  {
    slug: "google-setup",
    name: "Set up for Google",
    service: "websites",
    part: "get-found",
    company: "Quarter Turn Plumbing",
    trade: "plumbing",
    title: "So Google knows what you do, and where.",
    lede: "A search we made up and drew ourselves. Where you land is up to Google, and nobody can honestly promise you first place.",
    short: "A made-up search and Business Profile for a plumber.",
    madeUp: "This is a mock-up, not a real Google result or profile. The photo is a stock photo.",
  },
  {
    slug: "fence-estimator",
    name: "Interactive estimator",
    service: "estimators",
    company: "Stay Put Fence Co.",
    trade: "fencing",
    title: "What would a fence cost?",
    lede: "Answer four questions the way a customer would, and watch the ballpark move.",
    short: "Pick a fence, a length and some gates, and watch the ballpark move.",
    madeUp: "The prices are made up, so don't budget with them. The photos are stock photos.",
  },
  {
    slug: "pavilion-designer",
    name: "3D configurator",
    service: "configurators",
    company: "Fourpost Decks & Pavilions",
    trade: "decks",
    title: "Design it before it's built.",
    lede: "Choose a size, a roof and a finish, and see the pavilion change. Turn it around, or look at it in the evening.",
    short: "Change a pavilion's size, roof and finish in 3D.",
    madeUp: "The prices are made up, and the model shows proportions only. It's not for engineering or permits.",
  },
  {
    slug: "project-case-study",
    name: "Project case study",
    service: "case-studies",
    company: "Breadboard Kitchen & Bath",
    trade: "kitchens-baths",
    title: "One finished kitchen, written up.",
    lede: "This is the page a remodeler would get for their own website: what the customer wanted, what got built, and how it came out.",
    short: "One finished kitchen, told as a page for the remodeler's website.",
    madeUp: "Neither does this family or their job. Every picture is cut from the same stock photo, and the evening view is that photo darkened by hand. A real one uses your photos, your details, and the homeowner's OK.",
  },
  {
    slug: "marketing-package",
    name: "Project marketing package",
    service: "marketing-packages",
    company: "Butter & Brick Masonry",
    trade: "masonry",
    title: "One finished job. Five ways to use it.",
    lede: "A web page, a PDF, a sales sheet, five posts and words for the next proposal. Each sample here shows a different kind of job, so you can find one like yours. A real package is all about one job you finished.",
    short: "A page, a PDF, a sales sheet and five posts, each for a different trade.",
    madeUp: "Neither do the seven other companies on this page, their jobs or their prices. The photos are stock photos, and none of them show client work.",
  },
  {
    slug: "lumber-comparison",
    name: "Lumber bid comparison",
    service: "lumber-comparison",
    company: "Squared Away Framing",
    trade: "framing",
    title: "Supplier B is cheaper. Just not by $1,897.",
    lede: "Three quotes for the same two-story house frame. B left out the rim board, came up 24 sheets short on sheathing, and didn't list delivery. Add those back and the gap to C drops to about $500, with a thinner subfloor than you asked for.",
    short: "Three quotes for one house frame, line by line, with what's missing added back.",
    madeUp: "The suppliers, quotes and prices are made up, and shown before tax.",
  },
  {
    slug: "invoice-automation",
    name: "Business automation",
    service: "automation",
    company: "Wet Edge Painting",
    trade: "painting",
    title: "Finish the job. The invoice writes itself.",
    lede: "Mark a house painted, and the last invoice gets drafted from the contract and the deposit already paid. Nothing goes out until you've looked at it.",
    short: "Mark a job done and the last invoice gets drafted for you to check.",
    madeUp: "The customer, the job and the amounts are made up. No email or invoice goes anywhere. The photo is a stock photo.",
  },
  {
    slug: "job-board",
    name: "Custom contractor software",
    service: "custom-software",
    company: "Twelve Penny Remodeling",
    trade: "contractors",
    title: "The whole week on one screen.",
    lede: "A job board for a remodeler with two crews: who's where, what's holding things up, and what's left to do. Pick a job and tick something off.",
    short: "A week of jobs for two crews, and what the crew sees on a phone.",
    madeUp: "The jobs, crews and dates are made up. What you tick is forgotten when you leave. The photos are stock photos.",
  },
  {
    slug: "logo-and-print",
    name: "Logo and print",
    company: "Three Wire Electric",
    trade: "electrical",
    title: "Three wires, one clean bend.",
    lede: "A logo for an electrician, taken from the inside of a tidy panel, then carried onto a banner, a card, a yard sign and a door hanger.",
    short: "A logo for an electrician, and how it looks on a banner, a card and a yard sign.",
    madeUp: "The photos are stock photos. We put the banner and the yard sign into them by hand, so neither one was ever up on a real job. Nobody has checked the logo or name for trademarks.",
  },
  {
    slug: "project-video",
    name: "Project video",
    company: "Broom & Float Concrete",
    trade: "concrete",
    title: "A new driveway in 21 seconds.",
    lede: "One photo of a finished driveway, and five camera moves through it. The words are on the screen because most people watch with the sound off, and this one has no sound at all.",
    short: "One photo of a driveway, turned into a 21-second video, wide and tall.",
    madeUp: "Neither does this job. The whole video is made from one stock photo, so every shot shows the same house. A real one uses the photos and clips you took on the job.",
  },
];

/** Whether what it shows can be hired today. It follows the service, so there's one place to change it. */
export const exampleStatus = (example: Example): Status =>
  example.service ? serviceById(example.service).status : "now";

export const statusLine: Record<Status, string> = {
  now: "We offer this now.",
  planned: "Planned. This isn't open yet.",
};

/** The example for a service, or for one part of the website work. */
export const exampleFor = (id: ServiceId | string) =>
  examples.find((example) => example.part === id || (!example.part && example.service === id));

export const examplesForTrade = (trade: string) => examples.filter((example) => example.trade === trade);

const bySlug = (...slugs: string[]) => slugs.map((slug) => examples.find((example) => example.slug === slug)!);

/** The list on /examples/, by what each is for. The last three match the groups on the services page. */
export const exampleGroups: { title: string; items: Example[] }[] = [
  {
    title: "Your website and logo",
    items: bySlug("new-website", "website-redesign", "website-care", "google-setup", "logo-and-print"),
  },
  { title: "For your customers", items: bySlug("fence-estimator", "pavilion-designer") },
  {
    title: "From your finished jobs",
    items: bySlug("project-case-study", "marketing-package", "project-video"),
  },
  { title: "For your office", items: bySlug("lumber-comparison", "invoice-automation", "job-board") },
];
