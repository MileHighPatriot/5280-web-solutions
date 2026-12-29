import type { Metadata } from "next";
import IndustryPicker from "@/components/industries/IndustryPicker";
import Button from "@/components/ui/Button";
import { industryGroups, tradeBySlug, wallIndustries } from "@/data/industries";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Websites for Contractors, by Trade",
  description:
    "Websites built around how each trade gets hired: remodelers, home builders, framers, roofers, deck builders, plumbers, electricians, and more along the Front Range.",
  path: "/industries/",
});

/** First sentence of the intro, or the first two when the first is very short. */
function teaser(intro: string) {
  const sentences = intro.split(/(?<=\.)\s+/);
  return sentences[0].length < 50 ? sentences.slice(0, 2).join(" ") : sentences[0];
}

export default function IndustriesPage() {
  const groups = industryGroups.map((group) => ({
    title: group.title,
    items: group.slugs.map((slug) => {
      const { label, audience, intro } = tradeBySlug(slug);
      return { slug, label, audience, teaser: curly(teaser(intro)) };
    }),
  }));

  return (
    <>
      <IndustryPicker
        title="Built for how your trade gets hired."
        lede="A roofer, a plumber, and a home builder need very different websites. Pick yours to see what goes into a good one, and what usually goes wrong."
        groups={groups}
        wall={wallIndustries}
      />

      <section aria-labelledby="not-listed" className="bay night azure">
        <div className="wrap section flex flex-col gap-x-16 gap-y-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="not-listed" className="type-mega grows">
              Don&rsquo;t see your trade?
            </h2>
            <p className="type-lede mt-5 max-w-[52ch] text-quiet">
              If you build, fix, or install things on the Front Range, we can build you a website for it. Tell us what
              you do. Other local businesses can ask, too.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0 lg:flex-nowrap">
            <Button href="/free-website-check/">Get a free full website report</Button>
            <Button href={site.phoneHref} variant="outline">
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
