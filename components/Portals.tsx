"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { arrived, openPortals } from "@/lib/portal";

/** Lets a card open into its page, and Back close it again (lib/portal.ts). One for the whole site. */
export default function Portals() {
  const path = usePathname();
  // Before the browser takes its picture of the new page, so it's told in time.
  useLayoutEffect(() => arrived(path), [path]);
  useEffect(openPortals, []);
  return null;
}
