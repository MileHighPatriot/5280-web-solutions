import type { Metadata } from "next";
import Link from "next/link";
import TradeExamples from "@/components/examples/TradeExamples";
import TradeStage from "@/components/industries/TradeStage";
import Moved, { movedMeta } from "@/components/Moved";
import PriceList from "@/components/PriceList";
import Button from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import { CloseIcon } from "@/components/ui/icons";
import Layers from "@/components/ui/Layers";
import SectionHead from "@/components/ui/SectionHead";
import SiteCard from "@/components/work/SiteCard";
import { industries, trades } from "@/data/industries";
import { customForm, fromPrice, money, tierById } from "@/data/pricing";
import { listedProjects } from "@/data/projects";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly, inWords } from "@/lib/text";

/** Where the founder's own years on the job say the most. */
const framed = new Set(["contractors", "home-builders", "framing", "decks"]);

/** Pages for businesses outside the trades. They're gone, and their addresses send people to the list of trades. */
const retired = [
  "restaurants",
  "salons-barbers",
  "auto-shops",
  "cleaning",
  "churches",
  "nonprofits",
  "fitness",
  "health-wellness",
  "retail",
  "professional-services",
  "pet-services",
  "childcare-education",
  "real-estate",
  "photographers-events",
  "breweries-bars",
  "outdoor-recreation",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return [...industries.map((industry) => industry.slug), ...retired].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return movedMeta("/industries/");
  return pageMeta({
    title: `Websites for ${industry.label} in Colorado`,
    description: industry.metaDescription.replace("{price}", fromPrice),
    path: `/industries/${industry.slug}/`,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) return <Moved to="/industries/" label="See the trades we build websites for" />;
  const tier = tierById(industry.fit.tier);
  const others = trades.filter((item) => item.slug !== industry.slug);
  const examples = listedProjects.filter((project) => project.trade === industry.slug);

  return (
    <>
      <TradeStage type={industry.slug} title={<>An example for {industry.audience}</>}>
        <h1 className="trade-title">{industry.title}</h1>
        <p className="type-lede mt-6 mb-7">{curly(industry.intro)}</p>
        {framed.has(industry.slug) ? (
          <p className="type-lede mb-7 font-semibold">
            I&rsquo;ve been framing houses around Denver for about 12 years.
            <span className="type-body block font-normal text-quiet">Kohlton Luper, founder</span>
          </p>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href={site.phoneHref} variant="outline">
            Call {site.phoneDisplay}
          </Button>
        </div>
      </TradeStage>

      <section aria-labelledby="needs" className="wrap section">
        <SectionHead
          id="needs"
          size="type-mega"
          title="Built around how your customers decide."
          lede="Every site we build starts with what the people visiting it are actually trying to do."
        />
        <ul className="drawn mt-12 grid gap-x-12 gap-y-10 sm:mt-16 md:grid-cols-3">
          {industry.customerNeeds.map((need) => (
            <li key={need.title} className="border-t border-rule pt-6">
              <h3 className="type-3">{curly(need.title)}</h3>
              <p className="type-body mt-3 max-w-[48ch] text-quiet">{curly(need.body)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="included" className="laying bay bg-stone">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <h2 id="included" className="type-1 grows">
              What we build into your site
            </h2>
            <p className="type-lede mt-6 max-w-[46ch] text-quiet">
              Plus everything every site gets: fast loading, built for phones, set up for Google, and a local developer
              who answers the phone.
            </p>
            <Layers count={industry.mustHaves.length} className="mt-10" />
          </div>
          <ul className="type-lede grid content-start gap-5 lg:pt-3">
            {industry.mustHaves.map((item) => (
              <CheckItem key={item}>{curly(item)}</CheckItem>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="problems"
        className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
      >
        <h2 id="problems" className="type-1 grows">
          Problems worth fixing
        </h2>
        <ul className="lg:pt-1">
          {industry.problems.map((item) => (
            <li key={item} className="type-3 flex gap-4 border-t border-rule py-6">
              <CloseIcon className="mt-[0.05em] h-[1em] w-[1em] text-quiet" />
              <span>{curly(item)}</span>
            </li>
          ))}
        </ul>
      </section>

      {examples.length ? (
        <section aria-labelledby="examples" className="wrap pb-[clamp(1rem,3vh,2rem)]">
          <SectionHead
            id="examples"
            size="type-2"
            title={<>Sites we&rsquo;ve designed for {industry.audience}.</>}
            lede={
              examples.some((project) => project.client)
                ? undefined
                : "Concept projects that show the design and features we build."
            }
          />
          <ul className={`work-grid mt-12 ${examples.length === 1 ? "work-one" : ""}`}>
            {examples.map((project) => (
              <li key={project.slug} className="work-item">
                <SiteCard
                  project={project}
                  sizes={
                    examples.length === 1
                      ? "(min-width: 64rem) 900px, 92vw"
                      : "(min-width: 64rem) 620px, (min-width: 48rem) 46vw, 92vw"
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="fit" className="wrap section">
        <div className="mb-14 grid gap-x-16 gap-y-6 sm:mb-20 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="fit" className="type-1 grows max-w-[14ch]">
            {tier.name} is usually the right fit.
          </h2>
          <div>
            <p className="type-lede">
              {curly(industry.fit.reason)}
              {tier.id === "basic" ? (
                <>
                  {" "}
                  {tier.name} covers up to {inWords(tier.pages)} pages and a contact form. A custom form is{" "}
                  {money(customForm)}, and anything else gets a price before we start.
                </>
              ) : null}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/pricing/?plan=${tier.id}#quote`}>Price yours</Button>
              <Button href="/pricing/" variant="outline">
                Compare plans
              </Button>
            </div>
          </div>
        </div>
        <PriceList pick={tier.id} />
      </section>

      <TradeExamples trade={industry.slug} />

      <nav aria-labelledby="others" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <h2 id="others" className="type-2">
          We also build websites for
        </h2>
        <ul className="mt-8 columns-1 gap-x-12 border-t border-rule pt-5 sm:columns-2 lg:columns-3">
          {others.map((item) => (
            <li key={item.slug} className="break-inside-avoid">
              <Link
                href={`/industries/${item.slug}/`}
                className="type-4 inline-block py-2 underline-offset-4 hover:underline"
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
