import Link from "next/link";
import Planned from "@/components/Planned";
import { lineCovers, linePays, linePrice, linesFor } from "@/data/pricing";
import { serviceGroups } from "@/data/services";
import { curly } from "@/lib/text";

/** Everything besides websites, with its prices: what each number pays for, and what it covers. */
export default function ServicePrices() {
  return (
    <div className="grid gap-16">
      {serviceGroups.map((group) => (
        <div key={group.title}>
          <h3 className="type-lede text-quiet">{group.title}</h3>
          <ul className="mt-5">
            {group.items.map((service) => (
              <li
                key={service.id}
                className="grid gap-x-[clamp(1.5rem,5vw,6rem)] gap-y-5 border-t border-rule py-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
              >
                <div>
                  <h4 className="type-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {service.name}
                    <Planned when={service.status === "planned"} />
                  </h4>
                  {service.scope ? <p className="mt-2.5 max-w-[46ch] text-quiet">{curly(service.scope)}</p> : null}
                  <p className="mt-2">
                    <Link
                      href={`/contact/?plan=${service.id}#request`}
                      className="link inline-block py-2 font-semibold"
                    >
                      {service.status === "planned" ? "Ask about it" : "Get started"}
                      <span className="sr-only">: {service.name}</span>
                    </Link>
                  </p>
                </div>
                <ul className="grid content-start gap-5">
                  {linesFor(service.id).map((line) => (
                    <li
                      key={line.id}
                      className="grid gap-x-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-rows-[auto_1fr] [&+li]:border-t [&+li]:border-rule [&+li]:pt-5"
                    >
                      <p className="type-4">
                        {line.name}
                        <Planned when={line.planned} className="ml-3" />
                      </p>
                      <p className="max-w-[52ch] text-quiet max-sm:order-1 sm:col-start-1">{curly(lineCovers(line))}</p>
                      <p className="sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:text-right">
                        <span className="type-num text-[1.75rem] tracking-[-0.04em] whitespace-nowrap">
                          {linePrice(line)}
                        </span>{" "}
                        {linePays(line) ? (
                          <span className={`ml-1 sm:ml-0 sm:block ${line.min && line.monthly ? "" : "text-quiet"}`}>
                            {linePays(line)}
                            {line.each ? `, per ${line.each}` : ""}
                          </span>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
