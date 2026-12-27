import Link from "next/link";
import Planned from "@/components/Planned";
import { buttonClass } from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import { money, planFeatures, plannedPlan, type Tier, tiers, yearOne } from "@/data/pricing";
import { curly } from "@/lib/text";

/** The monthly plans in full, then a note about the one that's still planned. */
export default function Plans() {
  return (
    <div className="grid gap-20 sm:gap-28">
      {tiers.map((tier) => (
        <Plan key={tier.id} tier={tier} />
      ))}
      <div className="grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-5 border-t border-rule pt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          <h3 className="type-2 flex flex-wrap items-baseline gap-x-4">
            {plannedPlan.name}
            <Planned when />
          </h3>
          <p className="type-lede mt-3">
            {money(plannedPlan.monthly)} a month + {money(plannedPlan.setupFee)} setup fee
          </p>
        </div>
        <div className="type-body">
          <p className="lg:pt-1.5">
            {curly(`${plannedPlan.summary} It isn't open yet. Ask, and we'll tell you where it stands.`)}
          </p>
          <p className="mt-3">
            <Link href={`/contact/?plan=${plannedPlan.id}#request`} className="link inline-block py-2 font-semibold">
              Ask about it
              <span className="sr-only">: {plannedPlan.name}</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Plan({ tier }: { tier: Tier }) {
  return (
    <article
      aria-labelledby={`tier-${tier.id}`}
      className="grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-9 border-t border-rule pt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <div>
        <h3 id={`tier-${tier.id}`} className="type-2 flex flex-wrap items-baseline gap-x-4">
          {tier.name}
          {tier.highlight ? (
            <span className="text-[1.0625rem] font-semibold tracking-normal text-accent">{tier.highlight}</span>
          ) : null}
        </h3>
        <p className="type-num mt-4 text-[clamp(4.75rem,8.4vw,8.5rem)] leading-[0.9] whitespace-nowrap">
          {money(tier.monthly)}
          <small className="ml-[0.16em] text-[0.24em] tracking-[-0.02em]">a month</small>
        </p>

        <div className="mt-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            {/* Setup fee on its own lines so it's never mistaken for part of the monthly price. */}
            <p className="type-3">+ {money(tier.setupFee)} setup fee</p>
            <p className="mt-1 text-quiet">One-time, paid upfront</p>
            <p className="mt-4">
              A full first year: <strong className="font-semibold">{money(yearOne(tier))}</strong>
            </p>
            <p className="text-quiet">
              {money(tier.setupFee)} setup + 12 months at {money(tier.monthly)}
            </p>
          </div>
          <Link
            href={`/contact/?plan=${tier.id}`}
            aria-label={`Get started with the ${tier.name} plan`}
            className={buttonClass(tier.highlight ? "primary" : "outline", "lg", "max-sm:w-full")}
          >
            Get started
          </Link>
        </div>
      </div>

      <div>
        <p className="type-lede lg:pt-1.5">{tier.summary}</p>
        <ul className="type-body mt-6">
          {tier.includesPrevious ? (
            <CheckItem className="border-t border-rule py-3 font-semibold">{tier.includesPrevious}</CheckItem>
          ) : null}
          {planFeatures(tier).map((feature) => (
            <CheckItem key={feature} className="border-t border-rule py-3">
              {feature}
            </CheckItem>
          ))}
        </ul>
      </div>
    </article>
  );
}
