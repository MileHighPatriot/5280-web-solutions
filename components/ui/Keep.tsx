import type { ReactNode } from "react";

/** Phone numbers, and ranges like 15-20 minutes or $75–$150, stay on one line. */
export default function Keep({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return children;
  return children.split(/(\$?\d[\d,]*[-–]\$?\d[\d,-]*(?: minute)?)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
