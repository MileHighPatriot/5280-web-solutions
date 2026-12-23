import type { ReactNode } from "react";
import { Blade, Hook } from "@/components/tape/Tape";

/** A phone's screen standing on its own width of tape: 390 pixels, or 24 and three-eighths inches. */
export default function PhoneOnTape({
  children,
  caption,
  className = "",
}: {
  children: ReactNode;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`phone-on-tape ${className}`}>
      <div className="phone-on-tape-screen">{children}</div>
      <div className="relative" aria-hidden="true">
        <Hook />
        <Blade max={24.375} />
      </div>
      {caption ? <figcaption className="type-small mt-3 text-quiet">{caption}</figcaption> : null}
    </figure>
  );
}
