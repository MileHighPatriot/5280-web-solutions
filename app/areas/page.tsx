import type { Metadata } from "next";
import Link from "next/link";
import Route from "@/components/areas/Route";
import PageHead from "@/components/ui/PageHead";
import SectionHead from "@/components/ui/SectionHead";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Service Areas",
  description:
    "Web design for small businesses along the Front Range: Fort Collins, Boulder, Denver, Aurora, Lakewood, Castle Rock, Colorado Springs, and towns in between.",
  path: "/areas/",
});

export default function AreasPage() {
  return (
    <>
      <PageHead
        title="Local websites, up and down I-25."
        lede="We work with small businesses from Fort Collins and Greeley to Colorado Springs, meeting in person or working fully remote, whichever is easier for you."
      />

      <section aria-labelledby="cities" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <SectionHead
          id="cities"
          size="type-2"
          title="Every city we serve"
          lede="I-25 to scale, from north to south. Towns off the highway sit at their usual exit, and our featured areas have a page of their own."
          className="mb-20 border-t border-rule pt-10"
        />
        <Route />
        <p className="type-lede mt-12 max-w-[52ch] sm:mt-16">
          Outside this list? If you&rsquo;re anywhere along the Front Range,{" "}
          <Link href="/contact/" className="link font-semibold">
            reach out
          </Link>
          . Remote projects are welcome too.
        </p>
      </section>
    </>
  );
}
