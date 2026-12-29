/**
 * Every price on the site comes from this file. Change a number here and the plans, the other
 * services, the quote builder, the contact form, the FAQ, and the share text all follow.
 */

import { serviceById, type ServiceId } from "@/data/services";
import { inWords } from "@/lib/text";

/**
 * Whether these prices, and what each one covers, are approved for the public site. While it's false,
 * `npm run pages` won't build the live site (scripts/check-ready.mjs). Set it to true once they are.
 */
export const approvedToPublish: boolean = true;

export type TierId = "basic" | "growth" | "contractor-pro";

export type Tier = {
  id: TierId;
  name: string;
  monthly: number;
  setupFee: number;
  /** Pages included at launch. */
  pages: number;
  /** Minutes of content edits included each month. */
  editMinutes: number;
  /** How many of the priced site features below it sets up at no extra charge. `features` says so in words. */
  siteFeatures: number;
  /** The id of a price line this plan includes in full, whatever else is picked. */
  includesLine?: string;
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

/**
 * The one-time website. Both are starting prices: the build, paid once, and hosting and care after
 * launch, which are optional and monthly. (Its ID in links and in the contact form is still
 * "flat-fee", so old links keep working.)
 */
export const customBuild = { name: "Custom website", from: 1995, careFrom: 49, pages: 5 };

/**
 * Buying a monthly website outright. A starting price: the setup fee the client already paid comes off it, and
 * the monthly price of any months left in the commitment goes on. It's the one-time website's price for now,
 * but it's set on its own.
 */
export const buyoutFrom = 1995;

/** One page past a website's page count. A starting price. */
export const extraPageFrom = 150;

/** Setting up online booking on a website, once. The booking app's own charge is never in it. */
export const bookingSetup = 150;

/** One form with its own questions, once. Every website already has a contact form. */
export const customForm = 75;

/** Work past what a website includes, per hour: extra edits, changes to a one-time website, and so on. */
export const hourlyRate = 75;

export const money = (value: number) => `$${value.toLocaleString("en-US")}`;
export const moneyRange = (min: number, max: number) => (min === max ? money(min) : `${money(min)}–${money(max)}`);

/** The first two plans. `monthlyPlans` below has all three. */
export const tiers: Tier[] = [
  {
    id: "basic",
    name: "Basic",
    monthly: 149,
    setupFee: 299,
    pages: 5,
    editMinutes: 30,
    siteFeatures: 0,
    summary: "A professional site, kept online and secure. Best if your info rarely changes.",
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
    siteFeatures: 1,
    summary: "For contractors who add new jobs, photos, or seasonal offers now and then.",
    includesPrevious: "Everything in Basic",
    features: [
      "1 site feature set up for you, such as an intake form for your trade or online booking",
      "Google Business Profile setup, included when you sign up",
      "Listed on Apple Maps, Bing, Yelp, and more, with matching info",
      "Monthly analytics & traffic summary",
    ],
    highlight: "Recommended",
  },
];

const growthPlan = tiers.find((tier) => tier.id === "growth")!;

/**
 * The third plan: everything in Growth, more edit time, and a managed estimator. On the pricing page it's a
 * shorter entry under the other two. The plan finder, the comparison table, the quote builder, and the
 * contact form treat it like any other plan.
 */
export const proPlan: Tier = {
  id: "contractor-pro",
  name: "Contractor Pro",
  monthly: 349,
  setupFee: 699,
  pages: growthPlan.pages,
  editMinutes: 120,
  siteFeatures: growthPlan.siteFeatures,
  includesLine: "managed-estimator",
  summary: `Everything in ${growthPlan.name}, with 120 minutes of content edits a month and a managed estimator on your site.`,
  includesPrevious: `Everything in ${growthPlan.name}`,
  features: ["A managed estimator on your site"],
};

/** Every monthly plan, smallest first. Each one includes everything in the one before it. */
export const monthlyPlans: Tier[] = [...tiers, proPlan];

export const tierById = (id: TierId) => monthlyPlans.find((tier) => tier.id === id)!;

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
export const planCost = (tier: Tier, months: number) => tier.setupFee + tier.monthly * months;
export const yearOne = (tier: Tier) => planCost(tier, 12);

/** What the one-time website includes. */
export const customBuildFeatures = [
  "Custom website, designed and built for you",
  "You own the site outright",
  "Basic SEO setup at launch: meta tags + Google Search Console",
  `Optional hosting and care after launch, from ${money(customBuild.careFrom)}/mo`,
  `Changes at ${money(hourlyRate)} an hour, when you need them`,
  "Move to a monthly plan any time",
];

/** What every website includes, whichever way the client pays. */
export const everyBuild = [
  `Up to ${customBuild.pages} pages designed around your business (${tierById("growth").pages} on Growth)`,
  "Looks right on phones, tablets, and desktops",
  "Contact form and click-to-call",
  "Basic on-page SEO: a clear title and description on every page",
];

/** The same line of the comparison table for each plan. */
const each = <T extends boolean | string>(value: (tier: Tier) => T) =>
  Object.fromEntries(monthlyPlans.map((tier) => [tier.id, value(tier)])) as Record<TierId, T>;

/** Rows for the monthly comparison table. true = included, false = not, string = detail. */
export const comparison: { label: string; values: Record<TierId, boolean | string> }[] = [
  { label: "Custom website build", values: each(() => true) },
  { label: "Pages at launch", values: each((tier) => `Up to ${tier.pages}`) },
  { label: "Content edits each month", values: each((tier) => `${tier.editMinutes} minutes`) },
  { label: "Hosting & domain management", values: each(() => true) },
  { label: "SSL certificate (the padlock)", values: each(() => true) },
  { label: "Security & software updates", values: each(() => true) },
  { label: "Uptime monitoring", values: each(() => true) },
  {
    label: "A site feature set up for you (an intake form for your trade, booking, or similar)",
    values: each((tier) => (tier.siteFeatures ? String(tier.siteFeatures) : false)),
  },
  {
    label: "Google Business Profile setup",
    values: { basic: false, growth: "Included, one-time", "contractor-pro": "Included, one-time" },
  },
  {
    label: "Apple Maps, Bing & Yelp listings",
    values: { basic: false, growth: "Included, one-time", "contractor-pro": "Included, one-time" },
  },
  {
    label: "Analytics & traffic summary",
    values: { basic: false, growth: "Monthly", "contractor-pro": "Monthly" },
  },
  {
    label: "A managed estimator on your site",
    values: each((tier) => tier.includesLine === "managed-estimator"),
  },
  {
    label: `The first ${inWords(monthlyTerms.commitmentMonths)} months, with setup`,
    values: each((tier) => money(planCost(tier, monthlyTerms.commitmentMonths))),
  },
  { label: "A full first year, with setup", values: each((tier) => money(yearOne(tier))) },
];

/** A price for one of the services in data/services.ts, paid once, every month, or both. */
export type PriceLine = {
  /** Its name in the quote builder's links: /pricing/?plan=none&add=project-profile*2 */
  id: string;
  service: ServiceId;
  name: string;
  /** What's paid once. With no number here or in `monthly`, it's "By quote". */
  min?: number;
  max?: number;
  /** Marks a starting price: "from $995". */
  from?: boolean;
  /** What that pays for: building a tool, getting one ready to use, or a job done once. */
  pays?: "to build" | "setup" | "one time";
  /** What's paid every month, on its own or after the setup. */
  monthly?: { min: number; from?: boolean };
  /** What one of them is, when someone might want several: "$349 per job", "$75 per form", "$75 per hour". */
  each?: "job" | "quote" | "form" | "hour";
  /** What each end of a range is for: "$425 for two quotes, $450 for three". */
  ends?: { min: string; max: string };
  /** Isn't open yet, even though its service is. */
  planned?: boolean;
  /** Something a website can have built in. A plan can include some of these: see `siteFeatures`. */
  siteFeature?: boolean;
  covers: string;
};

export const priceLines: PriceLine[] = [
  // The website prices are only listed in the quote builder.
  {
    id: "online-booking",
    service: "websites",
    name: "Online booking setup",
    min: bookingSetup,
    pays: "one time",
    siteFeature: true,
    covers: "We connect Square, Calendly, or the app you already use, with Book Now on every page.",
  },
  {
    id: "custom-form",
    service: "websites",
    name: "Custom form",
    min: customForm,
    pays: "one time",
    each: "form",
    siteFeature: true,
    covers:
      "A form with its own questions, like a quote request, job application, or intake form, sent to your inbox. Every website already has a contact form.",
  },
  {
    // Only for the one-time website. The monthly plans already include it.
    id: "care",
    service: "websites",
    name: "Hosting and care",
    monthly: { min: customBuild.careFrom, from: true },
    covers: "Your site kept online, secure, and up to date. It's optional, and edits are separate.",
  },
  {
    // For any website. The quote builder counts it in hours a month.
    id: "extra-work",
    service: "websites",
    name: "Extra edits or other work",
    monthly: { min: hourlyRate },
    each: "hour",
    covers: "Anything past what's included. Quoted before it starts, and billed only when you use it.",
  },
  {
    id: "estimator-setup",
    service: "estimators",
    name: "Existing estimator setup",
    min: 249,
    max: 399,
    pays: "one time",
    covers:
      "An estimator you buy from another company. We set it up, put it on your website, match your brand, test it, and show you how to use it. You pay that company directly.",
  },
  {
    id: "managed-estimator",
    service: "estimators",
    name: "Managed estimator",
    min: 499,
    pays: "setup",
    monthly: { min: 99 },
    covers:
      "An estimator we run for you, set up for your company. You pay by the month to use it, and the software stays ours. What each month includes goes in writing first.",
  },
  {
    id: "custom-estimator",
    service: "estimators",
    name: "Custom estimator",
    min: 995,
    from: true,
    pays: "to build",
    covers:
      "One tightly limited estimator, built for you: a short, fixed list of questions that ends in a ballpark price.",
  },
  {
    id: "3d-viewer",
    service: "configurators",
    name: "Simple 3D viewer",
    min: 750,
    from: true,
    pays: "to build",
    covers: "We put a web-ready 3D model you already have on your website, for people to turn around and zoom in on.",
  },
  {
    id: "3d-configurator",
    service: "configurators",
    name: "Limited 3D configurator",
    min: 2995,
    from: true,
    pays: "to build",
    covers: "A project in 3D with a set list of materials, colors, and sizes to pick from.",
  },
  {
    id: "custom-3d",
    service: "configurators",
    name: "Fully custom 3D",
    pays: "to build",
    covers: "New shapes, complex pricing, connections to other software, or rules of your own.",
  },
  {
    id: "project-profile",
    service: "case-studies",
    name: "Single project profile",
    min: 349,
    pays: "one time",
    each: "job",
    covers:
      "We interview you about one finished job, write its story, and put your photos in order, ready for your website.",
  },
  {
    id: "marketing-package",
    service: "marketing-packages",
    name: "Project marketing package",
    min: 795,
    pays: "one time",
    each: "job",
    covers:
      "Everything in a project profile, put on your website, plus a branded PDF case study, a one-page sales sheet, five social media posts, and a description to reuse in proposals.",
  },
  {
    id: "marketing-monthly",
    service: "marketing-packages",
    name: "Two marketing packages a month",
    monthly: { min: 1395 },
    covers: "Two finished jobs every month, each with the whole package.",
  },
  {
    id: "lumber-check",
    service: "lumber-comparison",
    name: "Quick lumber quote check",
    min: 150,
    pays: "one time",
    each: "quote",
    covers: "We look over one quote you've been given and send you a short written note.",
  },
  {
    id: "lumber-comparison",
    service: "lumber-comparison",
    name: "Complete lumber comparison",
    min: 425,
    max: 450,
    pays: "one time",
    each: "job",
    ends: { min: "two quotes", max: "three" },
    covers:
      "Two or three comparable quotes for the same job, line by line in a spreadsheet, with a short written summary and a call to go over them.",
  },
  {
    id: "builder-partnership",
    service: "lumber-comparison",
    name: "Builder partnership",
    monthly: { min: 1100 },
    covers: "Three complete lumber comparisons a month, within a size and turnaround we agree on in writing.",
  },
  {
    id: "automation",
    service: "automation",
    name: "Business automation",
    min: 495,
    max: 795,
    pays: "one time",
    ends: { min: "one straightforward task", max: "two or three connected tasks" },
    covers: "Office tasks set up so you don't do them by hand.",
  },
  {
    id: "automation-complex",
    service: "automation",
    name: "More complex automation",
    min: 1495,
    from: true,
    pays: "one time",
    covers: "For more complex connections between the software you use.",
  },
  {
    id: "automation-upkeep",
    service: "automation",
    name: "Optional automation upkeep",
    monthly: { min: 99, from: true },
    covers:
      "$99 for basic monitoring and repairs. $199 adds limited improvements. From $249 for several tasks with priority support.",
  },
  {
    id: "custom-software",
    service: "custom-software",
    name: "Custom contractor software",
    pays: "to build",
    covers:
      "A tool built around how your company works. A paid planning step comes first, and we quote the build from that.",
  },
  {
    id: "software-upkeep",
    service: "custom-software",
    name: "Custom software maintenance",
    monthly: { min: 199, from: true },
    covers: "Looking after it once it's built. We set what that covers, and the price, for each tool.",
  },
];

export const linesFor = (service: ServiceId) => priceLines.filter((line) => line.service === service);

/** Whether people can only ask about it for now. */
export const isPlanned = (line: PriceLine) => line.planned || serviceById(line.service).status === "planned";

const amount = ({ min, max, from }: { min: number; max?: number; from?: boolean }) =>
  from ? `from ${money(min)}` : moneyRange(min, max ?? min);

/** The number to show first: "from $995", "$425–$450", "$1,100", or "By quote". `linePays` says what it pays for. */
export const linePrice = ({ min, max, from, monthly }: PriceLine) =>
  min !== undefined ? amount({ min, max, from }) : monthly ? amount(monthly) : "By quote";

/** Reads on from `linePrice`: "one time", "a month", "setup, then $99 a month". Empty when it's by quote. */
export const linePays = ({ min, pays, monthly }: PriceLine) => {
  if (min === undefined) return monthly ? "a month" : "";
  return monthly ? `${pays}, then ${amount(monthly)} a month` : (pays ?? "");
};

/** All of it in a few characters, for lists: "$349", "$499 setup + $99/mo", "$1,100/mo". */
export const lineBrief = (line: PriceLine) => {
  if (line.min === undefined) return line.monthly ? `${amount(line.monthly)}/mo` : "By quote";
  return line.monthly ? `${linePrice(line)} setup + ${amount(line.monthly)}/mo` : linePrice(line);
};

/** "$425 for two quotes, $450 for three", or nothing when a price isn't split that way. */
export const priceSplit = ({ min, max, ends }: PriceLine) =>
  ends && min !== undefined && max !== undefined ? `${money(min)} for ${ends.min}, ${money(max)} for ${ends.max}` : "";

/** What a price covers, ending with the reason for a range when there is one. */
export const lineCovers = (line: PriceLine) => (line.ends ? `${line.covers} ${priceSplit(line)}.` : line.covers);

/** One short price for a whole service: its only one-time price, or where they start. */
export function servicePrice(service: ServiceId) {
  const priced = linesFor(service).filter((line) => line.min !== undefined);
  if (!priced.length) return "By quote";
  return priced.length === 1 ? linePrice(priced[0]) : `from ${money(Math.min(...priced.map((line) => line.min!)))}`;
}

/**
 * "What you pay, and when" on the pricing page. It keeps three things apart: what's paid once, what's
 * paid every month, and what goes to other companies. Whatever has no monthly price says it's quoted.
 */
export type ChargeId = "once" | "monthly" | "others";

export const chargeColumns: { id: ChargeId; name: string; detail: string }[] = [
  { id: "once", name: "Paid once", detail: "Setup, or the build" },
  { id: "monthly", name: "Every month", detail: "Hosting, care, and upkeep" },
  { id: "others", name: "Other companies", detail: "Never in our price" },
];

const lineById = (id: string) => priceLines.find((line) => line.id === id)!;
const once = (id: string) => linePrice(lineById(id));
const monthly = (id: string) => amount(lineById(id).monthly!);
/** Its name in the table, which says so if it isn't open yet. */
const named = (id: string, label = lineById(id).name) => (isPlanned(lineById(id)) ? `${label} (planned)` : label);

export const charges: { label: string; values: Record<ChargeId, string> }[] = [
  ...monthlyPlans.map((tier) => ({
    label: `${tier.name} website`,
    values: {
      once: `${money(tier.setupFee)} setup`,
      monthly: `${money(tier.monthly)}, with ${tier.includesLine ? "hosting, care, and a managed estimator" : "hosting and care"}`,
      others: tier.includesLine ? "Any paid app you connect, or software the estimator uses" : "Any paid app you connect",
    },
  })),
  {
    label: customBuild.name,
    values: {
      once: `from ${money(customBuild.from)}`,
      monthly: `If you want hosting and care, from ${money(customBuild.careFrom)}`,
      others: "Any paid app you connect",
    },
  },
  {
    label: "Extra website pages or work",
    values: {
      once: `from ${money(extraPageFrom)} a page`,
      monthly: `${money(hourlyRate)} an hour, only when you use it`,
      others: "Any paid app you connect",
    },
  },
  {
    label: "Online booking or a custom form",
    values: {
      once: `${money(bookingSetup)}, or ${money(customForm)} a form (${tierById("growth").name} and ${proPlan.name} each include one)`,
      monthly: "Nothing",
      others: "The booking app or form service, if it charges",
    },
  },
  {
    label: named("project-profile", "Project profile"),
    values: { once: once("project-profile"), monthly: "Nothing", others: "Nothing" },
  },
  {
    label: named("lumber-comparison", "Lumber check or comparison"),
    values: { once: `${once("lumber-check")}, or ${once("lumber-comparison")}`, monthly: "Nothing", others: "Nothing" },
  },
  {
    label: named("builder-partnership"),
    values: { once: "Nothing", monthly: monthly("builder-partnership"), others: "Nothing" },
  },
  {
    label: named("estimator-setup"),
    values: { once: once("estimator-setup"), monthly: "Nothing to us", others: "The estimator itself" },
  },
  {
    label: named("managed-estimator"),
    values: {
      once: `${once("managed-estimator")} setup`,
      monthly: monthly("managed-estimator"),
      others: "Any paid software it uses",
    },
  },
  {
    label: named("custom-estimator"),
    values: {
      once: once("custom-estimator"),
      monthly: "If you want upkeep, quoted separately",
      others: "Any paid software it uses",
    },
  },
  {
    label: named("3d-viewer", "3D viewer or configurator"),
    values: {
      once: `${once("3d-viewer")}, or ${once("3d-configurator")} with choices`,
      monthly: "Hosting and upkeep, quoted separately",
      others: "Any paid software it uses",
    },
  },
  {
    label: named("marketing-package", "Marketing package"),
    values: {
      once: once("marketing-package"),
      monthly: `Nothing, or ${monthly("marketing-monthly")} for two a month`,
      others: "Photography, printing, and ads",
    },
  },
  {
    label: named("automation"),
    values: {
      once: `${once("automation")}, or ${once("automation-complex")} for complex connections`,
      monthly: `If you want upkeep, ${monthly("automation-upkeep")}`,
      others: "The software it connects",
    },
  },
  {
    label: named("custom-software", "Custom software"),
    values: {
      once: "By quote, after a paid planning step",
      monthly: `Maintenance, ${monthly("software-upkeep")}`,
      others: "Any paid software it uses",
    },
  },
  {
    label: named("custom-3d"),
    values: { once: "By quote", monthly: "Hosting and upkeep, quoted separately", others: "Any paid software it uses" },
  },
];
