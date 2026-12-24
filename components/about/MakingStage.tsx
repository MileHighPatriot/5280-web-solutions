"use client";

import { useLayoutEffect, useRef } from "react";
import { isPlain } from "@/lib/chip";

/** The two letters in the middle of being made. Fetched when they come near the screen. */
export default function MakingStage() {
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = stage.current!.closest<HTMLElement>(".making")!;
    if (isPlain(root)) return;
    let stop: (() => void) | undefined;
    let over = false;
    // Where 3D isn't available there's a picture of each stop instead.
    const gone = () => {
      if (!over) root.dataset.flat = "";
    };
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const { runMaking } = await import("@/lib/glass/making");
        if (!over) stop = runMaking(root, gone);
      },
      { rootMargin: "70% 0px" },
    );
    near.observe(root);
    return () => {
      over = true;
      near.disconnect();
      stop?.();
      delete root.dataset.flat;
    };
  }, []);

  return (
    <div ref={stage} className="making-stage" aria-hidden="true">
      <canvas data-glass-main />
      <div className="making-slot" />
    </div>
  );
}
