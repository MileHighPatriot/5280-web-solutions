import Link from "next/link";
import type { ReactNode } from "react";
import CheckItem from "@/components/ui/CheckItem";
import {
  customBuild,
  customBuildFeatures,
  extraPagePrice,
  foundingOffer,
  hourlyRate,
  money,
  monthlyTerms,
  planFeatures,
  type TierId,
  tiers,
  yearOne,
} from "@/data/pricing";
import { inWords } from "@/lib/text";

const commitment = inWords(monthlyTerms.commitmentMonths);

/**
 * The prices at a glance: the two monthly plans, the one-time build, then the founding offer and the
 * terms. `pick` marks the plan that suits this page's reader, in place of its own label. `full` adds
 * what each one includes.
 */
export default function PriceList({ pick, full = false }: { pick?: TierId; full?: boolean }) {
  return (
    <>
      <ul className="grid gap-x-[clamp(1.75rem,4vw,4.5rem)] gap-y-14 lg:grid-cols-3">
        {tiers.map((tier) => (
          <Option
            key={tier.id}
            name={tier.name}
            label={pick ? (tier.id === pick ? "Usually the right fit" : null) : tier.highlight}
            price={
              <>
                {money(tier.monthly)}
                <Small>/mo</Small>
              </>
            }
            also={`plus ${money(tier.setupFee)} setup`}
            total={`${money(yearOne(tier))} for the full first year`}
            href={`/contact/?plan=${tier.id}`}
            action={`Start with ${tier.name}`}
            features={full ? [...(tier.includesPrevious ? [tier.includesPrevious] : []), ...planFeatures(tier)] : []}
          >
            {tier.summary}
          </Option>
        ))}
        <Option
          name="Custom build"
          price={
            <>
              <Small>from</Small>
              {money(customBuild.from)}
            </>
          }
          also="one time"
          total="and it’s yours outright"
          href="/contact/?plan=flat-fee"
          action="Request a quote"
          features={full ? customBuildFeatures : []}
        >
          Prefer to own it outright? Pay once, with optional hosting and maintenance from {money(customBuild.careFrom)}
          /mo.
        </Option>
      </ul>

      <div className="mt-[clamp(3rem,8vh,5.5rem)] grid gap-x-[clamp(1.75rem,4vw,4.5rem)] gap-y-6 border-t-2 border-strong pt-6 lg:auto-cols-fr lg:grid-flow-col">
        {foundingOffer.open ? (
          <p>
            <strong className="font-semibold">{foundingOffer.label}.</strong> Free setup for the first{" "}
            {inWords(foundingOffer.clients)} eligible monthly clients, which saves you{" "}
            {tiers.map((tier) => `${money(tier.setupFee)} on ${tier.name}`).join(" or ")}. The monthly price and the{" "}
            {commitment}-month commitment stay the same.
          </p>
        ) : null}
        <p>
          Monthly plans start with a {commitment}-month commitment at launch, then go month-to-month with{" "}
          {monthlyTerms.noticeDays} days&rsquo; notice. Buy your site outright any time.
        </p>
        <p>
          Extra pages are from {money(extraPagePrice.min)} each, and work past your plan is {money(hourlyRate)} an hour.{" "}
          <Link href="/pricing/#quote" className="link font-semibold">
            Build your own quote
          </Link>
        </p>
      </div>
    </>
  );
}

const Small = ({ children }: { children: ReactNode }) => (
  <small className="mx-[0.12em] text-[0.26em] tracking-[-0.01em]">{children}</small>
);

function Option({
  name,
  label,
  price,
  also,
  total,
  href,
  action,
  features,
  children,
}: {
  name: string;
  label?: string | null;
  price: ReactNode;
  /** Straight under the price, so nobody takes the first number for all of it. */
  also: string;
  total: string;
  href: string;
  action: string;
  features: string[];
  children: ReactNode;
}) {
  return (
    <li className="flex flex-col">
      <h3 className="type-3 flex flex-wrap items-baseline gap-x-3">
        {name}
        {label ? <span className="text-[0.9375rem] font-semibold tracking-normal text-accent">{label}</span> : null}
      </h3>
      <p className="type-num mt-4 text-[clamp(3.75rem,6.6vw,7rem)] whitespace-nowrap">{price}</p>
      <p className="mt-2 font-semibold">{also}</p>
      <p className="text-quiet">{total}</p>
      <p className="mt-4">{children}</p>
      {features.length ? (
        <ul className="mt-5">
          {features.map((feature) => (
            <CheckItem key={feature} className="border-t border-rule py-2.5">
              {feature}
            </CheckItem>
          ))}
        </ul>
      ) : null}
      <p className="mt-auto pt-5">
        <Link href={href} className="link inline-block py-2 font-semibold">
          {action}
        </Link>
      </p>
    </li>
  );
}
