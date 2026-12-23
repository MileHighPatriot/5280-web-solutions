import Link from "next/link";
import { services } from "@/data/services";
import { curly } from "@/lib/text";

/** The website services as plain lines: big names to scan, one sentence each. The design work has its own list (Made.tsx). */
export default function ServiceList() {
  return (
    <ul className="lines">
      {services
        .filter((service) => service.points)
        .map((service) => (
          <li
            key={service.id}
            className="grid gap-x-[clamp(1.5rem,6vw,7rem)] gap-y-1.5 py-5 sm:py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center"
          >
            <h3 className="type-2">
              <Link href={`/services/#${service.id}`} className="after:absolute after:inset-0">
                {service.title}
              </Link>
            </h3>
            <p className="max-w-[56ch] text-quiet">{curly(service.short)}</p>
          </li>
        ))}
    </ul>
  );
}
