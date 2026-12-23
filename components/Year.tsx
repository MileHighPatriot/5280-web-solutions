"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
const built = new Date().getFullYear();

/** This year, by the visitor's clock. The pages are built ahead of time, so the copyright line would go stale. */
export default function Year() {
  return useSyncExternalStore(
    never,
    () => new Date().getFullYear(),
    () => built,
  );
}
