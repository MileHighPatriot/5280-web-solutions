"use client";

import { useSyncExternalStore } from "react";

const FAST_ENOUGH = 2.5; // seconds, Google's "good" threshold

/** How long this page took to be ready in the visitor's own browser, or null if we can't say. */
function readLoad(): number | null {
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!nav?.domContentLoadedEventEnd) return null;
  // Arrived from another page on the site: that measurement was for the first page, not this one.
  if (new URL(nav.name).pathname !== window.location.pathname) return null;
  return nav.domContentLoadedEventEnd / 1000;
}

function subscribe(onChange: () => void) {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
}

/** One true sentence about speed, measured in the visitor's browser. Left out when it was slow, or can't be measured. */
export default function LoadTime() {
  const seconds = useSyncExternalStore(subscribe, readLoad, () => null);
  if (seconds === null || seconds > FAST_ENOUGH) return null;
  return (
    <>
      {" "}
      On your screen, this page was ready to read in{" "}
      <strong className="whitespace-nowrap">{Math.max(0.1, seconds).toFixed(1)} seconds</strong>.
    </>
  );
}
