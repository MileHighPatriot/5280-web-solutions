import Link from "next/link";
import type { CSSProperties } from "react";
import { Blade, Case, Hook } from "@/components/tape/Tape";
import { buttonClass } from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import { foundingOffer, money, planFeatures, type Tier, tiers, yearOne } from "@/data/pricing";
import { inWords } from "@/lib/text";

/** Dollars to the inch, so every fourth inch is $25 and the stud marks land on $100 and $200. */
const PER_INCH = 6.25;
const longest = Math.max(...tiers.map((tier) => tier.monthly)) / PER_INCH;

/** The monthly plans in full. Each price is a tape, and they're all drawn to one scale. */
export default function Plans() {
  return (
    <div className="grid gap-16 sm:gap-20">
      {tiers.map((tier) => (
        <Plan key={tier.id} tier={tier} />
      ))}
    </div>
  );
}

function Plan({ tier }: { tier: Tier }) {
  return (
    <article aria-labelledby={`tier-${tier.id}`} className="price-tape">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 id={`tier-${tier.id}`} className="type-2">
          {tier.name}
        </h3>
        {tier.highlight ? (
          <span className="rounded-xs bg-black px-2 py-0.5 font-semibold text-white">{tier.highlight}</span>
        ) : null}
        <p className="type-body max-w-[58ch] basis-full lg:basis-auto">{tier.summary}</p>
      </div>
      <PricePull dollars={tier.monthly} />
      <div className="mt-7 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
        <div>
          {/* Setup fee on its own lines so it's never mistaken for part of the monthly price. */}
          <p className="type-4 text-black">+ {money(tier.setupFee)} setup fee</p>
          <p className="text-quiet">One-time, paid upfront</p>
          {foundingOffer.open ? (
            <p className="mt-2">
              <strong className="mark font-semibold text-black">Free</strong> for the first{" "}
              {inWords(foundingOffer.clients)} eligible monthly clients
            </p>
          ) : null}
          <p className="mt-4">
            A full first year: <strong className="font-semibold text-black">{money(yearOne(tier))}</strong>
          </p>
          <p className="text-quiet">
            {money(tier.setupFee)} setup + 12 months at {money(tier.monthly)}
          </p>
          <Link
            href={`/contact/?plan=${tier.id}`}
            aria-label={`Get started with the ${tier.name} plan`}
            className={buttonClass(tier.highlight ? "primary" : "outline", "lg", "mt-6 max-sm:w-full")}
          >
            Get started
          </Link>
        </div>
        <ul className="type-body grid content-start gap-x-10 gap-y-3 sm:grid-cols-2">
          {tier.includesPrevious ? (
            <CheckItem className="font-semibold text-black sm:col-span-2">{tier.includesPrevious}</CheckItem>
          ) : null}
          {planFeatures(tier).map((feature) => (
            <CheckItem key={feature}>{feature}</CheckItem>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** A tape pulled out to a monthly price. */
export function PricePull({ dollars }: { dollars: number }) {
  return (
    <div className="price-pull" style={{ "--inches": dollars / PER_INCH, "--longest": longest } as CSSProperties}>
      <Hook />
      <div aria-hidden="true">
        <Blade max={dollars / PER_INCH} label={(n) => money(n * PER_INCH)} />
      </div>
      <Case>
        <span className="price-face">{money(dollars)}</span>
        <span className="text-[1.05rem]">a month</span>
      </Case>
    </div>
  );
}
