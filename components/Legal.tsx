import type { ReactNode } from "react";
import LegalList from "@/components/LegalList";
import PageHead from "@/components/ui/PageHead";

/** The privacy policy and the terms: what's in them down the side, and the words. */
export default function Legal({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: { title: string; body: ReactNode }[];
}) {
  const parts = sections.map((section) => ({
    ...section,
    id: section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  }));
  return (
    <>
      <PageHead title={title} lede={`Last updated ${updated}.`} />
      <div className="legal wrap">
        <LegalList parts={parts.map(({ id, title }) => ({ id, title }))} />
        <div className="legal-text">
          <p className="type-lede max-w-[62ch]">{intro}</p>
          {parts.map((part) => (
            <section key={part.id} id={part.id} aria-labelledby={`${part.id}-title`} className="fold">
              <h2 id={`${part.id}-title`} className="type-3">
                {part.title}
              </h2>
              <div className="type-body grid max-w-[68ch] gap-4">{part.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
