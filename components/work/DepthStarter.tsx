"use client";

import { useLayoutEffect, useRef } from "react";
import { runDepth } from "@/lib/depth";

/** Sets the gallery going. In place before the page is first seen, so coming Back finds it as it was. */
export default function DepthStarter() {
  const here = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => runDepth(here.current!.closest<HTMLElement>(".depth")!), []);
  return <span ref={here} hidden />;
}
