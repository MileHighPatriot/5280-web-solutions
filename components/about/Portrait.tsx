"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { leanWithMouse } from "@/lib/lean";

/** The photo beside the greeting. It leans a little with the mouse, along with the glass. */
export default function Portrait({ children }: { children: ReactNode }) {
  const figure = useRef<HTMLElement>(null);
  useEffect(() => leanWithMouse(figure.current!), []);
  return (
    <figure ref={figure} className="about-photo">
      {children}
    </figure>
  );
}
