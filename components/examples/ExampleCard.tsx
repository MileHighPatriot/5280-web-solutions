import Image from "next/image";
import Link from "next/link";
import Planned from "@/components/Planned";
import { type Example, exampleStatus } from "@/data/examples";
import { curly } from "@/lib/text";

/** One example in a list: its picture, then what it is. The same card as on the Work page (app/styles/work.css). */
export default function ExampleCard({ example }: { example: Example }) {
  return (
    <>
      <Link href={`/examples/${example.slug}/`} tabIndex={-1} aria-hidden="true" className="work-shot" data-portal={`example/${example.slug}`}>
        <Image
          src={`/examples/cards/${example.slug}.webp`}
          alt=""
          width={1280}
          height={800}
          sizes="(min-width: 64rem) 620px, (min-width: 48rem) 46vw, 92vw"
        />
      </Link>
      <div className="work-text">
        <h3 className="type-3">
          <Link href={`/examples/${example.slug}/`} className="underline-offset-4 hover:underline">
            {example.name}
          </Link>
          <Planned when={exampleStatus(example) === "planned"} className="ml-3" />
        </h3>
        <p className="mt-2 text-quiet">{example.company}, a made-up company</p>
        <p className="work-summary type-body mt-3">{curly(example.short)}</p>
      </div>
    </>
  );
}
