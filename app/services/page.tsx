import type { Metadata } from "next";
import Link from "next/link";
import LaunchCard from "@/components/services/LaunchCard";
import Spread from "@/components/services/Spread";
import Tour from "@/components/services/Tour";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import GlassSteps from "@/components/ui/GlassSteps";
import SectionHead from "@/components/ui/SectionHead";
import { trades } from "@/data/industries";
import { everyBuild } from "@/data/pricing";
import { plannedNote, steps, websiteParts } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description:
    "Websites and care for Front Range contractors, plus estimators, 3D configurators, project marketing, lumber bid comparison, and automation.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <Tour
        parts={websiteParts}
        notes={{
          redesigns: "An illustration of a typical redesign. Fourpost is not a real business, and the pavilion is a stock photo.",
          "get-found": "An example. Where you land is up to Google, and nobody can honestly promise you first place.",
        }}
      >
        <h1 className="type-hero">Built, hosted, and found.</h1>
        <p className="type-lede mt-7 text-quiet">
          Websites for contractors: designed, built, looked after, and set up for Google. Further down are
          estimators, 3D, project marketing, and help for your office. You&rsquo;ll work with one local developer who
          explains everything in plain English.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href="/pricing/" variant="outline">
            See pricing
          </Button>
        </div>
      </Tour>

      <section id="tools" aria-labelledby="tools-title" className="night">
        <Spread
          after={
            <div className="mt-20">
              <p className="type-3">Want a few of these together, or something that isn&rsquo;t here?</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact/#request">Tell us what you need</Button>
                <Button href={site.phoneHref} variant="outline">
                  Call {site.phoneDisplay}
                </Button>
              </div>
              <p className="type-body mt-6">
                <Link href="/examples/" className="link font-semibold">
                  See all the examples
                </Link>
              </p>
            </div>
          }
        >
          <h2 id="tools-title" className="type-1 grows">
            The rest of the job.
          </h2>
          <p className="type-lede mt-6">
            Pricing it, showing it, buying the lumber, and getting the next one. Everything on this table is a sample
            from a made-up job, with stock photos, and each service links to a fuller example from another made-up company.
          </p>
          {plannedNote ? <p className="type-body mt-4 text-quiet">{curly(plannedNote)}</p> : null}
        </Spread>
      </section>

      <section aria-labelledby="included" className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <SectionHead
          id="included"
          size="type-2"
          title="The essentials, done right, every time."
          lede="Whether you choose a monthly plan or a one-time build, every site starts with the same solid foundation."
        />
        <ul className="type-lede grid content-start gap-4 lg:pt-2">
          {everyBuild.map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>
      </section>

      <GlassSteps id="how" title="Four simple steps." steps={steps} />

      <section aria-labelledby="launch" className="bay bg-stone">
        <div className="wrap section grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-12 lg:grid-cols-2 lg:items-center">
          <SectionHead
            id="launch"
            title="Nothing goes live unchecked."
            lede="Before your site launches, we run the same checklist every time, so the first customer who finds you gets a site that works."
          />
          <LaunchCard />
        </div>
      </section>

      <section aria-labelledby="industries" className="wrap section">
        <h2 id="industries" className="type-2">
          Built for the trades
        </h2>
        <ul className="mt-8 columns-1 gap-x-12 border-t border-rule pt-5 sm:columns-2 lg:columns-3">
          {trades.map((trade) => (
            <li key={trade.slug} className="break-inside-avoid">
              <Link
                href={`/industries/${trade.slug}/`}
                className="type-3 inline-block py-2 underline-offset-4 hover:underline"
              >
                {trade.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="type-lede mt-8 max-w-[52ch]">
          Don&rsquo;t see your trade? If you build it, fix it, or finish it on the Front Range, we can help.
        </p>
      </section>
    </>
  );
}
