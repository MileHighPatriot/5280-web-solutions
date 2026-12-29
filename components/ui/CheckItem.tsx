import type { ReactNode } from "react";
import { CheckIcon } from "@/components/ui/icons";

/** A list item with a tick, for things that are included. Put it in a <ul>. */
export default function CheckItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <li className={`flex gap-3 ${className}`}>
      <CheckIcon className="tick mt-[0.2em] h-[1.2em] w-[1.2em] text-accent" />
      <span>{children}</span>
    </li>
  );
}
