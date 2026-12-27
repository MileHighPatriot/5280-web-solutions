/**
 * Every price on the site comes from this file. Change a number here and the
 * plans, quote builder, contact form, FAQ, and share text all follow.
 */

import { inWords } from "@/lib/text";

export type TierId = "basic" | "growth";

export type Tier = {
  id: TierId;
  name: string;
  monthly: number;
  setupFee: number;
  /** Pages included at launch. */
  pages: number;
  /** Minutes of content edits included each month. */
  editMinutes: number;
  summary: string;
  /** Everything else it includes. `planFeatures` puts the pages and edits first. */
  features: string[];
  /** Short label for the tier this one builds on, e.g. "Everything in Basic". */
  includesPrevious?: string;
  highlight?: string;
};

/**
 * Monthly plans start with a commitment that begins at launch, then go month-to-month. From launch on, an
 * invoice is emailed each month, and it's due this many days later.
 */
export const monthlyTerms = { commitmentMonths: 6, noticeDays: 30, invoiceDueDays: 7 };

/** Work past what a plan includes, per hour: extra edits, changes to a custom build, and so on. */
export const hourlyRate = 75;

/**
 * The one-time option. Both prices are starting prices, and the hosting is optional.
 * (Its ID in links and in the contact form is still "flat-fee", so old links keep working.)
 */
export const customBuild = {
  from: 1995,
  careFrom: 49,
  pages: 5,
};

/**
 * Buying a monthly site outright. A starting price: the setup fee the client already paid comes off it, and
 * the monthly price of any months left in the commitment goes on. It's the custom build's price for now, but
 * it's set on its own.
 */
export const buyoutFrom = 1995;

export const money = (value: number) => `$${value.toLocaleString("en-US")}`;
export const moneyRange = (min: number, max: number) =>
  min === max ? money(min) : `${money(min)}–${money(max)}`;

export type AddOnGroup = "launch" | "features" | "design" | "ongoing";

export type AddOn = {
  id: string;
  name: string;
  min: number;
  max?: number;
  /** Marks a starting price: "from $150 each". */
  from?: boolean;
  unit: "one-time" | "each" | "/mo" | "/hour";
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
    from: true,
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
      "Designs that match your site, with a QR code that links straight to it. The print shop has to approve the file before anything is printed.",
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
    id: "care",
    name: "Hosting & maintenance",
    min: customBuild.careFrom,
    from: true,
    unit: "/mo",
    group: "ongoing",
    description:
      "Your site kept online, secure, and up to date. Optional with a custom build.",
  },
  {
    id: "extra-work",
    name: "Extra edits or other work",
    min: hourlyRate,
    unit: "/hour",
    group: "ongoing",
    description:
      "Anything past what's included. Quoted before it starts, and billed only when you use it.",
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

/** Site features Growth sets up for free (normally à la carte). */
const includedFeatures =
  "online booking, events calendar, giving page, newsletter, or custom form";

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
      "Hosting & domain management",
      "Security & software updates",
      "Uptime monitoring",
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
      "For businesses that update hours, menus, photos, or promos now and then.",
    includesPrevious: "Everything in Basic",
    features: [
      `1 site feature set up free: ${includedFeatures}`,
      "Google Business Profile setup, included when you sign up",
      "Listed on Apple Maps, Bing, Yelp, and more, with matching info",
      "Monthly analytics & traffic summary",
    ],
    highlight: "Recommended",
  },
];

export const tierById = (id: TierId) => tiers.find((tier) => tier.id === id)!;

/** What a plan includes, in the order it's listed. */
export const planFeatures = (tier: Tier) => [
  `Up to ${tier.pages} pages at launch`,
  `${tier.editMinutes} minutes of content edits a month`,
  ...tier.features,
];

/** The lowest monthly price, for page descriptions and share text. */
export const startingMonthly = Math.min(...tiers.map((tier) => tier.monthly));
export const fromPrice = `${money(startingMonthly)}/mo`;

/** Setup plus so many months, so the real cost is never a surprise. */
export const planCost = (tier: Tier, months: number) =>
  tier.setupFee + tier.monthly * months;
export const yearOne = (tier: Tier) => planCost(tier, 12);

/** What a custom build includes. */
export const customBuildFeatures = [
  "Custom website, designed and built for you",
  "You own the site outright",
  "Basic SEO setup at launch: meta tags + Google Search Console",
  "Optional hosting and maintenance after launch",
  `Changes at ${money(hourlyRate)} an hour, when you need them`,
  "Upgrade to a monthly plan any time",
];

/** What every build includes, whichever path the client picks. */
export const everyBuild = [
  `Up to ${customBuild.pages} pages designed around your business (${tierById("growth").pages} on Growth)`,
  "Looks right on phones, tablets, and desktops",
  "Contact form and click-to-call",
  "Basic on-page SEO so Google can find you",
];

/** The same line of the comparison table for each plan. */
const each = (value: (tier: Tier) => string) =>
  Object.fromEntries(tiers.map((tier) => [tier.id, value(tier)])) as Record<
    TierId,
    string
  >;

