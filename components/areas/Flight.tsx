import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FlightStage from "@/components/areas/FlightStage";
import { buttonClass } from "@/components/ui/Button";
import { areas } from "@/data/areas";
import { stops } from "@/data/road";
import { site } from "@/data/site";

/** The same as [data-flat] in flight.css, for a browser with scripts turned off. */
const plain = `.fly-stage{display:none}.fly-still{display:block}.flight .fly-stop{min-height:0;padding-block:0 3.5rem}
.flight .fly-words{position:static;width:auto}.flight .fly-name{margin-bottom:.375rem;font-size:2rem;font-weight:560;line-height:1.1}
.flight .fly-region{font-size:1.125rem}`;

/** The cities with a page of their own, from north to south, and the mile of I-25 each one is at. */
const cities = stops.flatMap(({ cities: [city], mile }) => {
  const area = areas.find((it) => it.city === city);
  return area ? [{ ...area, mile }] : [];
});

/**
 * I-25 at night from a mile up, over every town we serve. Scrolling flies you south. At each city with
 * a page of its own, some of its street lights take off and spell its name, and the words beside it are
 * ordinary words, so a link to #boulder lands at Boulder. Drawing: lib/flight. Styles:
 * app/styles/flight.css. Without 3D there's a picture, and the cities are a plain list.
 */
export default function Flight({ title, lede }: { title: ReactNode; lede: ReactNode }) {
  return (
    <div className="flight night under-bar" suppressHydrationWarning>
      <div className="fly-first" data-stop="">
        <header className="fly-top">
          <h1 className="type-hero">{title}</h1>
          <div className="fly-lede">
            <p className="type-lede">{lede}</p>
            <a href="#cities" className="link mt-3 inline-block py-2 font-semibold">
              See the whole list
            </a>
          </div>
        </header>
        <Image
          src="/areas/night.jpg"
          alt=""
          width={1600}
          height={1000}
          sizes="100vw"
          loading="lazy"
          className="fly-still"
        />
        <FlightStage cities={cities.map(({ slug, city, mile }) => ({ slug, name: city, mile }))} towns={site.cities} />
      </div>

      <h2 className="sr-only">Featured areas</h2>
      {cities.map(({ slug, city, region, nearby }) => (
        <section key={slug} id={slug} aria-labelledby={`${slug}-name`} className="fly-stop" data-stop="">
          <div className="fly-words">
            <h3 id={`${slug}-name`} className="fly-name">
              <Link href={`/areas/${slug}/`}>{city}</Link>
            </h3>
            <p className="fly-region">{region}</p>
            <p className="fly-nearby">Also serving {nearby.slice(0, 3).join(", ")}</p>
            <Link href={`/areas/${slug}/`} className={buttonClass("outline")}>
              See the {city} page
            </Link>
          </div>
        </section>
      ))}
      <noscript>
        <style>{plain}</style>
      </noscript>
    </div>
  );
}
