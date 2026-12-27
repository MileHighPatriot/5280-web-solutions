import type { ReactNode } from "react";

/** Phone numbers, ranges like 15-20 minutes or $425–$450, and the word made-up stay on one line. */
export default function Keep({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return children;
  return children.split(/(\$?\d[\d,]*[-–]\$?\d[\d,-]*(?: minute)?|made-up)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
