import type { Metadata } from "next";
import Link from "next/link";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import CompareTable from "@/components/pricing/CompareTable";
import Plans from "@/components/pricing/Plans";
import PricingTools from "@/components/pricing/PricingTools";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import PageHead from "@/components/ui/PageHead";
import SectionHead from "@/components/ui/SectionHead";
import { foundingQuestion, pricingFaq } from "@/data/faq";
import {
  alternativeColumns,
  alternatives,
  alternativesCheckedOn,
  comparison,
  customBuild,
  customBuildFeatures,
  everyBuild,
  extraPagePrice,
  foundingOffer,
  hourlyRate,
  money,
  monthlyTerms,
  startingMonthly,
  tierById,
  tiers,
} from "@/data/pricing";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { inWords } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description: `Website plans from ${money(startingMonthly)}/month with a small setup fee, or a one-time custom build you own outright. Clear pricing for Front Range small businesses.`,
  path: "/pricing/",
});

const spots = inWords(foundingOffer.clients);
const commitment = inWords(monthlyTerms.commitmentMonths);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pricingFaq)} />

      <PageHead
        title="Two ways to work with us."
        lede={
          <>
            Spread the cost with a monthly plan, or pay once and own your site outright. Either way you get a custom
            site built by a real person on the Front Range. Not sure which fits?{" "}
            <Link href="/pricing/#plan-finder" className="link font-semibold">
              Try the 30-second plan finder
            </Link>
            .
          </>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#monthly">Monthly plans</Button>
          <Button href="#flat-fee" variant="outline">
            One-time custom build
          </Button>
        </div>
      </PageHead>

      {foundingOffer.open ? (
        <section aria-label={foundingOffer.label} className="on-tape bg-tape text-black">
          <div className="wrap grid gap-x-16 gap-y-5 py-10 sm:py-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <p className="type-3 max-w-[22ch]">Free setup for our first {spots} monthly clients.</p>
            <div>
              <p className="type-body max-w-[68ch]">
                <strong className="font-semibold">{foundingOffer.label}:</strong> the first {spots} eligible monthly
                clients get free setup, which saves you{" "}
                {tiers.map((tier) => `${money(tier.setupFee)} on ${tier.name}`).join(" or ")}. The monthly price and the{" "}
                {commitment}-month commitment stay the same.
              </p>
              <Button
                href={`/contact/?ask=${encodeURIComponent(foundingQuestion)}#request`}
                variant="black"
                className="mt-5"
              >
                Ask if a spot is open
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      <section id="monthly" aria-labelledby="monthly-title" className="wrap section">
        <SectionHead
          id="monthly-title"
          className="mb-14 sm:mb-20"
          title="No big upfront cost. Get a professional site built for a small setup fee."
          size="type-2"
        >
          <ul className="type-body grid max-w-[70ch] gap-2.5">
            <CheckItem>A {commitment}-month commitment, starting when your site launches.</CheckItem>
            <CheckItem>
              After that it&rsquo;s month-to-month. Cancel with {monthlyTerms.noticeDays} days&rsquo; notice.
            </CheckItem>
            <CheckItem>Buy your site outright any time.</CheckItem>
          </ul>
        </SectionHead>
        <Plans />
        <p className="type-body mt-16 max-w-[75ch]">
          The setup fee is a one-time payment made upfront, separate from your monthly price. Prices shown are starting
          rates for the page count on each plan. Need more? Extra pages start at {money(extraPagePrice.min)} each, and
          other work past your plan is {money(hourlyRate)} an hour.
        </p>
      </section>

      <section id="flat-fee" aria-labelledby="flat-fee-title" className="bg-primer">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="flat-fee-title" className="type-2">
              Prefer to pay once and own it outright?
            </h2>
            <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
              <span className="type-lede">from</span>
              <span className="type-num mark text-[clamp(2.75rem,5vw,4.25rem)] leading-[1.1] text-black">
                {money(customBuild.from)}
              </span>
              <span className="type-lede">for a one-time custom build</span>
            </p>
            <p className="type-lede mt-3">
              Hosting and maintenance after launch is optional, from{" "}
              <strong className="font-semibold text-black">{money(customBuild.careFrom)}/mo</strong>.
            </p>
            <Button href="/contact/?plan=flat-fee" variant="black" className="mt-8 hover:bg-tape">
              Request a quote
            </Button>
          </div>
          <div>
            <ul className="type-body grid gap-3">
              {customBuildFeatures.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <p className="type-body mt-7 border-t-2 border-black pt-5">
              Hosting and maintenance doesn&rsquo;t include content edits. Those are {money(hourlyRate)} an hour, and
              we&rsquo;ll quote them before we start.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="every-build" className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-2">
        <h2 id="every-build" className="type-2">
          Included with every website, either way
        </h2>
        <ul className="type-lede grid content-center gap-4 text-black">
          {everyBuild.map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>
      </section>

      <PricingTools />

      <section aria-labelledby="alternatives" className="bg-primer">
        <div className="wrap section">
          <SectionHead
            id="alternatives"
            size="type-2"
            className="mb-10 sm:mb-12"
            title="How a plan stacks up against doing it yourself, or hiring an agency."
            lede="A website builder is cheap until you count your weekends. An agency does great work at agency prices. A plan sits in between: custom work, a real person, one monthly price."
          />
          <CompareTable
            caption="Our Growth plan compared with doing it yourself and hiring an agency"
            columns={alternativeColumns}
            rows={alternatives}
            highlight="us"
          />
          <p className="type-small mt-6 max-w-[90ch] text-quiet">
            Do it yourself: Wix and Squarespace plans a small business would typically use, billed yearly. Agency:
            starting prices published by Denver web design firms. Both checked {alternativesCheckedOn}.
          </p>
        </div>
      </section>

      <section aria-labelledby="compare" className="wrap section">
        <SectionHead
          id="compare"
          size="type-2"
          className="mb-10 sm:mb-12"
          title="Both plans side by side"
          lede={`Both monthly plans include your custom website build. ${tierById("growth").name} adds more pages, more edit time, and the setup that helps people nearby find you.`}
        />
        <CompareTable
          caption="Monthly plan comparison"
          columns={tiers.map((tier) => ({
            id: tier.id,
            name: tier.name,
            detail: `${money(tier.monthly)}/mo + ${money(tier.setupFee)} setup`,
          }))}
          rows={comparison}
          highlight="growth"
        />
      </section>

      <section aria-labelledby="pricing-faq" className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.7fr_1fr]">
          <div className="lg:sticky lg:top-[calc(var(--header)+3rem)] lg:self-start">
            <h2 id="pricing-faq" className="type-2">
              The fine print, in plain English
            </h2>
            <p className="type-lede mt-6 max-w-[40ch]">
              Still unsure which option fits? Call or text{" "}
              <a href={site.phoneHref} className="link font-semibold whitespace-nowrap">
                {site.phoneDisplay}
              </a>{" "}
              and we&rsquo;ll help you choose.
            </p>
            <Button href="/contact/?plan=not-sure" variant="outline" className="mt-7">
              Help me choose
            </Button>
          </div>
          <Faq items={pricingFaq} />
        </div>
      </section>

      <section aria-label="Custom projects" className="wrap pb-24">
        <p className="type-lede border-t-2 border-black pt-6">
          Need something more custom, like online booking, e-commerce, or ad management?{" "}
          <Link href="/contact/" className="link font-semibold">
            Let&rsquo;s talk about your specific business.
          </Link>
        </p>
        <p className="type-lede mt-4">
          Looking for social media graphics, a brochure, or a video?{" "}
          <Link href="/services/#design" className="link font-semibold">
            See everything else we design.
          </Link>
        </p>
      </section>
    </>
  );
}
