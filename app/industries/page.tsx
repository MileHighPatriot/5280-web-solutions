import type { Metadata } from "next";
import IndustryPicker from "@/components/industries/IndustryPicker";
import Button from "@/components/ui/Button";
import PageHead from "@/components/ui/PageHead";
import { industries, industryGroups } from "@/data/industries";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Industries",
  description:
    "Websites built around how each business gets customers: contractors, restaurants, churches, nonprofits, salons, gyms, shops, and more along the Front Range.",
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
      const { label, audience, intro } = industries.find((item) => item.slug === slug)!;
      return { slug, label, audience, teaser: curly(teaser(intro)) };
    }),
  }));

  return (
    <>
      <PageHead
        size="type-1"
        title="Built for how your business gets customers."
        lede="A restaurant, a church, and a roofer need very different websites. Pick yours to see what we build in and the problems we fix most often."
      />

      <IndustryPicker groups={groups} />

      <section aria-labelledby="not-listed" className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="work-empty !min-h-0 !flex-none !justify-start gap-6 lg:!flex-row lg:!items-end lg:!justify-between">
          <div>
            <h2 id="not-listed" className="type-2 text-chalk">
              Don&rsquo;t see your business?
            </h2>
            <p className="type-lede mt-4 max-w-[52ch]">
              If you serve customers on the Front Range, we can build you a site that brings them in. Tell us what you
              do.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0 lg:flex-nowrap">
            <Button href="/free-website-check/">Get a free full website report</Button>
            <Button href={site.phoneHref} variant="outline">
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
        <span aria-hidden="true" className="work-tape ticks" />
      </section>
    </>
  );
}
