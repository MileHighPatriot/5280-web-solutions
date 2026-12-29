import type { Metadata } from "next";
import Link from "next/link";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import CompareTable from "@/components/pricing/CompareTable";
import Plans from "@/components/pricing/Plans";
import PriceStage from "@/components/pricing/PriceStage";
import PricingTools from "@/components/pricing/PricingTools";
import ServicePrices from "@/components/pricing/ServicePrices";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import SectionHead from "@/components/ui/SectionHead";
import { pricingFaq } from "@/data/faq";
import {
  bookingSetup,
  chargeColumns,
  charges,
  comparison,
  customBuild,
  customBuildFeatures,
  customForm,
  everyBuild,
  extraPageFrom,
  hourlyRate,
  money,
  monthlyPlans,
  monthlyTerms,
  startingMonthly,
  tierById,
} from "@/data/pricing";
import { plannedNote } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly, inWords } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description: `Contractor websites from ${money(startingMonthly)}/month with a small setup fee, or paid once from ${money(customBuild.from)}. Project profiles, lumber comparisons, and more are priced by the job.`,
  path: "/pricing/",
});

const commitment = inWords(monthlyTerms.commitmentMonths);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pricingFaq)} />

      <PriceStage
        title="Pay monthly, or pay once."
        lede={
          <>
            Spread the cost of your website with a monthly plan, or pay once and own it outright. Everything else has
            its own price. Not sure which website plan fits?{" "}
            <Link href="/pricing/#plan-finder" className="link font-semibold">
              Try the 30-second plan finder
            </Link>
            .
          </>
        }
      />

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
        <p className="type-body mt-16 max-w-[75ch] text-quiet">
          The setup fee is a one-time payment made upfront, separate from your monthly price. Prices shown are starting
          rates for the page count on each plan. Need more? Extra pages start at {money(extraPageFrom)} each, online
          booking is {money(bookingSetup)} to set up, and custom forms are {money(customForm)} each. Other work past
          your plan is {money(hourlyRate)} an hour. For any other feature, we&rsquo;ll give you a price before we start.
        </p>
      </section>

      <section id="flat-fee" aria-labelledby="flat-fee-title" className="bay night azure">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="flat-fee-title" className="type-2 max-w-[17ch]">
              Prefer to pay once and own it outright?
            </h2>
            <p className="mt-9 flex flex-wrap items-baseline gap-x-3 gap-y-4">
              <span className="type-lede">from</span>
              <span className="type-num text-[clamp(3.75rem,6.4vw,6.5rem)] leading-[0.9]">
                {money(customBuild.from)}
              </span>
              <span className="type-lede">for a one-time custom website</span>
            </p>
            <p className="type-lede mt-5">
              That&rsquo;s for the build. Hosting and care after launch are optional, from{" "}
              <strong className="font-semibold">{money(customBuild.careFrom)}/mo</strong>.
            </p>
            <Button href="/contact/?plan=flat-fee" className="mt-8">
              Request a quote
            </Button>
          </div>
          <div>
            <ul className="type-body grid gap-3">
              {customBuildFeatures.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <p className="type-body mt-7 border-t border-edge pt-5">
              Hosting and care keep your site online, secure, and up to date. They don&rsquo;t include edits. Those are{" "}
              {money(hourlyRate)} an hour, and we&rsquo;ll quote them before we start.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="every-build" className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-2">
        <h2 id="every-build" className="type-2">
          Included with every website, either way
        </h2>
        <ul className="type-lede grid content-center gap-4">
          {everyBuild.map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>
      </section>

      <section id="services" aria-labelledby="services-title" className="bay bg-stone">
        {/* The deeper blue is easier to read as text on stone. */}
        <div className="wrap section [--tone-accent:var(--color-blue-deep)]">
          <SectionHead
            id="services-title"
            size="type-mega"
            className="mb-12 sm:mb-16"
            title="Everything else has its own price."
            lede={curly(
              `With or without a website from us. Most are paid once, and a few are paid by the month. ${plannedNote}`.trim(),
            )}
          />
          <ServicePrices />
        </div>
      </section>

      <PricingTools />

      <section aria-labelledby="charges" className="bay bg-stone">
        <div className="wrap section">
          <SectionHead
            id="charges"
            size="type-2"
            className="mb-10 sm:mb-12"
            title="What you pay, and when"
            lede="The build is one charge. Monthly care is another. What other companies charge is never folded into either."
          />
          <CompareTable
            caption="What each service costs once, what it costs every month, and what other companies may charge"
            columns={chargeColumns}
            rows={charges}
            highlight="once"
          />
          <p className="type-small mt-6 max-w-[90ch] text-quiet">
            Website setup fees, one-time websites, case studies, lumber checks, and lumber comparisons are invoiced
            before we start. On a monthly plan, we email you an invoice each month, starting when your site launches,
            and it&rsquo;s due in {inWords(monthlyTerms.invoiceDueDays)} days. Taxes are separate. You&rsquo;ll see your
            price, what it covers, and any charge from another company in writing before you agree.
          </p>
        </div>
      </section>

      <section aria-labelledby="compare" className="wrap section">
        <SectionHead
          id="compare"
          size="type-mega"
          className="mb-10 sm:mb-12"
          title="All three plans side by side"
          lede={`Every monthly plan includes your custom website build. ${tierById("growth").name} adds more pages, more edit time, and the setup that helps people nearby find you. ${tierById("contractor-pro").name} adds still more edit time and a managed estimator.`}
        />
        <CompareTable
          caption="Monthly plan comparison"
          columns={monthlyPlans.map((tier) => ({
            id: tier.id,
            name: tier.name,
            detail: `${money(tier.monthly)}/mo + ${money(tier.setupFee)} setup`,
          }))}
          rows={comparison}
          highlight="growth"
        />
      </section>

      <section aria-labelledby="pricing-faq" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.7fr_1fr]">
          <div className="lg:sticky lg:top-[calc(var(--header)+3rem)] lg:self-start">
            <h2 id="pricing-faq" className="type-2">
              The fine print, in plain English
            </h2>
            <p className="type-lede mt-6 max-w-[40ch] text-quiet">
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
        <p className="type-lede border-t border-rule pt-8">
          Need something that isn&rsquo;t on this page?{" "}
          <Link href="/contact/" className="link font-semibold">
            Tell us what your business needs.
          </Link>
        </p>
      </section>
    </>
  );
}
