/**
 * Every price on the site comes from this file. Change a number here and the
 * pricing page, home page preview, and comparison table all update.
 */

export type TierId = "basic" | "growth";

export type Tier = {
  id: TierId;
  name: string;
  monthly: number;
  setupFee: number;
  summary: string;
  /** Pages included at launch. */
  pages: number;
  /** Content-edit minutes included per billing month. A total, not added to a lower plan's. */
  editMinutes: number;
  features: string[];
  /** Short label for the tier this one builds on, e.g. "Everything in Basic". */
  includesPrevious?: string;
  highlight?: string;
};

/**
 * Monthly plans start with a six-month commitment, then run month-to-month.
 * This is the commitment only. Year totals always use 12 or 24 months (see `costOverMonths`).
 */
export const monthlyTerms = {
  commitmentMonths: 6,
  cancellationNoticeDays: 30,
};

/**
 * Founding client offer: $0 setup for the first few eligible monthly-plan clients.
 * Who qualifies is tracked by hand, off the site (signed agreement + first payment).
 * Set `enabled` to false once `clientLimit` clients have qualified; every mention on
 * the site disappears and only standard pricing shows.
 */
export const foundingOffer = {
  enabled: true,
  clientLimit: 3,
  label: "Founding client offer",
};

/** Hourly rate for work outside a plan's scope. Always approved by the client first. */
export const hourlyRate = 75;

export const money = (value: number) => `$${value.toLocaleString("en-US")}`;
export const moneyRange = (min: number, max: number) =>
  min === max ? money(min) : `${money(min)}–${money(max)}`;

export type AddOnGroup = "launch" | "features" | "design" | "ongoing";

export type AddOn = {
  id: string;
  name: string;
  min: number;
  max?: number;
  unit: "one-time" | "each" | "/mo" | "/hr";
  group: AddOnGroup;
  description: string;
};

export const addOnGroups: { id: AddOnGroup; title: string }[] = [
  { id: "launch", title: "Launch & get found" },
  { id: "features", title: "Features for your site" },
  { id: "design", title: "Design & content" },
  { id: "ongoing", title: "Ongoing help" },
];

