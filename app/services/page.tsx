import type { Metadata } from "next";
import Link from "next/link";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import DesignList from "@/components/services/DesignList";
import LaunchCard from "@/components/services/LaunchCard";
import Listing from "@/components/services/Listing";
import PhonePlan from "@/components/services/PhonePlan";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import PageHead from "@/components/ui/PageHead";
import SectionHead from "@/components/ui/SectionHead";
import { BigSteps } from "@/components/ui/Steps";
import { industries } from "@/data/industries";
import { everyBuild } from "@/data/pricing";
import { type Service, services, steps } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Services",
  description:
    "Website design and development, hosting, and Google Business Profile setup, plus logos, graphics, and video, from a local developer on the Front Range.",
  path: "/services/",
});

const [newSites, redesigns, care, found, design] = services;

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="Built, hosted, and found."
        lede="Website design and development, hosting, and getting found on Google, plus logos, graphics, and video. You’ll work with one local developer who explains everything in plain English."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href="/pricing/" variant="outline">
            See pricing
          </Button>
        </div>
      </PageHead>

      {/* Each block starts with what it is and ends with what you get; what's between shows it. */}
      <section
        id={newSites.id}
        aria-labelledby={`${newSites.id}-title`}
        className="wrap pt-6 pb-[clamp(5rem,13vh,9.5rem)]"
      >
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_max-content] lg:items-center">
          <ServiceText service={newSites} />
          <PhonePlan
            notes={[
              { part: ".lv-h", at: 7.6, text: "What you do" },
              { part: ".lv-sub", at: 12.4, text: "Where you work" },
              { part: ".lv-btns", at: 16.4, text: "A big button" },
              { part: ".lv-quote", at: 50, text: "What people say about you" },
            ]}
          />
        </div>
      </section>

      <section id={redesigns.id} aria-labelledby={`${redesigns.id}-title`} className="night">
        <div className="wrap section">
          <ServiceText service={redesigns} wide />
          <div className="mt-12 sm:mt-16">
            <BeforeAfterSlider />
          </div>
          <p className="type-small mt-7 text-quiet">
            Illustration of a typical redesign; Joe&rsquo;s CarWash is not a real business. Photo: 4300streetcar,{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" className="link-plain">
              CC BY 4.0
            </a>
            , via Wikimedia Commons, recoloured.
          </p>
        </div>
      </section>

      <section id={care.id} aria-labelledby={`${care.id}-title`} className="wrap section">
        <ServiceText service={care} wide />
      </section>

      <section id={found.id} aria-labelledby={`${found.id}-title`} className="bg-stone">
        <div className="wrap section grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-14 lg:grid-cols-2 lg:items-center">
          <ServiceText service={found} />
          <Listing />
        </div>
      </section>

      <section id={design.id} aria-labelledby={`${design.id}-title`} className="night">
        <div className="wrap section">
          <h2 id={`${design.id}-title`} className="type-1">
            {design.title}
          </h2>
          <div className="mt-7 mb-14 grid gap-x-16 gap-y-5 sm:mb-20 lg:grid-cols-2">
            <p className="type-lede">{curly(design.short)}</p>
            <p className="type-body text-quiet">{curly(design.body)}</p>
          </div>
          <DesignList />
          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-16 gap-y-6 sm:mt-20">
            <p className="type-3 max-w-[24ch]">Want a few of these together, or something that isn&rsquo;t here?</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact/#request">Tell us what you need</Button>
              <Button href={site.phoneHref} variant="outline">
                Call {site.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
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

function ServiceText({ service, wide = false }: { service: Service; wide?: boolean }) {
  const points = (
    <ul className={`type-body grid gap-3.5 ${wide ? "" : "mt-8"}`}>
      {service.points?.map((point) => (
        <CheckItem key={point}>{curly(point)}</CheckItem>
      ))}
    </ul>
  );
  return (
    <div>
      <h2 id={`${service.id}-title`} className="type-1">
        {service.title}
      </h2>
      <div className={wide ? "mt-7 grid gap-x-16 gap-y-9 lg:grid-cols-2" : "mt-7 max-w-[60ch]"}>
        <div>
          <p className="type-lede">{curly(service.short)}</p>
          <p className="type-body mt-5 text-quiet">{curly(service.body)}</p>
        </div>
        {points}
      </div>
    </div>
  );
}
