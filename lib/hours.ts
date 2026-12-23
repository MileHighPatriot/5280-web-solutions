"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether the phone gets answered right now, by the clock in Denver. Follows site.hours in
 * data/site.ts ("Mon–Fri, 8am–6pm"); change both together.
 */
const OPEN = 8;
const CLOSE = 18;

export type OpenState = { open: boolean; label: string };

function stateAt(now: Date): OpenState {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const day = parts.find((part) => part.type === "weekday")!.value;
  const hour = Number(parts.find((part) => part.type === "hour")!.value);
  const weekday = !["Sat", "Sun"].includes(day);
  if (weekday && hour >= OPEN && hour < CLOSE) return { open: true, label: "Open now, until 6pm" };
  if (weekday && hour < OPEN) return { open: false, label: "Closed now, opens at 8am" };
  if (day === "Fri" || !weekday) return { open: false, label: "Closed now, opens Monday at 8am" };
  return { open: false, label: "Closed now, opens tomorrow at 8am" };
}

let cached: OpenState | null = null;

function snapshot() {
  const next = stateAt(new Date());
  // Same object while nothing changed, so React doesn't re-render every check.
  if (!cached || cached.label !== next.label) cached = next;
  return cached;
}

function subscribe(listener: () => void) {
  const timer = window.setInterval(listener, 60_000);
  return () => window.clearInterval(timer);
}

/** Null on the server, where "now" would be the build time. */
export function useOpenState() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}
