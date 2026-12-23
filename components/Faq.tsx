import Link from "next/link";
import type { FaqItem } from "@/data/faq";
import { curly } from "@/lib/text";

/** An answer can turn one phrase of itself into a link; the plain text still goes to search engines. */
export type LinkedFaqItem = FaqItem & { link?: { text: string; href: string } };

/** Questions on native <details>, so they work without JavaScript and browser search can open them. */
export default function Faq({ items }: { items: LinkedFaqItem[] }) {
  return (
    <div className="border-t-2 border-black">
      {items.map(({ question, answer, link }) => {
        const [before, after] = link ? answer.split(link.text) : [answer];
        return (
          <details key={question} className="faq group border-b-2 border-black">
            <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 sm:py-6">
              <h3 className="type-4 text-[1.25rem] sm:text-[1.375rem]">{curly(question)}</h3>
              <span aria-hidden="true" className="faq-mark" />
            </summary>
            <p className="type-body max-w-[68ch] pb-7">
              {curly(before)}
              {link ? (
                <Link href={link.href} className="link">
                  {link.text}
                </Link>
              ) : null}
              {after ? curly(after) : null}
            </p>
          </details>
        );
      })}
    </div>
  );
}

export function faqJsonLd(items: LinkedFaqItem[]) {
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
