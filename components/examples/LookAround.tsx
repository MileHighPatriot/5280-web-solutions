"use client";

import { useEffect, useRef } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { leanWithMouse } from "@/lib/lean";
import { turnByHand } from "@/lib/turn";

/**
 * Lets someone look around the hall they're standing in. Drag the walls, or press the buttons. A mouse
 * turns it a little by itself. It goes inside .hall-pin, which keeps how far it's turned.
 */
export default function LookAround() {
  const here = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = here.current!.closest<HTMLElement>(".hall-pin")!;
    const view = pin.querySelector<HTMLElement>(".hall-view")!;
    // As much as it takes from where the eye is, so the wall stays under the finger that's on it.
    const pull = -57.3 / Number.parseFloat(getComputedStyle(view).perspective);
    const stop = turnByHand(pin, { handle: view, most: [32, 0], pull });
    const still = leanWithMouse(pin);
    return () => {
      stop();
      still?.();
    };
  }, []);

  return (
    <div ref={here} className="hall-turner">
      <TurnButtons what="Look around the hall of pictures" hint="Look around" labels={["Look left", "Look right"]} />
    </div>
  );
}
