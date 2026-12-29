"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import GlassWord from "@/components/glass/GlassWord";
import Planned from "@/components/Planned";
import { buttonClass } from "@/components/ui/Button";
import Stepper from "@/components/ui/Stepper";
import {
  customBuild,
  extraPageFrom,
  isPlanned,
  lineCovers,
  linePays,
  linePrice,
  linesFor,
  money,
  type PriceLine,
} from "@/data/pricing";
import { plannedNote, serviceGroups } from "@/data/services";
import { site } from "@/data/site";
import {
  betterPlan,
  goesWith,
  includedCounts,
  isAllByQuote,
  MAX_EACH,
  MAX_PAGES,
  pageCount,
  pagesIncluded,
  type PlanId,
  planIds,
  planIncludes,
  planName,
  priceQuote,
  type Quote,
  quoteParams,
  quoteText,
  quoteTitle,
  type Range,
  showLine,
  showRange,
  tierOf,
} from "@/lib/quote";
import { curly, inWords, sentence } from "@/lib/text";

/** What each way to start says under its name. */
function planLines(id: PlanId) {
  const tier = tierOf(id);
  if (tier) {
    return [
      `${money(tier.monthly)}/mo + ${money(tier.setupFee)} setup`,
      `Up to ${tier.pages} pages and ${tier.editMinutes} minutes of edits a month`,
    ];
  }
  return id === "flat-fee"
    ? [`From ${money(customBuild.from)}, paid once`, `Up to ${customBuild.pages} pages, and you own it outright`]
    : ["Just the other services", "Pick them below. Keep the website you have"];
}

/** The website prices, in two groups: what to build in, then help once it's live. */
const siteFeatures = linesFor("websites").filter((line) => line.siteFeature);
const afterLaunch = linesFor("websites").filter((line) => !line.siteFeature);

/** What a website already includes, next to the price of more. */
function editsIncluded(id: PlanId) {
  const tier = tierOf(id);
  return tier
    ? `${tier.name} includes ${tier.editMinutes} minutes of edits a month.`
    : `A ${customBuild.name.toLowerCase()} doesn't include edits.`;
}

/**
 * Pick a website or go without one, a page count, site features, and any of the other services, and
 * see the real total. It knows which feature the plan already includes. Anything without a set price
 * is listed by quote and stays out of the total. When the bigger plan would cost less for the same
 * list, it says so. The arithmetic is in lib/quote.ts; the prices are in data/pricing.ts.
 */
