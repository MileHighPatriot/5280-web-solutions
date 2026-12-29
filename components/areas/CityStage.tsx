"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import ChipCheck from "@/components/stage/ChipCheck";
import TurnButtons from "@/components/stage/TurnButtons";
import { isPlain, points } from "@/lib/chip";
import type { runCity } from "@/lib/flight/over";
import { setVisitor, useVisitor } from "@/lib/visitor";

type City = NonNullable<Awaited<ReturnType<typeof runCity>>>;

/** Milliseconds after the last letter typed before the lights move. */
const PAUSE = 420;

const tidy = (name: string) => name.replace(/\s+/g, " ").trim();

/** A city at night behind the top of its page. Its lights spell its name, or the visitor's. */
export default function CityStage({ city, towns }: { city: string; towns: string[] }) {
  const visitor = useVisitor();
  const stage = useRef<HTMLDivElement>(null);
  const over = useRef<City | null>(null);
  const text = tidy(visitor.name) || city;
  const said = useRef(text);

  useLayoutEffect(() => {
    const root = stage.current!.closest<HTMLElement>(".city")!;
    if (isPlain(root)) return;
    let left = false;
    // Without a graphics chip there's an ordinary picture instead.
    const gone = () => {
      over.current?.remove();
      over.current = null;
      root.dataset.flat = "";
    };
    import("@/lib/flight/over").then(async ({ runCity }) => {
      if (left) return;
      const made = await runCity(root, city, said.current, gone);
      if (left || root.dataset.flat === "") return made?.remove();
      over.current = made;
      made?.spell(said.current);
    });
    return () => {
      left = true;
      over.current?.remove();
      over.current = null;
      delete root.dataset.flat;
    };
  }, [city]);

  useEffect(() => {
    said.current = text;
    const timer = setTimeout(() => over.current?.spell(text), PAUSE);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <>
      <div ref={stage} className="city-stage" aria-hidden="true">
        <canvas />
        <ChipCheck root=".city" settings={points} />
        <div className="fly-tags">
          {towns
            .filter((town) => town !== city)
            .map((town) => (
              <span key={town} data-town={town}>
                {town}
              </span>
            ))}
        </div>
      </div>
      <form className="city-field field" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="city-name" className="field-label">
          Put your business name over {city}
        </label>
        <input
          id="city-name"
          className="input"
          placeholder="Front Range Remodeling"
          value={visitor.name}
          onChange={(event) => setVisitor({ name: event.target.value })}
          maxLength={40}
          autoComplete="organization"
          enterKeyHint="done"
          spellCheck={false}
        />
      </form>
      <TurnButtons what={`Look around over ${city}`} hint="Drag to look around" className="city-turner" />
    </>
  );
}
