import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Pricing from "@/components/Pricing";
import ProjectCard from "@/components/ProjectCard";
import Backdrop, { type BackdropVariant } from "@/components/ui/Backdrop";
import Button, { Check, Dash } from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/Section";
import { industries } from "@/data/industries";
import { money, tiers } from "@/data/pricing";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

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

// Each industry header gets different art, so the pages don't all look alike.
const headerArt: { backdrop: BackdropVariant; seed?: number }[] = [
  { backdrop: "numerals" },
  { backdrop: "topo", seed: 17 },
  { backdrop: "logo" },
  { backdrop: "topo", seed: 23 },
];

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const index = industries.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const industry = industries[index];
  const art = headerArt[index % headerArt.length];
  const tier = tiers.find((item) => item.id === industry.fit.tier)!;
  // Retired concepts drop off automatically; their demo subdomains are gone.
  const showcase = projects.filter((project) => !project.archived && industry.projects.includes(project.slug));
  const others = industries.filter((item) => item.slug !== industry.slug);

  return (
    <>
      <PageHeader
        route={`/industries/${industry.slug}/`}
        backdrop={art.backdrop}
        seed={art.seed}
        eyebrow={`Websites for ${industry.audience}`}
        title={industry.title}
        lede={
          industry.slug === "contractors" ? (
            <>
              {industry.intro}
              <span className="mt-5 block text-base font-semibold text-cream">
                I&rsquo;ve been framing houses around Denver for about 12 years. - Kohlton Luper, founder
              </span>
            </>
          ) : (
            industry.intro
          )
        }
        actions={
          <>
            <Button href="/free-website-check/">Get a free full website report</Button>
            <Button href={site.phoneHref} variant="outline-light" arrow={false}>
              Call {site.phoneDisplay}
            </Button>
          </>
        }
      />

      <section aria-labelledby="needs" className="container-x section-y">
        <SectionHeading
          id="needs"
          eyebrow="What your customers want"
          title="Built around how your customers decide."
          lede="Every site we build starts with what the people visiting it are actually trying to do."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {industry.customerNeeds.map((need, i) => (
            <li key={need.title} className="reveal rounded-2xl bg-paper p-7 ring-1 ring-cream/10">
              <p className="font-mono text-sm font-medium text-ice">0{i + 1}</p>
              <h3 className="t-h3 mt-3">{need.title}</h3>
              <p className="mt-3 leading-relaxed text-stone">{need.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="relative isolate overflow-clip border-y border-cream/10 bg-paper">
        <Backdrop variant="ridge" />
        <section aria-labelledby="included" className="container-x section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="rounded-3xl bg-navy p-8 text-cream sm:p-10 lg:col-span-7">
              <h2 id="included" className="t-h3">
                What we build into your site
              </h2>
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {industry.mustHaves.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check className="mt-0.5 text-ice" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-cream/10 pt-6 text-mist">
                Plus everything every site gets: fast loading, built for phones, set up for Google, and a local
                developer who answers the phone.
              </p>
            </div>
            <div className="lg:col-span-5">
              <h2 className="t-h3">Problems we fix all the time</h2>
              <ul className="mt-6 grid gap-4">
                {industry.problems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Dash className="mt-0.5 text-ice" />
                    <span className="text-stone">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl bg-navy-ink p-6 ring-1 ring-cream/10">
                <p className="t-mono text-stone">Usually the right fit</p>
                <p className="mt-2 text-lg font-bold">
                  {tier.name} plan · {money(tier.monthly)}/mo
                </p>
                <p className="mt-1 text-stone">{industry.fit.reason}</p>
                <Link
                  href="/pricing/"
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-ice"
                >
                  Compare plans
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {showcase.length ? (
        <section aria-labelledby="examples" className="container-x section-y">
          <SectionHeading
            id="examples"
            eyebrow="Examples"
            title={`Sites we've designed for ${industry.audience}.`}
            lede="Concept projects that show the design and features we build. Hover one (or scroll to it on your phone) to see the whole site."
          />
          <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:gap-10">
            {showcase.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-label="Pricing" className={showcase.length ? "border-t border-cream/10 bg-paper/60" : ""}>
        <div className="container-x section-y">
          <Pricing />
        </div>
      </section>

      <nav aria-label="Other industries" className="container-x border-t border-cream/10 py-14">
        <p className="t-mono text-stone">We also build websites for</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/industries/${item.slug}/`}
                className="inline-flex rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-cream/10 transition-shadow hover:ring-ice"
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
