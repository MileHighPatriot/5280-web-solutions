"use client";

import { useEffect, useRef } from "react";
import type { Page } from "@/lib/rollout/run";

/** The project's pages rolling out behind the words at the top of its case study. */
export default function RoomStage(site: { label: string; room: string; computer: Page; phone: Page }) {
  const behind = useRef<HTMLDivElement>(null);
  const { label, room, computer, phone } = site;

  useEffect(() => {
    const root = behind.current!.closest<HTMLElement>(".room")!;
    let left = false;
    let running: { remove(): void } | null = null;
    // Without a graphics chip, the two windows further down show the site instead.
    const gone = () => {
      running?.remove();
      running = null;
      root.dataset.flat = "";
    };
    import("@/lib/rollout/run").then(async ({ runRollout }) => {
      if (left) return;
      const made = await runRollout(root, { room, computer, phone }, gone);
      if (left) made?.remove();
      else running = made;
    });
    return () => {
      left = true;
      running?.remove();
      delete root.dataset.flat;
    };
    // The page is made anew for each project, so none of these change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={behind} className="room-behind">
      <div className="room-stage">
        <canvas role="img" aria-label={label} />
      </div>
    </div>
  );
}
