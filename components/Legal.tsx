import type { ReactNode } from "react";
import PageHead from "@/components/ui/PageHead";

/** The privacy policy and the terms: each heading beside what it covers, so it can be skimmed. */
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
  return (
    <>
      <PageHead title={title} lede={`Last updated ${updated}.`} />
      <div className="wrap grid gap-10 pb-[clamp(4.5rem,9vw,8.5rem)] sm:gap-14">
        <p className="type-lede max-w-[62ch]">{intro}</p>
        {sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-x-16 gap-y-4 border-t-2 border-black pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
          >
            <h2 className="type-3">{section.title}</h2>
            <div className="type-body grid max-w-[68ch] gap-4">{section.body}</div>
          </section>
        ))}
      </div>
    </>
  );
}
