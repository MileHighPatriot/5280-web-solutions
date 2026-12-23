import type { Metadata } from "next";
import Builder from "@/components/blueprint/Builder";
import Button from "@/components/ui/Button";
import PageHead from "@/components/ui/PageHead";
import { industryGroups } from "@/data/industries";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Website Blueprint",
  description: "Pick what your business does and see the pages and features your site should have. Free, no sign-up.",
  path: "/blueprint/",
});

export default function BlueprintPage() {
  return (
    <>
      <Builder groups={industryGroups}>
        <PageHead
          size="type-2"
          title="See the plan for your site in ten seconds."
          lede="Pick what you do and we’ll draw up the pages and features your customers look for, the same plan we start every build with. Then add, remove, and rearrange until it fits."
          className="pb-9 lg:pt-12 lg:pb-9"
        />
      </Builder>

      <section
        aria-labelledby="report-cta"
        className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-7 py-[clamp(3.5rem,6vw,5.5rem)]"
      >
        <div>
          <h2 id="report-cta" className="type-2">
            Already have a website?
          </h2>
          <p className="type-lede mt-4 max-w-[46ch]">
            See how it stacks up. The free report grades it A to F, in plain English.
          </p>
        </div>
        <Button href="/free-website-check/">Get a free full website report</Button>
      </section>
    </>
  );
}
