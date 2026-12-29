"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { money } from "@/data/pricing";
import { asset } from "@/lib/asset";
import { curly } from "@/lib/text";

type Design = { size: string; roof: string; wood: string; pad: string; lights: string; table: string; time: string };
type Stage = { set(next: Partial<Design>): void; view(name: string): void; stop(): void };

declare global {
  interface Window {
    mountPavilion?: (stage: HTMLElement, design: Design) => Stage | null;
  }
}

const groups: { key: keyof Design; title: string; options: [value: string, name: string, color?: string][] }[] = [
  { key: "size", title: "Roof size, in feet", options: [["12x12", "12 × 12"], ["14x12", "14 × 12"], ["20x16", "20 × 16"]] },
  {
    key: "roof",
    title: "Roof",
    options: [["bronze", "Bronze metal", "#3b302b"], ["charcoal", "Charcoal metal", "#3c4147"], ["green", "Green metal", "#2f4a3c"], ["shingle", "Shingle", "#6b6560"]],
  },
  { key: "wood", title: "Timber", options: [["natural", "Natural", "#c98a4b"], ["walnut", "Walnut", "#7c4a29"], ["grey", "Weathered", "#9a9288"]] },
  { key: "pad", title: "Under it", options: [["pavers", "Pavers"], ["slab", "Concrete"]] },
];

const start: Design = { size: "20x16", roof: "bronze", wood: "natural", pad: "pavers", lights: "1", table: "1", time: "day" };

const hundred = (n: number) => Math.round(n / 100) * 100;

/** Made-up prices for a made-up builder, and a range of 11% either side. */
function ballpark({ size, roof, pad, lights }: Design) {
  const [w, d] = size.split("x").map(Number);
  const area = w * d;
  const middle =
    2900 + 82 * area + (roof === "shingle" ? 0 : 12 * area) + (pad === "slab" ? 11.65 : 24) * area + (lights ? 850 : 0);
  return `${money(hundred(middle * 0.89))} to ${money(hundred(middle * 1.11))}`;
}

const load = (src: string) =>
  new Promise<void>((done, fail) => {
    const old = document.querySelector<HTMLScriptElement>(`script[data-pavilion="${src}"]`);
    if (old?.dataset.ready) return done();
    const script = old ?? document.createElement("script");
    script.addEventListener("load", () => {
      script.dataset.ready = "yes";
      done();
    });
    script.addEventListener("error", () => {
      script.remove();
      fail(new Error(src));
    });
    if (old) return;
    script.src = asset(`/examples/pavilion/${src}`);
    script.dataset.pavilion = src;
    document.head.append(script);
  });

/**
 * The model with the first choices on it, from the same spot as the 3D view, so nothing moves when that takes over.
 * The 3D view fits the pavilion to the height of its box, so the wide one is for boxes wider than they're tall.
 */
function Still() {
  const { srcSet: wide } = getImageProps({
    src: "/examples/pavilion-day-wide.webp",
    alt: "",
    width: 2400,
    height: 632,
    // As wide as it is when it's as tall as .ex-canvas. The box cuts off the sides.
    sizes: "calc(min(52svh, 30rem) * 3.8)",
  }).props;
  const { srcSet: tall } = getImageProps({ src: "/examples/pavilion-day-tall.webp", alt: "", width: 1000, height: 1220, sizes: "92vw" }).props;
  const { props } = getImageProps({
    src: "/examples/pavilion-day.webp",
    alt: "The 3D model: a timber pavilion with a dark metal roof, on a paver patio",
    width: 1600,
    height: 1000,
    sizes: "(min-width: 64rem) 72vw, 94vw",
    loading: "eager",
  });
  return (
    <picture>
      <source media="(width < 40rem)" srcSet={tall} sizes="92vw" />
      <source media="(width < 64rem)" srcSet={wide} sizes="calc(min(52svh, 30rem) * 3.8)" />
      <img {...props} alt={props.alt} />
    </picture>
  );
}

/**
 * A pavilion you can change and turn. The 3D library is big, so it only loads on this page, and a
 * picture of the model stays if it can't be drawn. The scene is public/examples/pavilion/stage.js.
 */
export default function PavilionDesigner() {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const latest = useRef(start);
  const [design, setDesign] = useState(start);
  const [state, setState] = useState<"loading" | "live" | "still">("loading");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let gone = false;
    (async () => {
      try {
        await Promise.all([load("three.js"), load("textures.js")]);
        await load("stage.js");
      } catch {
        if (!gone) setState("still");
        return;
      }
      if (gone || !box.current) return;
      // It keeps its own copy of the choices.
      stage.current = window.mountPavilion?.(box.current, { ...latest.current }) ?? null;
      setState(stage.current ? "live" : "still");
    })();
    return () => {
      gone = true;
      stage.current?.stop();
      stage.current = null;
    };
  }, []);

  const change = (next: Partial<Design>) => {
    latest.current = { ...latest.current, ...next };
    setDesign(latest.current);
    setSaved(false);
    stage.current?.set(next);
  };

  return (
    <div className="night">
      <div className="wrap ex-designer">
        <div className="ex-stage">
          <div ref={box} className="ex-canvas" data-live={state === "live" || undefined}>
            <Still />
          </div>
          {state === "live" ? (
            <div className="ex-views">
              {[
                ["corner", "Corner"],
                ["front", "Front"],
                ["under", "Underneath"],
              ].map(([view, name]) => (
                <button key={view} type="button" onClick={() => stage.current?.view(view)}>
                  {name}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={design.time === "eve"}
                onClick={() => change({ time: design.time === "eve" ? "day" : "eve" })}
              >
                Evening
              </button>
            </div>
          ) : (
            <p className="ex-wait" role="status">
              {state === "loading"
                ? "Setting up the 3D view."
                : curly("The 3D view can't run in this browser, so here's a picture. The choices still change the price.")}
            </p>
          )}
        </div>
        <form className="grid content-start gap-6" onSubmit={(event) => event.preventDefault()}>
          {groups.map(({ key, title, options }) => (
            <fieldset key={key}>
              <legend className="type-4">{title}</legend>
              <div className="choices mt-2.5">
                {options.map(([value, name, color]) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name={key}
                      checked={design[key] === value}
                      onChange={() => change({ [key]: value })}
                      className="pick-input"
                    />
                    <span>
                      {color ? <i className="ex-swatch" style={{ background: color }} /> : null}
                      {name}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <fieldset>
            <legend className="type-4">Extras</legend>
            <div className="choices mt-2.5">
              {(
                [
                  ["lights", "String lights"],
                  ["table", "Table and chairs"],
                ] as const
              ).map(([key, name]) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={Boolean(design[key])}
                    onChange={() => change({ [key]: design[key] ? "" : "1" })}
                    className="pick-input"
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="border-t border-rule pt-6">
            <p className="text-quiet">Made-up ballpark</p>
            <p className="type-2 mt-1 tabular-nums" aria-live="polite">
              {ballpark(design)}
            </p>
            {saved ? null : (
              <button type="button" onClick={() => setSaved(true)} className={buttonClass("primary", "lg", "mt-5")}>
                Send this design
              </button>
            )}
            <p role="status" className={saved ? "type-body mt-5" : ""}>
              {saved ? "On a live site, this design would go to the builder. Nothing was sent from this example." : ""}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
