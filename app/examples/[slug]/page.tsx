import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { demos } from "@/components/examples/demos";
import Button from "@/components/ui/Button";
import { examples, exampleStatus, statusLine } from "@/data/examples";
import { serviceById } from "@/data/services";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return examples.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/examples/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const example = examples.find((item) => item.slug === slug)!;
  return pageMeta({
    title: `${example.name} Example`,
    description: `${example.short} A made-up company, with made-up jobs and prices, to show the idea.`,
    path: `/examples/${slug}/`,
  });
}

export default async function ExamplePage({ params }: PageProps<"/examples/[slug]">) {
  const { slug } = await params;
  const at = examples.findIndex((item) => item.slug === slug);
  const example = examples[at];
  const next = examples[(at + 1) % examples.length];
  const status = exampleStatus(example);
  const Demo = demos[slug];
  const service = example.service && serviceById(example.service);

  return (
    <>
      <div className="night under-bar">
        <header className="wrap grid gap-x-16 gap-y-7 pt-12 pb-14 sm:pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:pt-20 lg:pb-16">
          <h1 className="type-1">{curly(example.title)}</h1>
          <div className="max-w-[60ch] lg:pb-1.5">
            <p className="type-lede">{curly(example.lede)}</p>
            <p className="type-body mt-5 text-quiet">
              <strong className="font-semibold text-strong">
                {example.name}. {curly(statusLine[status])}
              </strong>{" "}
              {example.company.replace(/\.$/, "")} is a made-up company, not a client.
            </p>
          </div>
        </header>
      </div>

      <div className="demo">
        <Demo />
      </div>

      <section aria-labelledby="about-this" className="bay bg-stone">
        <div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <h2 id="about-this" className="type-2">
            What’s real, and what isn’t
          </h2>
          <div className="max-w-[60ch]">
            <p className="type-lede">
              {example.company.replace(/\.$/, "")} doesn&rsquo;t exist. {curly(example.madeUp)}
            </p>
            {service ? (
              <>
                <p className="type-body mt-5 text-quiet">
                  {status === "now"
                    ? "The service is real, and you can hire us for it today. Its price and what it covers are on the services page."
                    : "The service is planned and not open yet. What it would cost and cover is on the services page."}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`/contact/?plan=${service.id}#request`}>
                    {status === "now" ? "Get started" : "Ask about it"}
                  </Button>
                  <Button href={`/services/#${example.part ?? service.id}`} variant="outline">
                    What it covers
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="type-body mt-5 text-quiet">
                  The service is real, and it&rsquo;s by quote. Tell us what you need, and you&rsquo;ll have a price in
                  writing before any work starts.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    href={`/contact/?question=${encodeURIComponent(`I'd like a quote for: ${example.name.toLowerCase()}. `)}#request`}
                  >
                    Get a quote
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <nav aria-label="More examples" className="wrap section grid items-end gap-x-16 gap-y-10 lg:grid-cols-2">
        <p className="type-2">
          <span className="type-lede block pb-2 font-normal tracking-normal text-quiet">Next example</span>
          <Link href={`/examples/${next.slug}/`} className="underline-offset-8 hover:underline hover:decoration-3">
            {next.name}
          </Link>
        </p>
        <Link
          href={`/examples/${next.slug}/`}
          tabIndex={-1}
          aria-hidden="true"
          className="next-pic lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <Image
            src={`/examples/cards/${next.slug}.webp`}
            alt=""
            width={1280}
            height={800}
            sizes="(min-width: 64rem) 45vw, 92vw"
          />
        </Link>
        <Link href="/examples/" className="link self-start justify-self-start py-2 font-semibold">
          All examples
        </Link>
      </nav>
    </>
  );
}