/** Rows for the monthly comparison table. true = included, false = not, string = detail. */
export const comparison: {
  label: string;
  values: Record<TierId, boolean | string>;
}[] = [
  {
    label: "Custom website build",
    values: { basic: true, growth: true },
  },
  {
    label: "Pages at launch",
    values: each((tier) => `Up to ${tier.pages}`),
  },
  {
    label: "Content edits each month",
    values: each((tier) => `${tier.editMinutes} minutes`),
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
    label: "Security & software updates",
    values: { basic: true, growth: true },
  },
  {
    label: "Uptime monitoring",
    values: { basic: true, growth: true },
  },
  {
    label: "Site features set up free (booking, calendar, giving, and more)",
    values: { basic: false, growth: "1" },
  },
  {
    label: "Google Business Profile setup",
    values: { basic: false, growth: "Included, one-time" },
  },
  {
    label: "Apple Maps, Bing & Yelp listings",
    values: { basic: false, growth: "Included, one-time" },
  },
  {
    label: "Analytics & traffic summary",
    values: { basic: false, growth: "Monthly" },
  },
  {
    label: `The first ${inWords(monthlyTerms.commitmentMonths)} months, with setup`,
    values: each((tier) =>
      money(planCost(tier, monthlyTerms.commitmentMonths)),
    ),
  },
  {
    label: "A full first year, with setup",
    values: each((tier) => money(yearOne(tier))),
  },
];

/** "$150 one-time", "from $150 each", "$75/mo", "$75/hour". */
export const addOnPrice = (addOn: AddOn) => {
  const amount = addOn.from
    ? `from ${money(addOn.min)}`
    : moneyRange(addOn.min, addOn.max ?? addOn.min);
  return addOn.unit.startsWith("/")
    ? `${amount}${addOn.unit}`
    : `${amount} ${addOn.unit}`;
};

/**
 * "Your other options" table on the pricing page: a Growth plan next to doing it yourself and
 * hiring a Denver agency. DIY is the Wix and Squarespace plans a small business would actually
 * use, billed yearly (Squarespace $16–$39, Wix $17–$39). Agency is starting prices published by
 * Denver web design firms: custom builds from about $5,000, care plans about $99–$760/mo.
 * Recheck these about once a year and update `alternativesCheckedOn`.
 */
export const alternativesCheckedOn = "September 2026";
const diy = { monthlyMin: 16, monthlyMax: 39 };
const agency = { buildMin: 5000, buildMax: 10000, careMin: 100, careMax: 350 };
const growth = tierById("growth");

export type AlternativeId = "diy" | "us" | "agency";

export const alternativeColumns: {
  id: AlternativeId;
  name: string;
  detail: string;
}[] = [
  { id: "diy", name: "Do it yourself", detail: "Wix, Squarespace & similar" },
  {
    id: "us",
    name: `Our ${growth.name} plan`,
    detail: `${money(growth.monthly)}/mo + ${money(growth.setupFee)} setup`,
  },
  { id: "agency", name: "Denver agency", detail: "Typical custom build" },
];

export const alternatives: {
  label: string;
  values: Record<AlternativeId, boolean | string>;
}[] = [
  {
    label: "Upfront cost",
    values: {
      diy: "$0, plus your time",
      us: `${money(growth.setupFee)} setup`,
      agency: `${moneyRange(agency.buildMin, agency.buildMax)}+`,
    },
  },
  {
    label: "Monthly cost",
    values: {
      diy: `${moneyRange(diy.monthlyMin, diy.monthlyMax)} for the builder`,
      us: `${money(growth.monthly)}, all in`,
      agency: `${moneyRange(agency.careMin, agency.careMax)}+ for a care plan`,
    },
  },
  {
    label: "A full first year, all in",
    values: {
      diy: `About ${moneyRange(diy.monthlyMin * 12, diy.monthlyMax * 12)}, plus your weekends`,
      us: money(yearOne(growth)),
      agency: `About ${moneyRange(agency.buildMin + agency.careMin * 12, agency.buildMax + agency.careMax * 12)}+`,
    },
  },
  {
    label: "Who designs & builds it",
    values: {
      diy: "You, from a template",
      us: "A local developer, custom for you",
      agency: "An agency team",
    },
  },
  {
    label: "Who makes changes",
    values: {
      diy: "You",
      us: `We do, ${growth.editMinutes} minutes a month included`,
      agency: "Their team, often billed by the hour",
    },
  },
  {
    label: "Google Business Profile & listings set up",
    values: { diy: false, us: true, agency: "Usually extra" },
  },
  {
    label: "Hosting, security & updates",
    values: { diy: true, us: true, agency: "With a care plan" },
  },
  {
    label: "Hand-built to load fast on phones",
    values: { diy: "Depends on the template", us: true, agency: true },
  },
  {
    label: "Who you talk to",
    values: {
      diy: "A support chat",
      us: "Your developer, directly",
      agency: "Usually an account manager",
    },
  },
];
