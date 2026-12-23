import type { ReactNode } from "react";

/**
 * The top of every page but the homepage: a big plain title, and beside it one line on what's
 * here and what to do next.
 */
export default function PageHead({
  title,
  lede,
  children,
  size = "type-hero",
  className = "",
}: {
  title: ReactNode;
  lede?: ReactNode;
  /** Buttons or facts under the lede. */
  children?: ReactNode;
  /** type-1 for long titles, type-2 where the page is a tool and should start right away. */
  size?: "type-hero" | "type-1" | "type-2";
  className?: string;
}) {
  return (
    <header
      className={`wrap grid gap-x-16 gap-y-7 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-end lg:pt-16 lg:pb-20 ${className}`}
    >
      <h1 className={`${size} ${size === "type-2" ? "max-w-[19ch]" : "max-w-[14ch]"}`}>{title}</h1>
      {lede || children ? (
        <div className="max-w-[62ch] lg:pb-2">
          {lede ? <div className="type-lede">{lede}</div> : null}
          {children ? <div className={lede ? "mt-7" : ""}>{children}</div> : null}
        </div>
      ) : null}
    </header>
  );
}
