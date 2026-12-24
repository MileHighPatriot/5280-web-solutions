"use client";

import { useEffect } from "react";
import { runSpread } from "@/lib/spread";

/** Sets the table of samples moving (components/services/Spread.tsx). */
export default function SpreadStarter() {
  useEffect(() => runSpread(document.querySelector<HTMLElement>(".spread")!), []);
  return null;
}
