import type { ReactNode } from "react";
import ExampleLink from "@/components/examples/ExampleLink";
import TourStage from "@/components/services/TourStage";
import CheckItem from "@/components/ui/CheckItem";
import type { WebsitePart } from "@/data/services";
import { curly } from "@/lib/text";

/**
 * The top of the services page. The words scroll by as usual, and beside them (above them on a phone)
 * one website goes through all of it: it's put together, an old one is replaced, it's kept running,
 * and it's found on the map. Which part shows follows the words, so a link to #redesigns lands on
 * the redesign. Movement: lib/tour.ts. Styles: app/styles/tour.css.
 */
export default function Tour({
  children,
  parts,
  notes,
}: {
  /** The page's heading. */
  children: ReactNode;
  parts: WebsitePart[];
  /** Small print under a part, by its id. */
  notes: Record<string, ReactNode>;
}) {
  return (
    <div className="tour night under-bar">
      <header className="tour-block tour-top">{children}</header>
      <TourStage />
      {parts.map((part) => (
        <section key={part.id} id={part.id} aria-labelledby={`${part.id}-title`} className="tour-block">
          <h2 id={`${part.id}-title`} className="type-1">
            {part.title}
          </h2>
          <p className="type-lede mt-6">{curly(part.short)}</p>
          <p className="type-body mt-4 text-quiet">{curly(part.body)}</p>
          <ul className="type-body mt-7 grid gap-3">
            {part.points.map((point) => (
              <CheckItem key={point}>{curly(point)}</CheckItem>
            ))}
          </ul>
          <p className="type-body mt-6">
            <ExampleLink of={part.id} />
          </p>
          {notes[part.id] ? <p className="type-small mt-7 text-quiet">{notes[part.id]}</p> : null}
        </section>
      ))}
    </div>
  );
}
