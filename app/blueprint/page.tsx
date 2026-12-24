import type { Metadata } from "next";
import Builder from "@/components/blueprint/Builder";
import Button from "@/components/ui/Button";
import { industryGroups } from "@/data/industries";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Website Planner",
  description: "Pick what your business does and see the pages and features your site should have. Free, no sign-up.",
  path: "/blueprint/",
});

export default function BlueprintPage() {
  return (
    <>
      <Builder groups={industryGroups}>
        <noscript>
          <style>{".bp-slot,.bp-cue{display:none}.bp .bp-top{min-height:0}"}</style>
        </noscript>
        <h1 className="bp-name">See the plan for your site in ten seconds.</h1>
        <p className="type-lede bp-lede">
          Pick what you do and we&rsquo;ll draw up the pages and features your customers look for, the same plan we
          start every build with. Then add, remove, and rearrange until it fits.
        </p>
      </Builder>

      <section
        aria-labelledby="report-cta"
        className="wrap section flex flex-wrap items-end justify-between gap-x-16 gap-y-7"
      >
        <div>
          <h2 id="report-cta" className="type-2">
            Already have a website?
          </h2>
          <p className="type-lede mt-4 max-w-[46ch] text-quiet">
            See how it stacks up. The free report grades it A to F, in plain English.
          </p>
        </div>
        <Button href="/free-website-check/">Get a free full website report</Button>
      </section>
    </>
  );
}
