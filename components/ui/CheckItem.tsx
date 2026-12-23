import type { ReactNode } from "react";
import { CheckIcon } from "@/components/ui/icons";

/** A list item with a tick, for things that are included. Put it in a <ul>. */
export default function CheckItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <li className={`flex gap-3 ${className}`}>
      <span className="tick mt-[0.15em] flex h-[1.35em] w-[1.35em] shrink-0 items-center justify-center">
        <CheckIcon className="h-[1em] w-[1em]" />
      </span>
      <span>{children}</span>
    </li>
  );
}
