import type { Metadata } from "next";
import Link from "next/link";
import RoadTape from "@/components/areas/RoadTape";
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

      <section aria-labelledby="cities" className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
        <SectionHead
          id="cities"
          size="type-2"
          title="Every city we serve"
          lede="One mark for every mile of I-25. Towns off the highway sit at their usual exit, and our featured areas have a page of their own."
          className="mb-16 border-t-2 border-black pt-8"
        />
        <RoadTape />
        <p className="type-lede mt-12 max-w-[52ch] border-t-2 border-black pt-8 sm:mt-16">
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
