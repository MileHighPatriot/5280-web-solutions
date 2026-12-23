"use client";

import Link from "next/link";
import { type CSSProperties, useState } from "react";
import { Blade, Case, Hook } from "@/components/tape/Tape";
import { buttonClass } from "@/components/ui/Button";
import Stepper from "@/components/ui/Stepper";
import {
  type AddOn,
  addOnGroups,
  addOnPrice,
  editPrice,
  extraPagePrice,
  flatFee,
  money,
  moneyRange,
} from "@/data/pricing";
import { site } from "@/data/site";
import {
  betterPlan,
  freeCounts,
  freeFeatures,
  isIncluded,
  MAX_EACH,
  MAX_PAGES,
  pageCount,
  pagesIncluded,
  pickable,
  type PlanId,
  planIds,
  planName,
  priceQuote,
  type Quote,
  quoteParams,
  quoteText,
  type Range,
  showRange,
  tierOf,
} from "@/lib/quote";
import { curly } from "@/lib/text";

/**
 * Pick a plan, a page count, and any extras, and see the real total. It knows what each plan
 * already includes and which features come free, and says so when another plan would cost less for
 * the same list. The arithmetic is in lib/quote.ts; the prices are in data/pricing.ts.
 */
export default function QuoteBuilder({ quote, onChange }: { quote: Quote; onChange: (quote: Quote) => void }) {
  const total = priceQuote(quote);
  const better = betterPlan(quote);
  const free = freeCounts(quote);
  const pages = pageCount(quote);
  const extraPages = Math.max(0, pages - pagesIncluded[quote.plan]);
  const plan = planName(quote.plan);

  const setPlan = (next: PlanId) => onChange({ ...quote, plan: next });
  const setPages = (next: number) => onChange({ ...quote, pages: next === pagesIncluded[quote.plan] ? null : next });
  const setPick = (id: string, count: number) => {
    const picks = { ...quote.picks };
    if (count > 0) picks[id] = count;
    else delete picks[id];
    onChange({ ...quote, picks });
  };

  return (
    <div className="quote">
      <QuoteTape range={total.firstYear} />

      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23.5rem] lg:items-start">
        <div className="grid gap-12">
          <fieldset>
            <legend className="type-3 text-black">Start with</legend>
            <div className="mt-4 grid grid-cols-2 gap-2 xl:grid-cols-4">
              {planIds.map((id) => {
                const tier = tierOf(id);
                return (
                  <label key={id} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="quote-plan"
                      checked={quote.plan === id}
                      onChange={() => setPlan(id)}
                      className="peer pick-input"
                    />
                    <span className="block h-full rounded-sm bg-primer p-4 transition-colors duration-150 peer-checked:bg-black peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-chalk hover:bg-primer-2 peer-checked:hover:bg-black">
                      <span className="block font-semibold">{planName(id)}</span>
                      <span className="mt-1 block">
                        {tier
                          ? `${money(tier.monthly)}/mo + ${money(tier.setupFee)} setup`
                          : `${moneyRange(flatFee.buildMin, flatFee.buildMax)} once`}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <h3 className="type-3">Pages</h3>
            <Stepper label="Pages" value={pages} min={1} max={MAX_PAGES} onChange={setPages} />
            <p>
              {extraPages
                ? `${extraPages} beyond the ${pagesIncluded[quote.plan]} included, at ${addOnPrice(extraPagePrice)}, designed to match the rest of the site.`
                : `Up to ${pagesIncluded[quote.plan]} are included. Extra pages are ${addOnPrice(extraPagePrice)}, designed to match the rest of the site.`}
            </p>
          </div>

          {addOnGroups.map((group) => (
            <section key={group.id} aria-labelledby={`add-ons-${group.id}`}>
              <h3 id={`add-ons-${group.id}`} className="type-3">
                {group.title}
              </h3>
              {group.id === "features" && freeFeatures[quote.plan] ? (
                <p className="mt-2 max-w-[64ch]">
                  {plan} sets up {freeFeatures[quote.plan]} of these free: online booking, events calendar, giving page,
                  newsletter, or custom form.
                </p>
              ) : null}
              <ul className="mt-4 border-t-2 border-black">
                {pickable
                  .filter((addOn) => addOn.group === group.id)
                  .map((addOn) => (
                    <PickRow
                      key={addOn.id}
                      addOn={addOn}
                      plan={quote.plan}
                      count={quote.picks[addOn.id] ?? 0}
                      free={free[addOn.id] ?? 0}
                      onChange={(count) => setPick(addOn.id, count)}
                    />
                  ))}
                {group.id === "ongoing" ? (
                  <li className="border-b border-line py-4 pl-[2.75rem]">
                    <p className="flex flex-wrap justify-between gap-x-6">
                      <span className="font-semibold text-black">{editPrice.name}</span>
                      <span className="font-semibold text-black">{addOnPrice(editPrice)}</span>
                    </p>
                    <p className="mt-0.5 max-w-[60ch]">
                      {curly(editPrice.description)} Billed when you need them, so they&rsquo;re not in this total.
                    </p>
                  </li>
                ) : null}
              </ul>
            </section>
          ))}
        </div>

        <Receipt quote={quote} better={better} onSwitch={setPlan} />
      </div>
    </div>
  );
}

function PickRow({
  addOn,
  plan,
  count,
  free,
  onChange,
}: {
  addOn: AddOn;
  plan: PlanId;
  count: number;
  /** How many of these the plan sets up at no charge. */
  free: number;
  onChange: (count: number) => void;
}) {
  const comesWith = isIncluded(plan, addOn.id);
  const picked = comesWith || count > 0;
  const allFree = free > 0 && free === count;
  const cleanupOnly = plan === "premium" && addOn.id === "logo";
  return (
    <li className="-mx-3 flex flex-wrap items-center gap-x-4 border-b border-line px-3 has-[input:checked]:bg-tape-pale">
      <label className={`flex min-w-0 flex-1 gap-4 py-4 ${comesWith ? "" : "cursor-pointer"}`}>
        <input
          type="checkbox"
          className="check mt-0.5"
          checked={picked}
          disabled={comesWith}
          onChange={(event) => onChange(event.target.checked ? 1 : 0)}
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap justify-between gap-x-6">
            <span className="font-semibold text-black">{addOn.name}</span>
            <span className="font-semibold text-black">
              {comesWith ? (
                `Included with ${planName(plan)}`
              ) : allFree ? (
                <>
                  <s className="mr-2 font-normal text-quiet">{addOnPrice(addOn)}</s>Free with {planName(plan)}
                </>
              ) : (
                addOnPrice(addOn)
              )}
            </span>
          </span>
          <span className="mt-0.5 block max-w-[60ch]">
            {curly(addOn.description)}
            {cleanupOnly ? " Premium includes cleanup of a logo you have; add this for a new one." : ""}
          </span>
        </span>
      </label>
      {addOn.unit === "each" && count > 0 ? (
        <span className="pb-4 pl-[2.75rem] sm:py-4 sm:pl-0">
          <Stepper label={addOn.name} value={count} min={0} max={MAX_EACH} onChange={onChange} />
        </span>
      ) : null}
    </li>
  );
}

/** The running total, sent along with the contact form, by text, or as a link. */
function Receipt({
  quote,
  better,
  onSwitch,
}: {
  quote: Quote;
  better: ReturnType<typeof betterPlan>;
  onSwitch: (plan: PlanId) => void;
}) {
  const { lines, once, monthly, firstYear } = priceQuote(quote);
  const [copied, setCopied] = useState(false);
  const pages = pageCount(quote);
  const params = quoteParams(quote);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/pricing/?${params}#quote`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: the address bar link still works, so there's nothing to report.
    }
  }

  return (
    <aside aria-label="Your quote" className="quote-receipt on-black bg-black text-white">
      <h3 className="type-3">
        {planName(quote.plan)}, {pages} {pages === 1 ? "page" : "pages"}
      </h3>
      <ul tabIndex={0} aria-label="What it covers" className="mt-4 border-t border-white/30">
        {lines.map((line) => (
          <li key={line.id} className="flex justify-between gap-4 border-b border-white/20 py-2 text-chalkdust">
            <span>{line.label}</span>
            <span className="text-right whitespace-nowrap text-white">
              {line.price.max ? `${showRange(line.price)}${line.monthly ? "/mo" : ""}` : "Free"}
            </span>
          </li>
        ))}
      </ul>
      <dl className="mt-5 grid gap-2" aria-live="polite">
        <Sum label="One time" range={once} />
        <Sum label="Each month" range={monthly} />
        <Sum label="Full first year" range={firstYear} big />
      </dl>

      {better ? (
        <p className="mt-5 bg-tape p-4 text-black">
          {planName(better.plan)} includes everything here and more, for {money(better.saves)} less in the first year.{" "}
          <button type="button" onClick={() => onSwitch(better.plan)} className="link-plain font-semibold">
            Switch to {planName(better.plan)}
          </button>
        </p>
      ) : null}

      <Link href={`/contact/?${params}#request`} className={buttonClass("primary", "lg", "mt-6 w-full")}>
        Send this quote
      </Link>
      <p className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 font-semibold">
        <a
          href={`${site.smsHref}?&body=${encodeURIComponent(`Hi, I built this quote on your site:\n${quoteText(quote)}`)}`}
          className="link-plain py-1.5"
        >
          Text it instead
        </a>
        <button type="button" onClick={copy} className="link-plain py-1.5" aria-live="polite">
          {copied ? "Link copied" : "Copy a link to it"}
        </button>
      </p>
      <p className="type-small mt-4 text-chalkdust">
        These are starting rates, and sending it doesn&rsquo;t commit you to anything.
      </p>
    </aside>
  );
}

function Sum({ label, range, big = false }: { label: string; range: Range; big?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt>{label}</dt>
      <dd className={`type-num leading-none ${big ? "text-[2.5rem]" : "text-[1.65rem]"}`}>{showRange(range)}</dd>
    </div>
  );
}

/** Dollars to the inch: a number every $500, and the red marks at $2,000 and $4,000. */
const PER_INCH = 125;
const SCALE = 3600;

/** The full first year as a tape. It pulls out as things are added; a price range shows as a hatched end. */
function QuoteTape({ range }: { range: Range }) {
  const longest = Math.max(SCALE, range.max);
  const style = {
    "--longest": longest / PER_INCH,
    "--low": range.min / PER_INCH,
    "--high": range.max / PER_INCH,
  } as CSSProperties;
  return (
    <div className="quote-bar" aria-hidden="true">
      <div className="quote-pull" style={style}>
        <Hook />
        <div className="quote-blade">
          <Blade max={range.max / PER_INCH} label={(n) => money(n * PER_INCH)} />
        </div>
        <Case>
          <span className="quote-face" data-range={range.min !== range.max || undefined}>
            {showRange(range)}
          </span>
          <span className="text-[1rem]">first year</span>
        </Case>
      </div>
    </div>
  );
}
