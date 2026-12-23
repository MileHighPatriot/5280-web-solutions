import type { ReactNode } from "react";

/**
 * A section's heading, with an optional line under it. `side` sets that line against the right
 * half of the grid, for sections whose content is in two halves.
 */
export default function SectionHead({
  id,
  title,
  lede,
  side = false,
  size = "type-1",
  dark = false,
  className = "",
  children,
}: {
  id: string;
  title: ReactNode;
  lede?: ReactNode;
  side?: boolean;
  size?: "type-1" | "type-2";
  dark?: boolean;
  className?: string;
  /** Buttons or links under the lede. */
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 id={id} className={size}>
        {title}
      </h2>
      {lede || children ? (
        <div className={`mt-6 sm:mt-8 ${side ? "lg:ml-[50%] lg:pl-6" : ""}`}>
          {lede ? <p className={`type-lede max-w-[54ch] ${dark ? "text-chalkdust" : ""}`}>{lede}</p> : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}
