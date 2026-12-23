"use client";

import { useCallback, useSyncExternalStore } from "react";

/** A CSS media query as a boolean. `server` is the answer while the page is still static HTML. */
export function useMedia(query: string, server = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => server,
  );
}
