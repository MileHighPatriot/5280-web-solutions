import type { Metadata } from "next";
import Link from "next/link";
import AddOns from "@/components/AddOns";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PlanFinder from "@/components/PlanFinder";
import Pricing, { ComparisonTable } from "@/components/Pricing";
import PriceTag from "@/components/PriceTag";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/Section";
import { pricingFaq } from "@/data/faq";
import { flatFee, money, monthlyTerms, startingMonthly } from "@/data/pricing";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Pricing",
  description: `Website plans from ${money(startingMonthly)}/month plus setup, or a one-time custom build from ${money(flatFee.buildFrom)}. Clear pricing for Front Range small businesses.`,
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pricingFaq)} />

      <PageHeader
        tone="orange"
        visual={<PriceTag />}
        eyebrow="Pricing · Simple and upfront"
        title="Two ways to work with us."
        lede={
          <>
            Spread the cost with a monthly plan, or pay once for a custom build. Either way you get a custom
            site built by a real person on the Front Range. Not sure which fits?{" "}
            <Link href="/pricing/#plan-finder" className="font-bold underline underline-offset-4">
              Try the 30-second plan finder
            </Link>
            .
          </>
        }
        actions={
          <>
            <Button href="#monthly" variant="dark">
              Monthly plans
            </Button>
            <Button href="#flat-fee" variant="outline-ink">
              Pay once: custom build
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
          lede="Your recommendation and a cost estimate update as you choose. No email required."
        />
        <div className="mt-10">
          <PlanFinder />
        </div>
      </section>

      <section aria-labelledby="compare" className="border-t border-cream/10 bg-paper/60">
        <div className="container-x section-y">
          <SectionHeading
            id="compare"
            eyebrow="Compare monthly plans"
            title="Both plans side by side"
            lede={`Both monthly plans include your custom website build and a ${monthlyTerms.commitmentMonths}-month initial commitment. Growth adds more pages, more edit time, and the setup work that helps locals find you.`}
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
            Need something built from scratch, like a custom booking system, online store, customer logins, or a
            calculator? Those are quoted on their own, with any third-party charges spelled out.{" "}
            <Link href="/contact/" className="font-bold text-ember underline underline-offset-4">
              Let&rsquo;s talk about your specific business.
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
