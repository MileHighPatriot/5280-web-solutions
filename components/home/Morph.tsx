"use client";

import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";

/** The widths of the site, in its own pixels. */
const NARROW = 390;
const WIDE = 1280;
const stops = [
  { width: NARROW, label: "Phone" },
  { width: 820, label: "Tablet" },
  { width: WIDE, label: "Desktop" },
];
/** Where the example's own layout changes (app/styles/live.css). */
const layoutAt = (width: number) => (width < 768 ? "Phone layout" : width < 1024 ? "Tablet layout" : "Desktop layout");

/**
 * One live site in a window you can drag narrower and wider. Nothing in here is a picture: the site lays itself
 * out again at every width, the way it does on a real screen. `children` is the site (LiveSite.tsx). Styles:
 * app/styles/morph.css, which works out the window from --t: 0 is a phone, 1 is a desktop.
 */
export default function Morph({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(WIDE);
  const [held, setHeld] = useState(false);
  const goal = useRef(1);
  const grab = useRef<{ id: number; off: number } | null>(null);
  const touched = useRef(false);

  const aim = (t: number) => {
    goal.current = clamp(t);
    setWidth(Math.round(mix(NARROW, WIDE, goal.current) / 10) * 10);
    wake();
  };
  const pick = (next: number) => {
    touched.current = true;
    aim((next - NARROW) / (WIDE - NARROW));
  };

  useEffect(() => {
    const el = stage.current!;
    const calm = isCalm();
    let t = goal.current;
    const stop = addMover((dt) => {
      if (t === goal.current) return false;
      t = calm || Math.abs(goal.current - t) < 0.001 ? goal.current : mix(t, goal.current, ease(dt, grab.current ? 26 : 9));
      el.style.setProperty("--t", t.toFixed(4));
      return t !== goal.current;
    });
    if (calm) return stop;
    // The first time it's in view it gives a little, to show it can move.
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const nudge = (to: number) => () => !touched.current && aim(to);
        timers.push(setTimeout(nudge(0.66), 350), setTimeout(nudge(1), 1150));
      },
      { threshold: 0.75 },
    );
    seen.observe(el);
    return () => {
      stop();
      seen.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const down = (event: PointerEvent<HTMLElement>) => {
    if (grab.current || event.button) return;
    const { right } = frame.current!.getBoundingClientRect();
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { id: event.pointerId, off: right - event.clientX };
    touched.current = true;
    setHeld(true);
  };
  const move = (event: PointerEvent<HTMLElement>) => {
    if (grab.current?.id !== event.pointerId) return;
    // The window stays in the middle, so its edge is half its width from there.
    const box = stage.current!.getBoundingClientRect();
    const style = getComputedStyle(stage.current!);
    const [slim, broad] = ["--slim", "--broad"].map((name) => parseFloat(style.getPropertyValue(name)) * box.width);
    const wide = (event.clientX + grab.current.off - (box.left + box.width / 2)) * 2;
    aim((wide - slim) / (broad - slim));
  };
  const up = (event: PointerEvent<HTMLElement>) => {
    if (grab.current?.id !== event.pointerId) return;
    grab.current = null;
    setHeld(false);
    // Let go close to a real screen's size, and it settles on it.
    const now = mix(NARROW, WIDE, goal.current);
    const near = stops.find((stop) => Math.abs(stop.width - now) < 36);
    if (near) pick(near.width);
  };

  const says = `${width} pixels wide. ${layoutAt(width)}`;
  return (
    <section aria-labelledby="morph-title" className="morph">
      <div className="morph-tell">
        <h2 id="morph-title" className="type-mega grows">
          Drag it from desk to pocket.
        </h2>
        <p className="type-lede max-w-[34em] text-quiet">
          This is one live website, not three pictures. Pull its edge in and watch the page lay itself out again.
        </p>
      </div>
      <div ref={stage} className="morph-stage" data-held={held || undefined}>
        <div ref={frame} className="morph-frame">
          <div className="morph-site" role="img" aria-label="Breadboard Kitchen & Bath, an example website we made up">
            <div className="lv-screen">{children}</div>
          </div>
          <input
            type="range"
            className="morph-range"
            aria-label="Width of the example site"
            aria-valuetext={says}
            min={NARROW}
            max={WIDE}
            step={10}
            value={width}
            onChange={(event) => pick(Number(event.target.value))}
          />
          <span
            className="morph-grip"
            aria-hidden="true"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            <i />
          </span>
        </div>
      </div>
      <div className="morph-foot">
        <p className="morph-says" aria-hidden="true">
          <strong>{width}px</strong> {layoutAt(width)}
        </p>
        <div className="morph-sizes" role="group" aria-label="Go to a size">
          {stops.map((stop) => (
            <button
              key={stop.label}
              type="button"
              aria-pressed={Math.abs(width - stop.width) < 6}
              onClick={() => pick(stop.width)}
            >
              {stop.label}
            </button>
          ))}
        </div>
        <p className="type-small text-quiet">Breadboard Kitchen &amp; Bath is a company we made up, not a client.</p>
      </div>
    </section>
  );
}
