"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import Sides from "@/components/stage/Sides";
import TurnButtons from "@/components/stage/TurnButtons";
import { addMover, ease, followPointer, hasMouse, isCalm, mix, pointer } from "@/lib/motion";
import { createTurn } from "@/lib/turn";

/**
 * A printed card in your hand. Drag it round, flick it, or press it, and it turns over. The light slides
 * across it as it goes. Styles: app/styles/samples.css.
 */
export default function FlipCard({ front, back, what }: { front: ReactNode; back: ReactNode; what: string }) {
  const [over, setOver] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = root.current!.querySelector<HTMLElement>(".flip-stage")!;
    const card = stage.querySelector<HTMLElement>(".flip-card")!;
    const calm = isCalm();
    const leans = !calm && hasMouse();
    const lean = { x: 0, y: 0 };
    const hold = createTurn(stage, {
      root: root.current!,
      every: 180,
      most: [180, 24],
      pull: 0.56,
      rests: (n) => setOver(n % 2 !== 0),
    });
    if (leans) followPointer();
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      if (leans) {
        lean.x = mix(lean.x, pointer.x, ease(dt, 4.5));
        lean.y = mix(lean.y, pointer.y, ease(dt, 4.5));
      }
      const half = (hold.x * Math.PI) / 180;
      const rest = calm ? 0 : 1;
      const up = Math.abs(Math.sin(half));
      const around = hold.x - rest * 14 + lean.x * 9;
      card.style.transform = `translate3d(0, ${(up * -10).toFixed(1)}px, ${(up * 60).toFixed(1)}px) rotateX(${(rest * 9 - lean.y * 7 - hold.y).toFixed(2)}deg) rotateY(${around.toFixed(2)}deg) rotateZ(${(rest * Math.cos(half) * -3).toFixed(2)}deg)`;
      card.style.setProperty("--light", (Math.sin(((around + 14) * Math.PI) / 180) * 1.6 + lean.y * 0.12).toFixed(3));
      return more || (leans && Math.abs(lean.x - pointer.x) + Math.abs(lean.y - pointer.y) > 0.003);
    });
    return () => {
      stop();
      hold.remove();
    };
  }, []);

  return (
    <div ref={root} className="flip">
      <div
        className="flip-stage"
        onClick={(event) => event.currentTarget.dispatchEvent(new CustomEvent("turn", { bubbles: true, detail: 1 }))}
      >
        <div className="flip-card solid">
          <Sides />
          <div>{front}</div>
          <div>{back}</div>
        </div>
      </div>
      <TurnButtons what={what} labels={["Turn it over the other way", "Turn it over"]} />
      <p role="status" className="sr-only">
        {over ? "Showing the back" : ""}
      </p>
    </div>
  );
}
