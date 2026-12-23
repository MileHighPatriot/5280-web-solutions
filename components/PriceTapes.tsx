import Link from "next/link";
import { PricePull } from "@/components/pricing/Plans";
import { customBuild, foundingOffer, money, monthlyTerms, type TierId, tiers, yearOne } from "@/data/pricing";
import { inWords } from "@/lib/text";

/**
 * The plans at a glance: tapes pulled out to the monthly price, then the founding offer, the terms,
 * and the one-time build. `pick` marks the plan that suits this page's reader, in place of its own
 * label.
 */
export default function PriceTapes({ pick }: { pick?: TierId }) {
  return (
    <>
      <ul className="price-tapes">
        {tiers.map((tier) => (
          <li key={tier.id}>
            <Link href={`/contact/?plan=${tier.id}`} className="price-tape group">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="type-2">{tier.name}</h3>
                {(pick ? tier.id === pick : tier.highlight) ? (
                  <span className="rounded-xs bg-black px-2 py-0.5 font-semibold text-white">
                    {pick ? "Usually the right fit" : tier.highlight}
                  </span>
                ) : null}
                <p className="max-w-[58ch] basis-full sm:basis-auto">{tier.summary}</p>
              </div>
              <PricePull dollars={tier.monthly} />
              <p className="mt-3 flex flex-wrap justify-between gap-x-8 gap-y-1">
                <span>
                  + {money(tier.setupFee)} setup, {money(yearOne(tier))} for the full first year
                </span>
                <span className="font-semibold text-chalk underline decoration-[1.5px] underline-offset-4 group-hover:decoration-[3px]">
                  Start with {tier.name}
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-14 grid gap-x-12 gap-y-5 border-t-2 border-black pt-6 lg:auto-cols-fr lg:grid-flow-col">
        {foundingOffer.open ? (
          <p className="type-lede">
            <strong className="mark font-semibold text-black">Free setup</strong> for the first{" "}
            {inWords(foundingOffer.clients)} eligible monthly clients. Founding clients save{" "}
            {tiers.map((tier) => `${money(tier.setupFee)} on ${tier.name}`).join(" or ")}.
          </p>
        ) : null}
        <p className="type-lede">
          Monthly plans start with a {inWords(monthlyTerms.commitmentMonths)}-month commitment at launch, then go
          month-to-month with {monthlyTerms.noticeDays} days&rsquo; notice.
        </p>
        <p className="type-lede">
          Prefer to own it outright? Custom builds from {money(customBuild.from)}, with optional hosting and maintenance
          from {money(customBuild.careFrom)}/mo.
        </p>
      </div>
    </>
  );
}