/** À la carte add-ons, available on either plan or a custom build. */
export const addOns: AddOn[] = [
  {
    id: "google-business-profile",
    name: "Google Business Profile setup",
    min: 150,
    unit: "one-time",
    group: "launch",
    description:
      "Get on Google Maps with your hours, photos, and services set up right.",
  },
  {
    id: "directory-listings",
    name: "Directory listings",
    min: 150,
    unit: "one-time",
    group: "launch",
    description:
      "Listed on Apple Maps, Bing, Yelp, Nextdoor, and more, with the same info everywhere.",
  },
  {
    id: "social-profiles",
    name: "Social media profile setup",
    min: 100,
    unit: "one-time",
    group: "launch",
    description:
      "Facebook and Instagram pages set up to match your site and link back to it.",
  },
  {
    id: "domain-email",
    name: "Domain + business email setup",
    min: 100,
    unit: "one-time",
    group: "launch",
    description:
      "yourbusiness.com and you@yourbusiness.com, set up and connected.",
  },
  {
    id: "rush-launch",
    name: "Rush launch",
    min: 250,
    unit: "one-time",
    group: "launch",
    description:
      "Moves your build to the front of the line, for a grand opening or a busy season.",
  },
  {
    id: "extra-page",
    name: "Extra page",
    min: 150,
    unit: "each",
    group: "features",
    description:
      "Another page beyond your plan's page count, designed to match the rest of the site.",
  },
  {
    id: "online-booking",
    name: "Online booking setup",
    min: 150,
    unit: "one-time",
    group: "features",
    description:
      "Connect Square, Calendly, Vagaro, Mindbody, or the app you already use, with Book Now on every page.",
  },
  {
    id: "online-giving",
    name: "Online giving & donations",
    min: 150,
    unit: "one-time",
    group: "features",
    description:
      "A giving page for churches and nonprofits, with one-time and recurring gifts through your platform.",
  },
  {
    id: "events-calendar",
    name: "Events calendar",
    min: 150,
    unit: "one-time",
    group: "features",
    description:
      "Services, classes, and events on your site, synced from a Google Calendar you already update.",
  },
  {
    id: "video-library",
    name: "Sermon & video library",
    min: 200,
    unit: "one-time",
    group: "features",
    description:
      "Your latest YouTube videos and livestreams on your site, updating on their own.",
  },
  {
    id: "online-store",
    name: "Small online store",
    min: 400,
    max: 750,
    unit: "one-time",
    group: "features",
    description:
      "Sell products, gift cards, or merch with Square or Shopify. Up to 25 products loaded for you.",
  },
  {
    id: "custom-form",
    name: "Custom form",
    min: 75,
    unit: "each",
    group: "features",
    description:
      "Job applications, volunteer sign-ups, registrations, or intake forms, sent to your inbox.",
  },
  {
    id: "newsletter",
    name: "Newsletter sign-up",
    min: 100,
    unit: "one-time",
    group: "features",
    description:
      "A sign-up form connected to Mailchimp or your email tool, with a welcome email ready to go.",
  },
  {
    id: "logo",
    name: "Logo design or cleanup",
    min: 200,
    max: 300,
    unit: "one-time",
    group: "design",
    description:
      "A new logo, or your current one redrawn so it's crisp everywhere.",
  },
  {
    id: "print-design",
    name: "Business card or flyer design",
    min: 75,
    max: 150,
    unit: "each",
    group: "design",
    description:
      "Print-ready designs that match your site, with a QR code that links straight to it.",
  },
  {
    id: "extra-blog-post",
    name: "Extra blog post",
    min: 50,
    unit: "each",
    group: "design",
    description: "A short, local-SEO-friendly post written for your site.",
  },
  {
    id: "extra-work",
    name: "Extra edits & out-of-scope work",
    min: hourlyRate,
    unit: "/hr",
    group: "ongoing",
    description:
      "Edits beyond your plan's monthly minutes, or changes on a custom build. Quoted and approved by you before any work starts.",
  },
  {
    id: "review-management",
    name: "Review management",
    min: 75,
    unit: "/mo",
    group: "ongoing",
    description:
      "Ask happy customers for Google reviews, and track and answer them.",
  },
  {
    id: "local-seo-boost",
    name: "Local SEO boost",
    min: 100,
    unit: "/mo",
    group: "ongoing",
    description:
      "A monthly Google Business Profile post, a listing check, and a report on your top local searches.",
  },
];

/** Price of one page beyond a plan's page count. */
export const extraPagePrice = addOns.find(
  (addOn) => addOn.id === "extra-page",
)!;

