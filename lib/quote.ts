import {
  customBuild,
  extraPageFrom,
  isPlanned,
  money,
  moneyRange,
  monthlyPlans,
  type PriceLine,
  priceLines,
  tierById,
  type TierId,
} from "@/data/pricing";
import { sentence } from "@/lib/text";

/**
 * The arithmetic behind the quote builder on /pricing/ and the quote attached to the contact form.
 * Every price comes from data/pricing.ts. Anything without a price there is listed "By quote" and
 * stays out of the totals.
 */

/** A website plan, the one-time website, or no website at all: just some of the other services. */
export type PlanId = TierId | "flat-fee" | "none";

export type Quote = {
  plan: PlanId;
  /** Null means "whatever the plan includes". */
  pages: number | null;
  /** How many of each price line, by id. Extra work is counted in hours a month. */
  picks: Record<string, number>;
};

/** `from` marks a starting price: `min` is known, and the real figure can be higher. */
export type Range = { min: number; max: number; from?: boolean };

export const planIds: PlanId[] = [...monthlyPlans.map((tier) => tier.id), "flat-fee", "none"];
export const isPlan = (value: string | null | undefined): value is PlanId => planIds.includes(value as PlanId);
export const tierOf = (plan: PlanId) => monthlyPlans.find((tier) => tier.id === plan);
export const planName = (plan: PlanId) => tierOf(plan)?.name ?? (plan === "flat-fee" ? customBuild.name : "No website");

export const pagesIncluded: Record<PlanId, number> = {
  basic: tierById("basic").pages,
  growth: tierById("growth").pages,
  "contractor-pro": tierById("contractor-pro").pages,
  "flat-fee": customBuild.pages,
  none: 0,
};
export const pageCount = (quote: Quote) => (quote.plan === "none" ? 0 : (quote.pages ?? pagesIncluded[quote.plan]));

/** "Growth, 10 pages", or "No website" when it's only the other services. */
export function quoteTitle(quote: Quote) {
  const pages = pageCount(quote);
  return quote.plan === "none" ? "No website" : `${planName(quote.plan)}, ${pages} ${pages === 1 ? "page" : "pages"}`;
}

const zero: Range = { min: 0, max: 0 };
const add = (a: Range, b: Range): Range => ({ min: a.min + b.min, max: a.max + b.max, from: a.from || b.from });
const times = ({ min, max, from }: Range, n: number): Range => ({ min: min * n, max: max * n, from });
const flat = (value: number): Range => ({ min: value, max: value });
export const showRange = ({ min, max, from }: Range) => (from ? `from ${money(min)}` : moneyRange(min, max));

/**
 * Whether a price goes with this way to start. Hosting and care is only for the one-time website, since
 * the monthly plans include it. Site features and extra work need a website to go on.
 */
export const goesWith = (plan: PlanId, line: PriceLine) =>
  line.service !== "websites" || plan === "flat-fee" || (plan !== "none" && line.id !== "care");
/** Whether the plan already includes this price in full, so picking it adds nothing. */
export const planIncludes = (plan: PlanId, line: PriceLine) => tierOf(plan)?.includesLine === line.id;
const picked = ({ plan, picks }: Quote) =>
  priceLines.filter((line) => picks[line.id] && goesWith(plan, line) && !planIncludes(plan, line));

/** How many of each picked site feature the plan already includes. The dearest go first, in the client's favor. */
export function includedCounts(quote: Quote): Record<string, number> {
  const counts: Record<string, number> = {};
  let left = tierOf(quote.plan)?.siteFeatures ?? 0;
  const features = picked(quote).filter((line) => line.siteFeature);
  for (const { id } of features.sort((a, b) => (b.min ?? 0) - (a.min ?? 0))) {
    const count = Math.min(left, quote.picks[id]);
    if (count) counts[id] = count;
    left -= count;
  }
  return counts;
}

export type Line = {
  id: string;
  label: string;
  /** What it costs once, and every month. With neither, it's by quote. */
  once?: Range;
  monthly?: Range;
  /** Set when the plan covers it: "Included with Growth", or "1 included with Growth" when there are more. */
  included?: string;
  /** Isn't open yet, so having it on the list is a question and not an order. */
  planned?: boolean;
};

export type Total = {
  lines: Line[];
  once: Range;
  monthly: Range;
  firstYear: Range;
  /** What's on the list without a price, so nobody takes the total for all of it. */
  byQuote: string[];
  /** What's on the list but isn't open yet. */
  planned: string[];
};

