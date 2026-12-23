"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const FAST_ENOUGH = 2.5; // seconds, Google's "good" threshold

/** How long this page took to load in the visitor's own browser, or null if we can't say. */
function readLoad(): number | null {
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!nav?.domContentLoadedEventEnd) return null;
  // Arrived from another page on the site: that measurement was for the first page, not this one.
  if (new URL(nav.name).pathname !== window.location.pathname) return null;
  return Math.max(0.01, Math.round(nav.domContentLoadedEventEnd / 10) / 100);
}

function subscribe(onChange: () => void) {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
}

/**
 * The facts, in one breath. The first one is real: it's measured in the visitor's browser. If
 * their connection was slow it's left out for a plain statement instead.
 */
export default function Facts() {
  const load = useSyncExternalStore(subscribe, readLoad, () => null);
  return (
    <section aria-label="At a glance" className="wrap pt-12 pb-16 sm:pt-20 sm:pb-24">
      <p className="type-num max-w-[44ch] text-[clamp(2rem,4.1vw,3.9rem)] leading-[1.2] text-balance text-black">
        {load !== null && load <= FAST_ENOUGH ? (
          <>
            This page loaded in <Mark>{load.toFixed(2)} seconds</Mark>, measured just now in your browser.
          </>
        ) : (
          <>
            Every site is <Mark>100% custom built</Mark>. No templates. Designed for your business.
          </>
        )}{" "}
        You get <Mark>1 developer</Mark>, start to finish, and no call centers. We cover{" "}
        <Mark>{site.cities.length} cities</Mark>, Fort Collins to Colorado Springs, and reply within{" "}
        <Mark>1 business day</Mark>, usually sooner.
      </p>
      <p className="mt-6 text-quiet">Calls &amp; texts {site.hours}.</p>
    </section>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return <strong className="mark">{children}</strong>;
}