export const tiers: Tier[] = [
  {
    id: "basic",
    name: "Basic",
    monthly: 149,
    setupFee: 299,
    pages: 5,
    editMinutes: 30,
    summary:
      "A professional site, kept online and secure. Best if your info rarely changes.",
    features: [
      "Custom website, designed and built for you",
      "Up to 5 pages at launch",
      "30 minutes of content edits a month",
      "Hosting, SSL & domain management",
      "Security updates & uptime monitoring",
      "Basic on-page SEO",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthly: 249,
    setupFee: 499,
    pages: 10,
    editMinutes: 90,
    summary:
      "For businesses that update hours, menus, photos, or promos, and want to be found locally.",
    includesPrevious: "Everything in Basic",
    features: [
      "Up to 10 pages at launch",
      "90 minutes of content edits a month",
      "One standard feature set up: connect a booking service, calendar, or newsletter you already use",
      "Google Business Profile and core directory listings set up once",
      "Expanded local SEO setup at launch",
      "Monthly traffic & analytics summary",
    ],
    highlight: "Recommended",
  },
];

export const tierById = (id: TierId) => tiers.find((tier) => tier.id === id)!;
/** The lowest monthly price, for "Plans from $X/mo" in metadata and share copy. */
export const startingMonthly = Math.min(...tiers.map((tier) => tier.monthly));

/**
 * What a monthly plan costs over a number of months at standard rates: setup plus
 * the monthly payments. `setupWaived` is the founding client offer ($0 setup).
 * Excludes add-ons, extra work, taxes, and third-party charges.
 */
export const costOverMonths = (
  tier: Pick<Tier, "monthly" | "setupFee">,
  months: number,
  { setupWaived = false }: { setupWaived?: boolean } = {},
) => (setupWaived ? 0 : tier.setupFee) + tier.monthly * months;

/** Setup plus the six monthly payments of the initial commitment. */
export const commitmentCost = (
  tier: Tier,
  options?: { setupWaived?: boolean },
) => costOverMonths(tier, monthlyTerms.commitmentMonths, options);

/** Setup plus the first 12 monthly payments. */
export const firstYearCost = (tier: Tier, options?: { setupWaived?: boolean }) =>
  costOverMonths(tier, 12, options);

/**
 * Pay once / custom build. Every build is quoted individually, so only starting
 * prices are shown. Hosting and maintenance is optional: the client can host anywhere.
 * (The plan ID in links and the contact form stays "flat-fee".)
 */
export const flatFee = {
  buildFrom: 1995,
  careFrom: 49,
  features: [
    "Custom website, designed and built for you",
    "Scoped and quoted individually before any work starts",
    "The agreed deliverables transfer to you once the build is paid in full, subject to your signed agreement and any third-party licenses",
    "Basic SEO setup at launch: meta tags + Google Search Console",
    "Host it wherever you like, or add optional hosting and maintenance",
  ],
};

/** Starting cost of a custom build over a number of months, with or without optional care. */
export const customBuildCost = (
  months: number,
  { care = false }: { care?: boolean } = {},
) => flatFee.buildFrom + (care ? flatFee.careFrom * months : 0);

/** What every build includes, whichever path the client picks. */
export const everyBuild = [
  "Custom design around your business",
  "Looks right on phones, tablets, and desktops",
  "Contact or quote form and click-to-call",
  "Basic on-page SEO so Google can find you",
];

/** Rows for the full monthly comparison table. true = included, false = not, string = detail. */
export const comparison: {
  label: string;
  values: Record<TierId, boolean | string>;
}[] = [
  {
    label: "Custom website design and build",
    values: { basic: true, growth: true },
  },
  {
    label: "Pages at launch",
    values: { basic: "Up to 5", growth: "Up to 10" },
  },
  {
    label: "Mobile-friendly, click-to-call, contact or quote form",
    values: { basic: true, growth: true },
  },
  {
    label: "Hosting & domain management",
    values: { basic: true, growth: true },
  },
  {
    label: "SSL certificate (the padlock)",
    values: { basic: true, growth: true },
  },
  {
    label: "Security updates & uptime monitoring",
    values: { basic: true, growth: true },
  },
  {
    label: "Basic on-page SEO",
    values: { basic: true, growth: true },
  },
  {
    label: "Content edits included each month",
    values: { basic: "30 minutes", growth: "90 minutes" },
  },
  {
    label: "One standard feature set up (booking, calendar, or newsletter you already use)",
    values: { basic: false, growth: "Included" },
  },
  {
    label: "Google Business Profile & core directory listings",
    values: { basic: false, growth: "Included, one-time" },
  },
  {
    label: "Expanded local SEO setup",
    values: { basic: false, growth: "At launch" },
  },
  {
    label: "Traffic & analytics summary",
    values: { basic: false, growth: "Monthly" },
  },
  {
    label: "First six months, with setup",
    values: Object.fromEntries(
      tiers.map((tier) => [tier.id, money(commitmentCost(tier))]),
    ) as Record<TierId, string>,
  },
  {
    label: "First 12 months, with setup",
    values: Object.fromEntries(
      tiers.map((tier) => [tier.id, money(firstYearCost(tier))]),
    ) as Record<TierId, string>,
  },
];

/** "$150 one-time", "$150 each", "$75/mo", "$75/hr". */
export const addOnPrice = (addOn: AddOn) => {
  const amount = addOn.max
    ? moneyRange(addOn.min, addOn.max)
    : money(addOn.min);
  return addOn.unit === "/mo" || addOn.unit === "/hr"
    ? `${amount}${addOn.unit}`
    : `${amount} ${addOn.unit}`;
};
