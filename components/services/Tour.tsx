import type { ReactNode } from "react";
import TourStage from "@/components/services/TourStage";
import CheckItem from "@/components/ui/CheckItem";
import type { Service } from "@/data/services";
import { curly } from "@/lib/text";

/**
 * The top of the services page. The words scroll by as usual, and beside them (above them on a phone)
 * one website goes through all of it: it's put together, an old one is replaced, it's kept running,
 * and it's found on the map. Which part shows follows the words, so a link to #redesigns lands on
 * the redesign. Movement: lib/tour.ts. Styles: app/styles/tour.css.
 */
export default function Tour({
  children,
  services,
  notes,
}: {
  /** The page's heading. */
  children: ReactNode;
  services: Service[];
  /** Small print under a service, by its id. */
  notes: Record<string, ReactNode>;
}) {
  return (
    <div className="tour night under-bar">
      <header className="tour-block tour-top">{children}</header>
      <TourStage />
      {services.map((service) => (
        <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} className="tour-block">
          <h2 id={`${service.id}-title`} className="type-1">
            {service.title}
          </h2>
          <p className="type-lede mt-6">{curly(service.short)}</p>
          <p className="type-body mt-4 text-quiet">{curly(service.body)}</p>
          <ul className="type-body mt-7 grid gap-3">
            {service.points?.map((point) => (
              <CheckItem key={point}>{curly(point)}</CheckItem>
            ))}
          </ul>
          {notes[service.id] ? <p className="type-small mt-7 text-quiet">{notes[service.id]}</p> : null}
        </section>
      ))}
    </div>
  );
}
