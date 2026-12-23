import type { CSSProperties, ReactNode } from "react";

/**
 * The printed blade: an inch tick, a taller one every fourth inch with its number, and a red box
 * on each stud mark. Position is `--in` (one inch) times the number, so the same blade works at
 * any scale; whoever uses it sets --in.
 */
export function Blade({
  max,
  every = 4,
  stud = 16,
  studs,
  label = String,
  className = "",
}: {
  max: number;
  every?: number;
  stud?: number;
  /** The marks to print red, when they aren't evenly spaced. */
  studs?: number[];
  /** What to print at inch n, for tapes that measure something other than inches. */
  label?: (n: number) => string;
  className?: string;
}) {
  const marks = Array.from({ length: Math.floor(max / every) }, (_, i) => (i + 1) * every);
  return (
    <div className={`blade ${className}`}>
      <div className="blade-ticks ticks" />
      {marks.map((n) => (
        <b
          key={n}
          className={(studs ? studs.includes(n) : n % stud === 0) ? "stud" : undefined}
          style={{ "--n": n } as CSSProperties}
        >
          {label(n)}
        </b>
      ))}
    </div>
  );
}

/** The metal tab at zero. */
export function Hook() {
  return <span aria-hidden="true" className="tape-hook" />;
}

/** The tape's body, at the reading end. The label is printed on its face. */
export function Case({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`tape-case ${className}`}>
      <span className="tape-face">{children}</span>
    </span>
  );
}
