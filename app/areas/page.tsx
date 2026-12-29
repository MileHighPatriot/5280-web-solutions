import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Flight from "@/components/areas/Flight";
import { areas } from "@/data/areas";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Service Areas",
  description:
    "Websites for contractors along the Front Range: Fort Collins, Boulder, Denver, Aurora, Lakewood, Castle Rock, Colorado Springs, and the towns in between.",
  path: "/areas/",
});

export default function AreasPage() {
  return (
    <>
      <Flight
        title="Local websites, up and down I-25."
        lede="We work with contractors from Fort Collins and Greeley to Colorado Springs, meeting in person or working fully remote, whichever is easier for you."
      />

      <section aria-labelledby="cities" className="towns wrap section">
        <h2 id="cities" className="type-2">
          Every city we serve
        </h2>
        <ul className="city-names" style={{ "--count": site.cities.length } as CSSProperties}>
          {site.cities.map((city, n) => {
            const area = areas.find((it) => it.city === city);
            return (
              <li key={city} style={{ "--n": n } as CSSProperties}>
                {area ? <Link href={`/areas/${area.slug}/`}>{city}</Link> : city}
              </li>
            );
          })}
        </ul>
        <div className="mt-10 grid gap-x-16 gap-y-4 sm:mt-14 lg:grid-cols-2">
          <p className="type-lede max-w-[52ch]">
            Outside this list? If you&rsquo;re anywhere along the Front Range,{" "}
            <Link href="/contact/" className="link font-semibold">
              reach out
            </Link>
            . Remote projects are welcome too.
          </p>
          <p className="max-w-[52ch] text-quiet lg:pt-1.5">
            They run from north to south, and our featured areas have a page of their own. In the picture above, every
            town and highway is where it really is. The street lights are made up.
          </p>
        </div>
      </section>
    </>
  );
}
