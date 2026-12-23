import type { Metadata } from "next";
import Link from "next/link";
import LaunchCard from "@/components/services/LaunchCard";
import Spread from "@/components/services/Spread";
import Tour from "@/components/services/Tour";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import SectionHead from "@/components/ui/SectionHead";
import { BigSteps } from "@/components/ui/Steps";
import { industries } from "@/data/industries";
import { everyBuild } from "@/data/pricing";
import { services, steps } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description:
    "Website design and development, hosting, and Google Business Profile setup, plus logos, graphics, and video, from a local developer on the Front Range.",
  path: "/services/",
});

/** The first four are shown on the stage. The design work has a section of its own. */
const design = services.find((service) => service.id === "design")!;
const toured = services.filter((service) => service !== design);

export default function ServicesPage() {
  return (
    <>
      <Tour
        services={toured}
        notes={{
          redesigns: (
            <>
              Illustration of a typical redesign; Joe&rsquo;s CarWash is not a real business. Photo: 4300streetcar,{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" className="link-plain">
                CC BY 4.0
              </a>
              , via Wikimedia Commons, recoloured.
            </>
          ),
          "get-found": "An example. Where you land is up to Google, and nobody can honestly promise you first place.",
        }}
      >
        <h1 className="type-hero">Built, hosted, and found.</h1>
        <p className="type-lede mt-7 text-quiet">
          Website design and development, hosting, and getting found on Google, plus logos, graphics, and video.
          You&rsquo;ll work with one local developer who explains everything in plain English.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href="/pricing/" variant="outline">
            See pricing
          </Button>
        </div>
      </Tour>

      <section id={design.id} aria-labelledby={`${design.id}-title`} className="night">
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
            </div>
          }
        >
          <h2 id={`${design.id}-title`} className="type-1">
            {design.title}
          </h2>
          <p className="type-lede mt-6">{curly(design.short)}</p>
          <p className="type-body mt-4 text-quiet">{curly(design.body)}</p>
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

      <section aria-labelledby="how" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <SectionHead id="how" title="Four simple steps." className="mb-12 sm:mb-16" />
        <BigSteps steps={steps} />
      </section>

      <section aria-labelledby="launch" className="bg-stone">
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
          Built for businesses like yours
        </h2>
        <ul className="mt-8 columns-1 gap-x-12 border-t border-rule pt-5 sm:columns-2 lg:columns-3">
          {industries.map((industry) => (
            <li key={industry.slug} className="break-inside-avoid">
              <Link
                href={`/industries/${industry.slug}/`}
                className="type-3 inline-block py-2 underline-offset-4 hover:underline"
              >
                {industry.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="type-lede mt-8 max-w-[52ch]">
          Don&rsquo;t see your industry? If you serve customers on the Front Range, we can help.
        </p>
      </section>
    </>
  );
}
