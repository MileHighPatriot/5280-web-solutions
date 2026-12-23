import Link from "next/link";
import { services } from "@/data/services";
import { curly } from "@/lib/text";

/** The four services as a price-list of plain lines: big names to scan, one sentence each. */
export default function ServiceList() {
  return (
    <ul className="border-t-2 border-black">
      {services.map((service) => (
        <li key={service.id} className="border-b-2 border-black">
          <Link
            href={`/services/#${service.id}`}
            className="group grid gap-x-12 gap-y-2 py-7 transition-colors duration-150 hover:bg-tape sm:py-9 lg:grid-cols-2 lg:items-center"
          >
            <span className="type-2 text-black transition-[padding] duration-200 ease-pull group-hover:pl-4">
              {service.title}
            </span>
            <span className="type-lede max-w-[52ch] pr-4 group-hover:text-black">{curly(service.short)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
