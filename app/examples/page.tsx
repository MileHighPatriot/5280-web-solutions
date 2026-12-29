import type { Metadata } from "next";
import ExampleCard from "@/components/examples/ExampleCard";
import Hall from "@/components/examples/Hall";
import Button from "@/components/ui/Button";
import { exampleGroups } from "@/data/examples";
import { trades } from "@/data/industries";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "Examples",
  description:
    "Try an example of each service: a website, a redesign, a fence estimator, a 3D pavilion, a lumber comparison and more, each for a made-up contractor.",
  path: "/examples/",
});

export default function ExamplesPage() {
  return (
    <>
      <Hall
        title="See what you’d get."
        lede="An example of everything we do, each for a different kind of contractor. The companies, jobs and prices are made up, and the photos are stock photos. None of it is client work."
      >
        <Button href="/industries/" variant="outline" className="whitespace-nowrap low:min-h-11 low:px-5 low:py-1.5 low:text-[0.9375rem]">
          Example websites for {trades.length} trades
        </Button>
      </Hall>
      {exampleGroups.map((group, i) => (
        <section key={group.title} aria-labelledby={`group-${i}`} className={`wrap pb-[clamp(5rem,13vh,9.5rem)] ${i ? "" : "hall-out"}`}>
          <h2 id={`group-${i}`} className="type-2">
            {curly(group.title)}
          </h2>
          <ul className="work-grid work-list mt-12">
            {group.items.map((example) => (
              <li key={example.slug} className="work-item">
                <ExampleCard example={example} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
