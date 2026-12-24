"use client";

import { useEffect } from "react";

/**
 * Fetches the opening's script once the page is up and sets it going. The page is complete without
 * it, so nothing waits for this.
 */
export default function OpeningStarter() {
  useEffect(() => {
    let left = false;
    let stop: (() => void) | undefined;
    import("@/lib/glass/opening").then(({ runOpening }) => {
      const section = document.querySelector<HTMLElement>(".opening");
      if (!left && section) stop = runOpening(section);
    });
    return () => {
      left = true;
      stop?.();
    };
  }, []);
  return null;
}
