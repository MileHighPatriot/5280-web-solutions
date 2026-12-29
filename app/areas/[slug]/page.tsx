import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CityTop from "@/components/areas/CityTop";
import Route from "@/components/areas/Route";
import PosterRow from "@/components/industries/PosterRow";
import Planned from "@/components/Planned";
import PriceList from "@/components/PriceList";
import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { areas } from "@/data/areas";
import { tradeBySlug } from "@/data/industries";
import { fromPrice } from "@/data/pricing";
import { mileOf } from "@/data/road";
import { plannedNoteForAll, services } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const area = areas.find((item) => item.slug === slug);
  if (!area) return {};
  return pageMeta({
    title: `Contractor Websites in ${area.city}, CO`,
    description: `Websites for ${area.city} contractors, built and hosted by a local Front Range developer. Monthly plans from ${fromPrice}, or a one-time build.`,
    path: `/areas/${area.slug}/`,
  });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = areas.find((item) => item.slug === slug);
  if (!area) notFound();
  const others = areas.filter((item) => item.slug !== area.slug);

  return (
    <>
      <CityTop city={area.city} title={`Websites for ${area.city} contractors.`} lede={curly(area.intro)}>
        <div className="flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href={site.phoneHref} variant="outline">
            Call {site.phoneDisplay}
          </Button>
        </div>
      </CityTop>

      <section aria-labelledby="local" className="bay bg-stone">
        <div className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
          <div>
            <h2 id="local" className="type-1 grows">
              A local developer for {area.city}
            </h2>
            <p className="type-lede mt-8 max-w-[56ch]">{curly(area.local)}</p>
            <h3 className="type-2 mt-20">What we can do for your {area.city} business</h3>
            {plannedNoteForAll ? (
              <p className="type-body mt-4 max-w-[60ch] text-quiet">{curly(plannedNoteForAll)}</p>
            ) : null}
            <ul className="mt-9 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.id} className="border-t border-edge pt-5 sm:last:odd:col-span-2">
                  <h4 className="type-3">
                    <Link href={service.id === "websites" ? "/services/" : `/services/#${service.id}`} className="link">
                      {service.name}
                    </Link>
                    <Planned when={service.status === "planned"} className="ml-3" />
                  </h4>
                  <p className="type-body mt-3">{curly(service.short)}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <Route here={area.slug} />
            <figcaption className="mt-8">
              <p className="text-quiet">
                I-25 to scale. {area.city} is at mile {mileOf(area.city)}.
              </p>
              <h2 className="type-3 mt-8">Also serving</h2>
              <p className="type-body mt-2">{area.nearby.join(", ")}</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="clients" className="wrap section">
        <h2 id="clients" className="type-2 mb-10">
          Examples for {area.city} trades
        </h2>
        <PosterRow items={area.trades.map(tradeBySlug)} />
        <p className="mt-8 text-quiet">We made these companies up to show the idea. Yours gets its own site.</p>
      </section>

      <section aria-labelledby="pricing" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <SectionHead
          id="pricing"
          title="Two ways to work with us"
          lede="Spread the cost with a monthly plan, or pay once and own your site outright. Either way you get a custom site built by a real person on the Front Range."
          className="mb-14 sm:mb-20"
        >
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/pricing/">See full pricing</Button>
            <Button href="/pricing/#plan-finder" variant="outline">
              Help me choose
            </Button>
          </div>
        </SectionHead>
        <PriceList />
      </section>

      <nav aria-labelledby="others" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <h2 id="others" className="type-2">
          Other areas we serve
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-1">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/areas/${item.slug}/`} className="type-3 link inline-block py-2">
                {item.city}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
