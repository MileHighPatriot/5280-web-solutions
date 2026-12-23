import {
  addOns,
  type AddOn,
  customBuild,
  extraPagePrice,
  money,
  moneyRange,
  tierById,
  tiers,
  type TierId,
} from "@/data/pricing";

/**
 * The arithmetic behind the quote builder on /pricing/ and the quote attached to the contact form.
 * Every price comes from data/pricing.ts. Which add-ons a plan already includes is spelled out in
 * the plan feature lists there and repeated below in a form a computer can add up, so if a plan's
 * features change, change these too.
 */
export type PlanId = TierId | "flat-fee";

export type Quote = {
  plan: PlanId;
  /** Null means "whatever the plan includes". */
  pages: number | null;
  /** How many of each add-on, by id. Extra work is counted in hours a month. */
  picks: Record<string, number>;
};

/** `from` marks a starting price: `min` is known, and the real figure can be higher. */
export type Range = { min: number; max: number; from?: boolean };

export const planIds: PlanId[] = [...tiers.map((tier) => tier.id), "flat-fee"];
export const isPlan = (value: string | null | undefined): value is PlanId => planIds.includes(value as PlanId);
export const tierOf = (plan: PlanId) => tiers.find((tier) => tier.id === plan);
export const planName = (plan: PlanId) => tierOf(plan)?.name ?? "Custom build";

export const pagesIncluded: Record<PlanId, number> = {
  basic: tierById("basic").pages,
  growth: tierById("growth").pages,
  "flat-fee": customBuild.pages,
};

/** Add-ons that come with the plan. */
const included: Record<PlanId, string[]> = {
  basic: ["care"],
  growth: ["care", "google-business-profile", "directory-listings"],
  "flat-fee": [],
};

/** "1 site feature set up free" on Growth, chosen from featureIds. */
export const freeFeatures: Record<PlanId, number> = { basic: 0, growth: 1, "flat-fee": 0 };
export const featureIds = ["online-booking", "events-calendar", "online-giving", "newsletter", "custom-form"];

/** Extra pages are set with the page counter. */
export const pickable = addOns.filter((addOn) => addOn.id !== "extra-page");

const isMonthly = (addOn: AddOn) => addOn.unit === "/mo" || addOn.unit === "/hour";
/** Add-ons you can have more than one of. */
export const isCounted = (addOn: AddOn) => addOn.unit === "each" || addOn.unit === "/hour";
export const isIncluded = (plan: PlanId, id: string) => included[plan].includes(id);
export const pageCount = (quote: Quote) => quote.pages ?? pagesIncluded[quote.plan];

const zero: Range = { min: 0, max: 0 };
const add = (a: Range, b: Range): Range => ({ min: a.min + b.min, max: a.max + b.max, from: a.from || b.from });
const times = ({ min, max, from }: Range, n: number): Range => (n ? { min: min * n, max: max * n, from } : zero);
const priceOf = (addOn: AddOn): Range => ({ min: addOn.min, max: addOn.max ?? addOn.min, from: addOn.from });
export const showRange = ({ min, max, from }: Range) => (from ? `from ${money(min)}` : moneyRange(min, max));

const find = (id: string) => addOns.find((addOn) => addOn.id === id)!;

/** How many of each picked feature the plan sets up free. The dearest ones go first, in the client's favour. */
export function freeCounts({ plan, picks }: Quote): Record<string, number> {
  const units = featureIds
    .flatMap((id) => Array.from({ length: picks[id] ?? 0 }, () => id))
    .sort((a, b) => priceOf(find(b)).min - priceOf(find(a)).min)
    .slice(0, freeFeatures[plan]);
  const counts: Record<string, number> = {};
  for (const id of units) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}

export type Line = {
  id: string;
  label: string;
  price: Range;
  monthly?: boolean;
  /** Why it costs nothing, when it does. */
  free?: string;
};

export type Total = {
  lines: Line[];
  once: Range;
  monthly: Range;
  firstYear: Range;
  /** The first year for a founding client, whose setup is free. Only on a monthly plan. */
  founding?: Range;
};

