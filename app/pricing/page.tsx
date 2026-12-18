import type { Metadata } from "next";
import Link from "next/link";
import AddOns from "@/components/AddOns";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PlanFinder from "@/components/PlanFinder";
import Pricing, { AlternativesTable, ComparisonTable } from "@/components/Pricing";
import PriceTag from "@/components/PriceTag";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/Section";
import { pricingFaq } from "@/data/faq";
import { alternativesCheckedOn, money, tiers } from "@/data/pricing";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description: `Website plans from ${money(tiers[0].monthly)}/month with a small setup fee, or a one-time flat-fee build you own outright. Clear pricing for Front Range small businesses.`,
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pricingFaq)} />

      <PageHeader
        route="/pricing/"
        tone="bold"
        visual={<PriceTag />}
        eyebrow="Pricing · Simple and upfront"
        title="Two ways to work with us."
        lede={
          <>
            Spread the cost with a monthly plan, or pay once and own your site outright. Either way you get a custom
            site built by a real person on the Front Range. Not sure which fits?{" "}
            <Link href="/pricing/#plan-finder" className="font-bold underline underline-offset-4">
              Try the 30-second plan finder
            </Link>
            .
          </>
        }
        actions={
          <>
            <Button href="#monthly">
              Monthly plans
            </Button>
            <Button href="#flat-fee" variant="outline-light">
              One-time flat-fee build
            </Button>
          </>
        }
      />

      <section className="container-x pt-14 pb-16 sm:pt-20 sm:pb-20">
        <Pricing headingLevel="h1" intro={false} />
      </section>

      <section aria-labelledby="add-ons" className="container-x pb-16 sm:pb-24">
        <AddOns />
      </section>

      <section id="plan-finder" aria-labelledby="finder" className="container-x pb-16 sm:pb-24">
        <SectionHeading
          id="finder"
          eyebrow="Plan finder"
          title="Not sure which plan? Answer three questions."
          lede="Your recommendation and a cost comparison update as you choose. No email required."
        />
        <div className="mt-10">
          <PlanFinder />
        </div>
      </section>

      <section aria-labelledby="alternatives" className="container-x pb-16 sm:pb-24">
        <SectionHeading
          id="alternatives"
          eyebrow="Your other options"
          title="How a plan stacks up against doing it yourself, or hiring an agency."
          lede="A website builder is cheap until you count your weekends. An agency does great work at agency prices. A plan sits in between: custom work, a real person, one monthly price."
        />
        <div className="mt-10">
          <AlternativesTable />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-stone">
          Do it yourself: Wix and Squarespace plans a small business would typically use, billed yearly. Agency: starting
          prices published by Denver web design firms. Both checked {alternativesCheckedOn}.
        </p>
      </section>

      <section aria-labelledby="compare" className="border-t border-cream/10 bg-paper/60">
        <div className="container-x section-y">
          <SectionHeading
            id="compare"
            eyebrow="Compare monthly plans"
            title="Every plan side by side"
            lede="All three monthly plans include your custom website build. What changes as you go up is how much ongoing help you get."
          />
          <div className="mt-10">
            <ComparisonTable />
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-faq" className="container-x section-y">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="pricing-faq"
              eyebrow="Pricing questions"
              title="The fine print, in plain English"
              lede={
                <>
                  Still unsure which option fits? Call or text{" "}
                  <a href={site.phoneHref} className="font-semibold text-cream underline underline-offset-4">
                    {site.phoneDisplay}
                  </a>{" "}
                  and we&rsquo;ll help you choose.
                </>
              }
            />
            <div className="mt-8">
              <Button href="/contact/?plan=not-sure" variant="dark">
                Help me choose
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Faq items={pricingFaq} />
          </div>
        </div>
      </section>
      <section aria-label="Custom projects" className="border-t border-cream/10">
        <div className="container-x py-12 text-center">
          <p className="text-lg text-stone">
            Need something more custom, like online booking, e-commerce, or ad management?{" "}
            <Link href="/contact/" className="font-bold text-ice underline underline-offset-4">
              Let&rsquo;s talk about your specific business.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
