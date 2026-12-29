"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { addMover, isCalm, wake } from "@/lib/motion";

/** The whole blade, in feet. The slider starts at 40, so there's always some of it out. */
const LONGEST = 400;
const SHORTEST = 40;
const NUMBERS = Array.from({ length: LONGEST / 50 }, (_, i) => (i + 1) * 50);

/** How hard the blade is pulled to where the hand is, and how soon that dies away. */
const PULL = 340;
const DAMP = 30;

/**
 * A length to choose, drawn as a tape measure. It's an ordinary slider lying on top of the drawing, so a
 * mouse, a finger, the arrow keys and a screen reader all work as they do anywhere. The blade runs out of
 * its case to wherever the slider is. Styles: app/styles/tools.css.
 */
export default function Tape({ feet, onChange }: { feet: number; onChange: (feet: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const goal = useRef(feet / LONGEST);
  /** Where it's drawn before there are scripts. After that it's moved from here. */
  const [first] = useState(feet / LONGEST);

  useEffect(() => {
    goal.current = feet / LONGEST;
    wake();
  }, [feet]);

  useEffect(() => {
    const el = root.current!;
    const calm = isCalm();
    let at = goal.current;
    let speed = 0;
    return addMover((dt) => {
      const to = goal.current;
      for (let left = dt; left > 0; left -= 0.012) {
        const t = Math.min(left, 0.012);
        speed += ((to - at) * PULL - speed * DAMP) * t;
        at += speed * t;
      }
      const more = !calm && Math.abs(to - at) + Math.abs(speed) * 0.05 > 0.0004;
      if (!more) [at, speed] = [to, 0];
      el.style.setProperty("--out", at.toFixed(4));
      return more;
    });
  }, []);

  return (
    <div ref={root} className="tape" style={{ "--out": first } as CSSProperties}>
      <div className="tape-run" aria-hidden="true">
        <div className="tape-blade">
          {NUMBERS.map((n) => (
            <span key={n} style={{ right: `${(n / LONGEST) * 100}%` }}>
              {n}
            </span>
          ))}
        </div>
      </div>
      <i className="tape-hook" aria-hidden="true" />
      <div className="tape-case" aria-hidden="true">
        <i />
      </div>
      <input
        id="feet"
        type="range"
        min={SHORTEST}
        max={LONGEST}
        step={10}
        value={feet}
        aria-valuetext={`${feet} feet`}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}
