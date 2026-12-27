import Link from "next/link";
import { websiteParts } from "@/data/services";
import { curly } from "@/lib/text";

/** The website work as plain lines: big names to scan, one sentence each. The other services have their own list (Made.tsx). */
export default function ServiceList() {
  return (
    <ul className="lines">
      {websiteParts.map((part) => (
        <li
          key={part.id}
          className="grid gap-x-[clamp(1.5rem,6vw,7rem)] gap-y-1.5 py-5 sm:py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center"
        >
          <h3 className="type-2">
            <Link href={`/services/#${part.id}`} className="after:absolute after:inset-0">
              {part.title}
            </Link>
          </h3>
          <p className="max-w-[56ch] text-quiet">{curly(part.short)}</p>
        </li>
      ))}
    </ul>
  );
}
