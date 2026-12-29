import Link from "next/link";
import type { FaqItem } from "@/data/faq";
import { curly } from "@/lib/text";

/** Questions on native <details>, so they work without JavaScript and browser search can open them. */
export default function Faq({
  items,
  open,
  hit,
}: {
  items: FaqItem[];
  /** Start with every answer showing. */
  open?: boolean;
  /** Marks the words this says yes to. */
  hit?: (word: string) => boolean;
}) {
  return (
    <div className="border-t border-rule">
      {items.map((item) => (
        <details key={item.question} open={open} className="faq border-b border-rule">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 sm:py-6">
            <h3 className="type-4 text-[1.25rem] sm:text-[1.4375rem]">
              <Marked text={item.question} hit={hit} />
            </h3>
            <span aria-hidden="true" className="faq-mark" />
          </summary>
          <p className="type-body max-w-[68ch] pb-7 text-quiet">
            <Answer item={item} hit={hit} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** An answer, with one phrase of it as a link if it has one. */
export function Answer({ item: { answer, link }, hit }: { item: FaqItem; hit?: (word: string) => boolean }) {
  const [before, after] = link ? answer.split(link.text) : [answer];
  return (
    <>
      <Marked text={before} hit={hit} />
      {link ? (
        <Link href={link.href} className="link">
          <Marked text={link.text} hit={hit} />
        </Link>
      ) : null}
      {after ? <Marked text={after} hit={hit} /> : null}
    </>
  );
}

function Marked({ text, hit }: { text: string; hit?: (word: string) => boolean }) {
  const typeset = curly(text);
  if (!hit) return typeset;
  // Splitting on a captured pattern leaves the words at the odd places and what's between them at the even.
  return typeset
    .split(/([a-z0-9]+(?:\u2019[a-z]+)*)/i)
    .map((part, i) => (i % 2 && hit(part) ? <mark key={i}>{part}</mark> : part));
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
