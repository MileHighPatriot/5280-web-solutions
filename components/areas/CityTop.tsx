import Image from "next/image";
import type { ReactNode } from "react";
import CityStage from "@/components/areas/CityStage";
import { site } from "@/data/site";

/** The same as [data-flat] in city.css, for a browser with scripts turned off. */
const plain = `.city .city-stage,.city .city-field,.city .city-sky,.city .city-ground{display:none}.city .fly-still{display:block}
.city{grid-template-rows:auto;min-height:0}.city .city-words{grid-row:1;padding-bottom:10rem}
@media (width<=53.75rem){.city .fly-still{inset:auto 0 0;height:20rem;mask-image:linear-gradient(transparent,#000 40%)}
.city .city-words{padding-bottom:16rem}}`;

/**
 * The top of a city's page: the city at night from a mile up, with its name in lights over it, or the
 * visitor's own once they type it. Drawing: lib/flight. Styles: app/styles/city.css.
 */
export default function CityTop({
  city,
  title,
  lede,
  children,
}: {
  city: string;
  title: ReactNode;
  lede: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="city night under-bar" suppressHydrationWarning>
      <header className="city-words">
        <h1 className="type-1">{title}</h1>
        <p className="type-lede">{lede}</p>
        {children}
      </header>
      {/* Where the name goes, and the ground. */}
      <div className="city-sky" />
      <div className="city-ground" />
      <Image
        src="/areas/night.jpg"
        alt=""
        width={1600}
        height={1000}
        sizes="100vw"
        loading="lazy"
        className="fly-still"
      />
      <CityStage city={city} towns={site.cities} />
      <noscript>
        <style>{plain}</style>
      </noscript>
    </div>
  );
}
