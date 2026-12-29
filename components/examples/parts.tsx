import Image from "next/image";
import type { ReactNode } from "react";
import { curly } from "@/lib/text";

/** A sheet with an address along the top: a page on the made-up company's own website. */
export function Window({
  address,
  long = false,
  children,
}: {
  address: string;
  /** It's several screens tall (app/styles/moments.css). */
  long?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="slab overflow-hidden" data-long={long || undefined}>
      <div className="window-bar" aria-hidden="true">
        <span>{address}</span>
      </div>
      {children}
    </div>
  );
}

/** A picture from public/examples, 3 by 2. */
export function Photo({
  name,
  alt,
  sizes = "(min-width: 64rem) 46rem, 92vw",
  className = "",
  first = false,
}: {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  /** It's near the top of the page. */
  first?: boolean;
}) {
  return (
    <Image
      src={`/examples/${name}.webp`}
      alt={alt}
      width={1500}
      height={1000}
      sizes={sizes}
      loading={first ? "eager" : "lazy"}
      className={`w-full object-cover ${className}`}
    />
  );
}

/** Lines with a name on the left and what goes with it on the right. */
export function Facts({ rows, className = "" }: { rows: [name: string, value: ReactNode][]; className?: string }) {
  return (
    <dl className={className}>
      {rows.map(([name, value]) => (
        <div
          key={name}
          className="grid gap-x-10 gap-y-1 border-t border-rule py-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]"
        >
          <dt className="font-semibold">{curly(name)}</dt>
          <dd className="text-quiet">{typeof value === "string" ? curly(value) : value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A heading on the left, and what it's about on the right. */
export function Side({
  id,
  title,
  lede,
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="wrap grid gap-x-16 gap-y-8 pb-[clamp(5rem,13vh,9.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"
    >
      <div>
        <h2 id={id} className="type-2 max-w-[16ch]">
          {curly(title)}
        </h2>
        {lede ? <p className="type-lede mt-5 max-w-[46ch] text-quiet">{curly(lede)}</p> : null}
      </div>
      <div>{children}</div>
    </section>
  );
}
