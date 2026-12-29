"use client";

import { useLayoutEffect, useRef } from "react";
import ChipCheck from "@/components/stage/ChipCheck";
import TurnButtons from "@/components/stage/TurnButtons";
import { isPlain, points } from "@/lib/chip";
import type { runFlight } from "@/lib/flight/run";

type Running = Awaited<ReturnType<typeof runFlight>>;

/** The night flight behind the words on the areas page, with a tag over every town. */
export default function FlightStage({
  cities,
  towns,
}: {
  /** The ones with a page of their own, in the order you fly over them. */
  cities: { slug: string; name: string; mile: number }[];
  towns: string[];
}) {
  const room = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = room.current!.closest<HTMLElement>(".flight")!;
    if (isPlain(root)) return;
    let left = false;
    let running: Running = null;
    // Without a graphics chip there's an ordinary picture instead.
    const gone = () => {
      running?.remove();
      running = null;
      root.dataset.flat = "";
    };
    import("@/lib/flight/run").then(async ({ runFlight }) => {
      if (left) return;
      const made = await runFlight(root, cities, gone);
      if (left || root.dataset.flat === "") made?.remove();
      else running = made;
    });
    return () => {
      left = true;
      running?.remove();
      delete root.dataset.flat;
    };
  }, [cities]);

  return (
    <div ref={room} className="fly-room">
      <div className="fly-stage">
        <canvas aria-hidden="true" />
        <ChipCheck root=".flight" settings={points} />
        <div className="fly-tags" aria-hidden="true">
          {towns.map((town) => {
            const city = cities.find(({ name }) => name === town);
            // The words by each city have the real links. These are a second way to the same place.
            return city ? (
              <a key={town} href={`#${city.slug}`} tabIndex={-1} data-town={town}>
                {town}
              </a>
            ) : (
              <span key={town} data-town={town}>
                {town}
              </span>
            );
          })}
        </div>
        <p className="fly-where num" aria-hidden="true">
          <span className="fly-mile" />
          <span className="fly-up" />
        </p>
        <TurnButtons what="Look around from the air" hint="Drag to look around" className="fly-turner" />
      </div>
    </div>
  );
}
