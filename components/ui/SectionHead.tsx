import type { ReactNode } from "react";

/** A section's heading, with an optional line under it. */
export default function SectionHead({
  id,
  title,
  lede,
  size = "type-1",
  className = "",
  children,
}: {
  id: string;
  title: ReactNode;
  lede?: ReactNode;
  size?: "type-mega" | "type-1" | "type-2";
  className?: string;
  /** Buttons or links under the lede. */
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 id={id} className={`${size} grows ${size === "type-mega" ? "" : "max-w-[19ch]"}`}>
        {title}
      </h2>
      {lede || children ? (
        <div className="mt-5 sm:mt-6">
          {lede ? <p className="type-lede max-w-[56ch] text-quiet">{lede}</p> : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}
