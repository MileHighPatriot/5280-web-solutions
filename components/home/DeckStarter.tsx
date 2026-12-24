"use client";

import { useEffect } from "react";
import { runDeck } from "@/lib/deck";

/** Sets the stack of samples going (components/home/Made.tsx). */
export default function DeckStarter() {
  useEffect(() => runDeck(document.querySelector<HTMLElement>(".made")!), []);
  return null;
}