export default function QuoteBuilder({ quote, onChange }: { quote: Quote; onChange: (quote: Quote) => void }) {
  const total = priceQuote(quote);
  const pages = pageCount(quote);
  const included = pagesIncluded[quote.plan];
  const extraPages = Math.max(0, pages - included);
  const plan = planName(quote.plan);
  const featuresIncluded = tierOf(quote.plan)?.siteFeatures;
  const covered = includedCounts(quote);

  const setPlan = (next: PlanId) => onChange({ ...quote, plan: next });
  const setPages = (next: number) => onChange({ ...quote, pages: next === included ? null : next });
  const setPick = (id: string, count: number) => {
    const picks = { ...quote.picks };
    if (count > 0) picks[id] = count;
    else delete picks[id];
    onChange({ ...quote, picks });
  };

  return (
    <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start">
      <div>
        {/* On a phone the quote is below the list, so the total comes along while you pick. */}
        <p className="quote-running" aria-hidden="true">
          <span>{total.monthly.max ? "Full first year" : "Paid once"}</span>
          <span className="type-num">{isAllByQuote(total) ? "By quote" : showRange(total.firstYear)}</span>
        </p>
        <div className="grid gap-14">
          <fieldset>
            <legend className="type-3">Start with</legend>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {planIds.map((id) => {
                const [price, detail] = planLines(id);
                return (
                  <label key={id} className="relative cursor-pointer sm:last:odd:col-span-2">
                    <input
                      type="radio"
                      name="quote-plan"
                      checked={quote.plan === id}
                      onChange={() => setPlan(id)}
                      className="peer pick-input"
                    />
                    <span className="block h-full rounded-md bg-stone p-4 transition-colors duration-150 peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-blue hover:bg-[#ddd7c9] peer-checked:hover:bg-ink sm:p-5">
                      <span className="block font-semibold">{planName(id)}</span>
                      <span className="mt-1 block">{price}</span>
                      <span className="type-small mt-2 block">{detail}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {quote.plan === "none" ? null : (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <h3 className="type-3">Pages</h3>
              <Stepper label="Pages" value={pages} min={1} max={MAX_PAGES} onChange={setPages} />
              <p>
                {extraPages ? `${extraPages} beyond the ${included} included.` : `Up to ${included} are included.`}{" "}
                Extra pages start at {money(extraPageFrom)} each, designed to match the rest of the site.
              </p>
            </div>
          )}

          {quote.plan === "none" ? null : (
            <section aria-labelledby="picks-features">
              <h3 id="picks-features" className="type-3">
                Features for your site
              </h3>
              {featuresIncluded ? (
                <p className="mt-2 max-w-[64ch] text-quiet">
                  {plan} includes {inWords(featuresIncluded)} of these.
                </p>
              ) : null}
              <ul className="mt-4 border-t border-rule">
                {siteFeatures.map((line) => {
                  const count = quote.picks[line.id] ?? 0;
                  const free = covered[line.id] ?? 0;
                  return (
                    <PickRow
                      key={line.id}
                      line={line}
                      note={free && free < count ? `${sentence(inWords(free))} of them is included with ${plan}.` : ""}
                      coveredBy={free && free === count ? plan : ""}
                      count={count}
                      onChange={(next) => setPick(line.id, next)}
                    />
                  );
                })}
              </ul>
              <p className="mt-4 max-w-[64ch]">
                Want another feature? Tell us what it is when you send this quote, and we&rsquo;ll give you a price
                before we start.
              </p>
            </section>
          )}

          {quote.plan === "none" ? null : (
            <section aria-labelledby="picks-launched">
              <h3 id="picks-launched" className="type-3">
                After launch
              </h3>
              <ul className="mt-4 border-t border-rule">
                {afterLaunch
                  .filter((line) => goesWith(quote.plan, line))
                  .map((line) => (
                    <PickRow
                      key={line.id}
                      line={line}
                      note={line.each === "hour" ? editsIncluded(quote.plan) : ""}
                      count={quote.picks[line.id] ?? 0}
                      onChange={(count) => setPick(line.id, count)}
                    />
                  ))}
              </ul>
            </section>
          )}

          {serviceGroups.map((group, i) => (
            <section key={group.title} aria-labelledby={`picks-${group.items[0].id}`}>
              <h3 id={`picks-${group.items[0].id}`} className="type-3">
                {group.title}
              </h3>
              {i === 0 && plannedNote ? <p className="mt-2 max-w-[64ch] text-quiet">{curly(plannedNote)}</p> : null}
              <ul className="mt-4 border-t border-rule">
                {group.items.flatMap((service) =>
                  linesFor(service.id).map((line) => (
                    <PickRow
                      key={line.id}
                      line={line}
                      coveredBy={planIncludes(quote.plan, line) ? plan : ""}
                      fixed={planIncludes(quote.plan, line)}
                      count={quote.picks[line.id] ?? 0}
                      onChange={(count) => setPick(line.id, count)}
                    />
                  )),
                )}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <Receipt quote={quote} onChange={onChange} />
    </div>
  );
}

function PickRow({
  line,
  note = "",
  coveredBy = "",
  fixed = false,
  count,
  onChange,
}: {
  line: PriceLine;
  /** Something to add after what it covers. */
  note?: string;
  /** The plan that already includes it, when one does. */
  coveredBy?: string;
  /** Part of the plan, so it stays ticked. */
  fixed?: boolean;
  count: number;
  onChange: (count: number) => void;
}) {
  const hourly = line.each === "hour";
  return (
    <li className="-mx-3 flex flex-wrap items-center gap-x-4 border-b border-rule px-3 transition-colors duration-150 has-[input:checked]:bg-wash">
      <label className="flex min-w-0 flex-1 basis-full cursor-pointer gap-4 py-4 sm:basis-0">
        <input
          type="checkbox"
          className="check mt-0.5"
          checked={fixed || count > 0}
          disabled={fixed}
          onChange={(event) => onChange(event.target.checked ? 1 : 0)}
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap justify-between gap-x-6">
            <span className="flex flex-wrap items-baseline gap-x-2.5 font-semibold">
              {line.name}
              <Planned when={isPlanned(line)} />
            </span>
            <span className="font-semibold">
              {coveredBy ? (
                <>
                  <s className="mr-1 font-normal text-quiet">
                    <span className="sr-only">Normally </span>
                    {linePrice(line)}
                  </s>{" "}
                  Included with {coveredBy}
                </>
              ) : (
                `${linePrice(line)} ${line.each ? `per ${line.each}` : linePays(line)}`
              )}
            </span>
          </span>
          <span className="mt-0.5 block max-w-[60ch] text-quiet">{curly(`${lineCovers(line)} ${note}`.trim())}</span>
        </span>
      </label>
      {line.each && count > 0 ? (
        <span className="flex items-center gap-3 pb-4 pl-[2.75rem] sm:py-4 sm:pl-0">
          <Stepper
            label={hourly ? "Extra hours a month" : line.name}
            value={count}
            min={0}
            max={MAX_EACH}
            onChange={onChange}
          />
          {hourly ? <span>{count === 1 ? "hour" : "hours"} a month</span> : null}
        </span>
      ) : null}
    </li>
  );
}

/** The running total, sent along with the contact form, by text, or as a link. */
function Receipt({ quote, onChange }: { quote: Quote; onChange: (quote: Quote) => void }) {
  const total = priceQuote(quote);
  const better = betterPlan(quote);
  const { lines, once, monthly, firstYear, byQuote, planned } = total;
  const [copied, setCopied] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const params = quoteParams(quote);
  const notes = [
    byQuote.length && !isAllByQuote(total)
      ? `That's without ${byQuote.length === 1 ? "the one item" : `the ${byQuote.length} items`} marked by quote.`
      : "",
    planned.length ? "What's marked planned isn't open yet, so sending this only asks about it." : "",
  ].filter(Boolean);

  /** For a button that goes away once it's pressed: the keyboard's place moves to the list it changed. */
  function change(next: Quote) {
    onChange(next);
    list.current?.focus({ preventScroll: true });
  }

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
    <aside aria-label="Your quote" className="quote-receipt night night-lit [--lamp:50%_14%]">
      <GlassWord text={firstYear.max ? glassPrice(firstYear) : ""} dark tip={8} className="quote-glass" />
      <h3 className="type-3">{quoteTitle(quote)}</h3>
      <ul ref={list} tabIndex={0} aria-label="What it covers" className="mt-4 border-t border-rule">
        {lines.map((line) => (
          <li key={line.id} className="flex justify-between gap-4 border-b border-rule py-2 text-quiet">
            <span>
              {line.label}
              <Planned when={line.planned} className="ml-2" />
              {line.included && line.once?.max ? <span className="type-small block">{line.included}</span> : null}
            </span>
            <span className="text-right whitespace-nowrap text-strong">{showLine(line)}</span>
          </li>
        ))}
        {lines.length ? null : <li className="py-2 text-quiet">Nothing yet. Tick a service to add it.</li>}
      </ul>
      <dl className="mt-5 grid gap-2" aria-live="polite">
        {monthly.max && !once.max ? null : (
          <Sum label="Paid once" text={isAllByQuote(total) ? "By quote" : showRange(once)} big={!monthly.max} />
        )}
        {monthly.max ? <Sum label="Each month" text={showRange(monthly)} /> : null}
        {monthly.max ? <Sum label="Full first year" text={showRange(firstYear)} big /> : null}
      </dl>

      {notes.length ? <p className="mt-4 text-quiet">{curly(notes.join(" "))}</p> : null}

      {better ? (
        <p className="mt-5 rounded-md bg-wash p-4 text-ink">
          {planName(better.quote.plan)} would cost {money(better.saves)} less in the first year for the same list, and
          it includes more.{" "}
          <button type="button" onClick={() => change(better.quote)} className="link-plain font-semibold">
            Switch to {planName(better.quote.plan)}
          </button>
        </p>
      ) : null}

      {quote.plan === "flat-fee" && !quote.picks.care ? (
        <p className="mt-5 rounded-md bg-wash p-4 text-ink">
          Want us to keep it online? It&rsquo;s optional, from {money(customBuild.careFrom)}/mo.{" "}
          <button
            type="button"
            onClick={() => change({ ...quote, picks: { ...quote.picks, care: 1 } })}
            className="link-plain font-semibold"
          >
            Add hosting and care
          </button>
        </p>
      ) : null}

      <Link href={`/contact/?${params}#request`} className={buttonClass("primary", "lg", "mt-6 w-full")}>
        {lines.length && planned.length === lines.length ? "Ask about this" : "Send this quote"}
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
      <p className="type-small mt-4 text-quiet">
        These are starting rates, and sending it doesn&rsquo;t commit you to anything. Taxes and other companies&rsquo;
        charges are separate.
      </p>
    </aside>
  );
}

function Sum({ label, text, big = false }: { label: string; text: string; big?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <dt>{label}</dt>
      <dd
        className={`type-num ml-auto leading-none whitespace-nowrap ${big ? "text-[2.25rem] sm:text-[2.5rem]" : "text-[1.65rem]"}`}
      >
        {text}
      </dd>
    </div>
  );
}

/** The first year as it's cut in glass. The same as showRange, but a price range can break in the middle. */
const glassPrice = (range: Range) =>
  range.from || range.min === range.max ? showRange(range) : `${money(range.min)}\u2013 ${money(range.max)}`;