export function priceQuote(quote: Quote): Total {
  const tier = tierOf(quote.plan);
  const lines: Line[] = tier
    ? [
        {
          id: "setup",
          label: `${tier.name} setup, design, and build`,
          price: { min: tier.setupFee, max: tier.setupFee },
        },
        { id: "plan", label: `${tier.name} plan`, price: { min: tier.monthly, max: tier.monthly }, monthly: true },
      ]
    : [
        {
          id: "setup",
          label: "Custom build, yours outright",
          price: { min: customBuild.from, max: customBuild.from, from: true },
        },
      ];

  const extraPages = Math.max(0, pageCount(quote) - pagesIncluded[quote.plan]);
  if (extraPages) {
    lines.push({
      id: "extra-page",
      label: extraPages === 1 ? "1 extra page" : `${extraPages} extra pages`,
      price: times(priceOf(extraPagePrice), extraPages),
    });
  }

  const free = freeCounts(quote);
  for (const addOn of pickable) {
    const count = quote.picks[addOn.id] ?? 0;
    if (!count || isIncluded(quote.plan, addOn.id)) continue;
    const freeOnes = free[addOn.id] ?? 0;
    lines.push({
      id: addOn.id,
      label:
        addOn.unit === "/hour"
          ? `${count} extra ${count === 1 ? "hour" : "hours"} a month`
          : count > 1
            ? `${addOn.name} × ${count}`
            : addOn.name,
      price: times(priceOf(addOn), count - freeOnes),
      monthly: isMonthly(addOn),
      free: freeOnes
        ? freeOnes === count
          ? `Free with ${planName(quote.plan)}`
          : `${freeOnes} free with ${planName(quote.plan)}`
        : undefined,
    });
  }

  const sum = (monthly: boolean) =>
    lines.filter((line) => Boolean(line.monthly) === monthly).reduce((total, line) => add(total, line.price), zero);
  const once = sum(false);
  const monthly = sum(true);
  const firstYear = add(once, times(monthly, 12));
  return {
    lines,
    once,
    monthly,
    firstYear,
    founding: tier && add(firstYear, { min: -tier.setupFee, max: -tier.setupFee }),
  };
}

/**
 * The next plan up, when it would cost less in the first year for the same list. Each plan includes
 * everything in the one before it, so moving up is a true like-for-like; moving down never is,
 * because it drops things the list doesn't show. The bigger plan's extra edit time replaces the
 * extra hours it covers.
 */
export function betterPlan(quote: Quote): { quote: Quote; saves: number } | null {
  const at = tiers.findIndex((tier) => tier.id === quote.plan);
  const next = at < 0 ? undefined : tiers[at + 1];
  if (!next) return null;
  const { "extra-work": hours = 0, ...picks } = quote.picks;
  const hoursLeft = hours - Math.floor((next.editMinutes - tiers[at].editMinutes) / 60);
  if (hoursLeft > 0) picks["extra-work"] = hoursLeft;
  const moved: Quote = { plan: next.id, pages: pageCount(quote), picks };
  const middle = ({ firstYear }: Total) => (firstYear.min + firstYear.max) / 2;
  const saves = middle(priceQuote(quote)) - middle(priceQuote(moved));
  return saves > 0 ? { quote: moved, saves } : null;
}

/* A quote as a link: ?plan=growth&pages=12&add=online-booking,custom-form*2 */

export function quoteParams(quote: Quote): string {
  const picks = pickable.filter((addOn) => quote.picks[addOn.id]);
  const parts = [`plan=${quote.plan}`, `pages=${pageCount(quote)}`];
  if (picks.length) {
    parts.push(`add=${picks.map(({ id }) => (quote.picks[id] > 1 ? `${id}*${quote.picks[id]}` : id)).join(",")}`);
  }
  return parts.join("&");
}

export const MAX_PAGES = 40;
export const MAX_EACH = 12;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n)));

/** Reads a quote from a link, ignoring anything it doesn't recognise. Null when there isn't one. */
export function readQuote(params: URLSearchParams): Quote | null {
  const plan = params.get("plan");
  if (!isPlan(plan) || !params.has("pages")) return null;
  const pages = Number(params.get("pages"));
  const picks: Record<string, number> = {};
  for (const part of (params.get("add") ?? "").split(",")) {
    const [id, count] = part.split("*");
    const addOn = pickable.find((item) => item.id === id);
    if (addOn) picks[id] = isCounted(addOn) ? clamp(Number(count) || 1, 1, MAX_EACH) : 1;
  }
  const wanted = Number.isFinite(pages) && pages > 0 ? clamp(pages, 1, MAX_PAGES) : null;
  return { plan, pages: wanted === pagesIncluded[plan] ? null : wanted, picks };
}

/** The quote in words, for a text message or the form that emails it. */
export function quoteText(quote: Quote): string {
  const { lines, once, monthly, firstYear } = priceQuote(quote);
  const pages = pageCount(quote);
  return [
    `${planName(quote.plan)}, ${pages} ${pages === 1 ? "page" : "pages"}`,
    ...lines
      .filter((line) => line.id !== "setup" && line.id !== "plan")
      .map(
        (line) =>
          `${line.label}: ${line.price.max ? `${showRange(line.price)}${line.monthly ? "/mo" : ""}` : line.free}`,
      ),
    `One time: ${showRange(once)}`,
    ...(monthly.max ? [`Monthly: ${showRange(monthly)}`] : []),
    `Full first year: ${showRange(firstYear)}`,
  ].join("\n");
}
