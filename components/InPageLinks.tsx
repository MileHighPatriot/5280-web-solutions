"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Keeps the Back button right after a link to a place on the same page. The browser adds those to its
 * history by itself, and Next.js ignores anything there that it didn't add: going back to one would
 * change the address and leave the wrong page up. So each one is marked with the page it belongs to.
 */
export default function InPageLinks() {
  const path = usePathname();

  useEffect(() => {
    const here = location.pathname;
    const page = history.state;
    const mark = () => {
      if (history.state) return;
      if (location.pathname === here) history.replaceState(page, "");
      // This one was added before anything here was running.
      else location.reload();
    };
    addEventListener("popstate", mark);
    return () => removeEventListener("popstate", mark);
  }, [path]);

  return null;
}
