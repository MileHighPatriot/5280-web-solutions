import Link from "next/link";
import Planned from "@/components/Planned";
import { exampleStatus, examplesForTrade } from "@/data/examples";
import { curly } from "@/lib/text";

/** On a trade's page: the other examples made for the same made-up company. */
export default function TradeExamples({ trade }: { trade: string }) {
  const list = examplesForTrade(trade);
  if (!list.length) return null;
  return (
    <section aria-labelledby="more-examples" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
      <h2 id="more-examples" className="type-2">
        More from {list[0].company.replace(/\.$/, "")}
      </h2>
      <p className="type-lede mt-5 max-w-[56ch] text-quiet">The same made-up company, showing something else we do.</p>
      <ul className="lines mt-8">
        {list.map((example) => (
          <li key={example.slug} className="grid gap-x-12 gap-y-1 py-6 lg:grid-cols-2">
            <h3 className="type-3">
              <Link href={`/examples/${example.slug}/`} className="after:absolute after:inset-0">
                {example.name}
              </Link>
              <Planned when={exampleStatus(example) === "planned"} className="ml-3" />
            </h3>
            <p className="type-body text-quiet">{curly(example.short)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
