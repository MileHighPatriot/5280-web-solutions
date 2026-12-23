import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LiveShowcase from "@/components/live/LiveShowcase";
import PriceTapes from "@/components/PriceTapes";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import { CloseIcon } from "@/components/ui/icons";
import PageHead from "@/components/ui/PageHead";
import SectionHead from "@/components/ui/SectionHead";
import SiteCard from "@/components/work/SiteCard";
import { industries } from "@/data/industries";
import { flatFee, money, tiers } from "@/data/pricing";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return {};
  return pageMeta({
    title: `Websites for ${industry.label} in Colorado`,
    description:
      industry.metaDescription ??
      `Custom websites for Front Range ${industry.audience}, built and cared for by a local developer. ${industry.intro.split(". ")[0]}. Plans from ${money(tiers[0].monthly)}/mo.`,
    path: `/industries/${industry.slug}/`,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  const tier = tiers.find((item) => item.id === industry.fit.tier)!;
  // Retired concepts drop off automatically; their demo subdomains are gone.
  const concepts = projects.filter((project) => !project.archived && industry.projects.includes(project.slug));
  const others = industries.filter((item) => item.slug !== industry.slug);

  return (
    <>
      <PageHead size="type-1" className="industry-head" title={industry.title} lede={curly(industry.intro)}>
        {industry.slug === "contractors" ? (
          <p className="type-lede mb-7 border-l-[0.75rem] border-tape pl-5 text-black">
            I&rsquo;ve been framing houses around Denver for about 12 years.
            <span className="type-body block text-quiet">Kohlton Luper, founder</span>
          </p>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href={site.phoneHref} variant="outline">
            Call {site.phoneDisplay}
          </Button>
        </div>
      </PageHead>

      <LiveShowcase type={industry.slug} title={<>An example for {industry.audience}</>} />

      <section aria-labelledby="needs" className="wrap section">
        <SectionHead
          id="needs"
          title="Built around how your customers decide."
          lede="Every site we build starts with what the people visiting it are actually trying to do."
        />
        <ul className="mt-12 grid gap-x-12 gap-y-10 sm:mt-16 md:grid-cols-3">
          {industry.customerNeeds.map((need) => (
            <li key={need.title} className="border-t-2 border-black pt-6">
              <h3 className="type-3">{curly(need.title)}</h3>
              <p className="type-body mt-3 max-w-[48ch]">{curly(need.body)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="included" className="on-black bg-black text-white">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="included" className="type-1">
              What we build into your site
            </h2>
            <p className="type-lede mt-7 max-w-[46ch] text-chalkdust">
              Plus everything every site gets: fast loading, built for phones, set up for Google, and a local developer
              who answers the phone.
            </p>
          </div>
          <ul className="type-lede grid content-start gap-5 lg:pt-3">
            {industry.mustHaves.map((item) => (
              <CheckItem key={item}>{curly(item)}</CheckItem>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="problems" className="bg-primer">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <h2 id="problems" className="type-2">
            Problems we fix all the time
          </h2>
          <ul className="grid gap-8 lg:pt-1">
            {industry.problems.map((item) => (
              <li key={item} className="type-3 flex gap-4">
                <span className="mt-[0.05em] flex h-[1.05em] w-[1.05em] shrink-0 items-center justify-center bg-stud text-white">
                  <CloseIcon className="h-[0.75em] w-[0.75em]" />
                </span>
                <span>{curly(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {concepts.length ? (
        <section aria-labelledby="examples" className="wrap section pb-0">
          <SectionHead
            id="examples"
            size="type-2"
            title={<>Sites we&rsquo;ve designed for {industry.audience}.</>}
            lede="Concept projects that show the design and features we build."
          />
          <ul className={`work-grid mt-12 ${concepts.length === 1 ? "work-one" : ""}`}>
            {concepts.map((project) => (
              <li key={project.slug} className="work-item">
                <SiteCard
                  project={project}
                  sizes={
                    concepts.length === 1
                      ? "(min-width: 64rem) 820px, 92vw"
                      : "(min-width: 64rem) 620px, (min-width: 48rem) 46vw, 92vw"
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="fit" className="wrap section">
        <div className="mb-14 grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="fit" className="type-1">
            {tier.name} is usually the right fit.
          </h2>
          <div>
            <p className="type-lede">{curly(industry.fit.reason)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/pricing/?plan=${tier.id}#quote`}>Price yours</Button>
              <Button href="/pricing/" variant="outline">
                Compare plans
              </Button>
            </div>
          </div>
        </div>
        <PriceTapes pick={tier.id} />
        <p className="type-lede mt-14 border-t-2 border-black pt-6">
          Prefer to own it outright? Flat-fee builds from {money(flatFee.buildMin)}, plus {money(flatFee.hostingMin)}/mo
          hosting.
        </p>
      </section>

      <nav aria-labelledby="others" className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
        <h2 id="others" className="type-2">
          We also build websites for
        </h2>
        <ul className="mt-8 columns-1 gap-x-12 border-t-2 border-black pt-5 sm:columns-2 lg:columns-3">
          {others.map((item) => (
            <li key={item.slug} className="break-inside-avoid">
              <Link
                href={`/industries/${item.slug}/`}
                className="type-4 inline-block py-2 text-black underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
