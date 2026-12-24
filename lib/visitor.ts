"use client";

import { useSyncExternalStore } from "react";

/**
 * What a visitor has told us about their business, shared by every tool on the site: type a name
 * in the homepage preview, and the other previews, the website planner and the forms already know it.
 * Kept in this browser tab only (sessionStorage) and never sent anywhere until they send a form.
 */
export type Visitor = {
  /** Business name as typed. Empty until they type one. */
  name: string;
  /** Slug of a business type in data/blueprint.ts. */
  type: string;
  town: string;
};

const KEY = "5280-visitor";
const initial: Visitor = { name: "", type: "contractors", town: "Denver" };

let current = initial;
let loaded = false;
const listeners = new Set<() => void>();

function read(): Visitor {
  if (loaded) return current;
  loaded = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (saved && typeof saved === "object") {
      const pick = (key: keyof Visitor) => (typeof saved[key] === "string" ? saved[key] : initial[key]);
      current = { name: pick("name").slice(0, 40), type: pick("type"), town: pick("town") };
    }
  } catch {
    // Storage blocked: keep the defaults for this page.
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setVisitor(patch: Partial<Visitor>) {
  current = { ...read(), ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Storage blocked: it still works until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** The visitor's answers so far. The server and the first client render always see the defaults. */
export function useVisitor() {
  return useSyncExternalStore(subscribe, read, () => initial);
}