export function priceQuote(quote: Quote): Total {
  const tier = tierOf(quote.plan);
  const lines: Line[] = [];
  if (tier) {
    lines.push(
      { id: "setup", label: `${tier.name} setup, design, and build`, once: flat(tier.setupFee) },
      { id: "plan", label: `${tier.name} plan`, monthly: flat(tier.monthly) },
    );
    const extra = priceLines.find((line) => planIncludes(quote.plan, line));
    if (extra) lines.push({ id: extra.id, label: extra.name, once: zero, included: `Included with ${tier.name}` });
  } else if (quote.plan === "flat-fee") {
    lines.push({
      id: "setup",
      label: `${customBuild.name}, design and build`,
      once: { ...flat(customBuild.from), from: true },
    });
  }

  const extraPages = Math.max(0, pageCount(quote) - pagesIncluded[quote.plan]);
  if (extraPages) {
    lines.push({
      id: "extra-page",
      label: extraPages === 1 ? "1 extra page" : `${extraPages} extra pages`,
      once: times({ ...flat(extraPageFrom), from: true }, extraPages),
    });
  }

  const covered = includedCounts(quote);
  for (const line of picked(quote)) {
    const count = quote.picks[line.id];
    const free = covered[line.id] ?? 0;
    const { min, max, from, monthly } = line;
    lines.push({
      id: line.id,
      label:
        line.each === "hour"
          ? `${count} extra ${count === 1 ? "hour" : "hours"} a month`
          : count > 1
            ? `${line.name} × ${count}`
            : line.name,
      once: min === undefined ? undefined : times({ min, max: max ?? min, from }, count - free),
      monthly: monthly && times({ ...flat(monthly.min), from: monthly.from }, count),
      included: free ? `${free < count ? `${free} included` : "Included"} with ${planName(quote.plan)}` : undefined,
      planned: isPlanned(line),
    });
  }

  const sum = (when: "once" | "monthly") => lines.reduce((total, line) => add(total, line[when] ?? zero), zero);
  const once = sum("once");
  const monthly = sum("monthly");
  return {
    lines,
    once,
    monthly,
    firstYear: add(once, times(monthly, 12)),
    byQuote: lines.filter((line) => !line.once && !line.monthly).map((line) => line.label),
    planned: lines.filter((line) => line.planned).map((line) => line.label),
  };
}

/**
 * The next plan up, when it would cost less in the first year for the same list. Each plan includes
 * everything in the one before it, so moving up is a true like-for-like; moving down never is,
 * because it drops things the list doesn't show. The bigger plan's extra edit time replaces the
 * extra hours it covers.
 */
export function betterPlan(quote: Quote): { quote: Quote; saves: number } | null {
  const at = monthlyPlans.findIndex((tier) => tier.id === quote.plan);
  const next = at < 0 ? undefined : monthlyPlans[at + 1];
  if (!next) return null;
  const { "extra-work": hours = 0, ...picks } = quote.picks;
  const hoursLeft = hours - Math.floor((next.editMinutes - monthlyPlans[at].editMinutes) / 60);
  if (hoursLeft > 0) picks["extra-work"] = hoursLeft;
  const moved: Quote = { plan: next.id, pages: pageCount(quote), picks };
  const saves = priceQuote(quote).firstYear.min - priceQuote(moved).firstYear.min;
  return saves > 0 ? { quote: moved, saves } : null;
}

/** What one line costs: "$499", "$249/mo", "$499 + $99/mo", "Included", or "By quote". */
export const showLine = ({ once, monthly, included }: Line) =>
  [once?.max && showRange(once), monthly && `${showRange(monthly)}/mo`].filter(Boolean).join(" + ") ||
  (included ? "Included" : "By quote");

/** The same in the middle of a sentence: "included with Growth", "$75 (1 included with Growth)", "by quote". */
const lineInText = (line: Line) => {
  const text = line.included && !line.once?.max ? line.included : showLine(line);
  const more = line.included && text !== line.included ? ` (${line.included})` : "";
  return text.charAt(0).toLowerCase() + text.slice(1) + more;
};

/** True when there's something on the list and none of it has a price, so "$0" would be wrong. */
export const isAllByQuote = ({ firstYear, byQuote }: Total) => !firstYear.max && byQuote.length > 0;

/** A total in words: "from $2,344", "$1,787, plus a quote", or "By quote" when nothing on the list has a price. */
export function showTotal(range: Range, { byQuote }: Total) {
  if (!byQuote.length) return showRange(range);
  return range.max ? `${showRange(range)}, plus a quote` : "By quote";
}

/** What's due and when, in a sentence: "$848 one time, then $249 a month". */
export function showDue(total: Total) {
  const { once, monthly, byQuote } = total;
  const quoted = byQuote.length > 0;
  const first = once.max
    ? `${showRange(once)} one time${quoted ? ", plus a quote" : ""}`
    : quoted
      ? "by quote"
      : monthly.max
        ? ""
        : showRange(once);
  return sentence([first, monthly.max && `${showRange(monthly)} a month`].filter(Boolean).join(", then "));
}

/* A quote as a link: ?plan=growth&pages=12&add=custom-estimator,project-profile*2 */

export function quoteParams(quote: Quote): string {
  const picks = picked(quote);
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
    const line = priceLines.find((item) => item.id === id);
    if (line) picks[id] = line.each ? clamp(Number(count) || 1, 1, MAX_EACH) : 1;
  }
  const wanted = Number.isFinite(pages) && pages > 0 ? clamp(pages, 1, MAX_PAGES) : null;
  return { plan, pages: plan === "none" || wanted === pagesIncluded[plan] ? null : wanted, picks };
}

/** The quote in words, for a text message or the form that emails it. */
export function quoteText(quote: Quote): string {
  const { lines, once, monthly, firstYear, byQuote, planned } = priceQuote(quote);
  return [
    quoteTitle(quote),
    ...lines
      .filter((line) => line.id !== "setup" && line.id !== "plan")
      .map((line) => `${line.label}${line.planned ? " (planned)" : ""}: ${lineInText(line)}`),
    ...(once.max || !(monthly.max || byQuote.length) ? [`One time: ${showRange(once)}`] : []),
    ...(monthly.max ? [`Monthly: ${showRange(monthly)}`, `Full first year: ${showRange(firstYear)}`] : []),
    ...(byQuote.length ? [`Still to be quoted: ${byQuote.join(", ")}`] : []),
    ...(planned.length ? [`Asking about, not open yet: ${planned.join(", ")}`] : []),
  ].join("\n");
}
