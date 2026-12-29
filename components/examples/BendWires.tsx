"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";

/** How wide the drawing is, in its own units. The corner is the one in the logo (ThreeWire in finished.tsx). */
const WIDE = 128;
const CORNER = { x: 22, y: 42 };
/** Where the wires come in from, how much of each is past the corner once it's round it, and how much of that is bare. */
const FROM = -8;
const PAST = 43;
const BARE = 8;
/** How far out from the corner each one goes. The strap is on the middle one. */
const WIRES = [32, 18, 4];
const STRAP = { r: 18, past: 12 };
const ROUND = Math.PI / 2;
/** Past this it goes the rest of the way by itself. */
const NEAR = 1.18;

/** A place on a wire that's this much past the corner once it's bent. Bending doesn't make it any longer. */
function along(r: number, past: number, turn: number) {
  const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
  const tail = past + r * (ROUND - turn);
  return { x: CORNER.x + r * sin + tail * cos, y: CORNER.y - r * cos + tail * sin };
}

function wire(r: number, turn: number, from = FROM) {
  const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
  const bend = turn > 0.004 ? `A${r} ${r} 0 0 1 ${CORNER.x + r * sin} ${CORNER.y - r * cos}` : "";
  const end = along(r, PAST - BARE, turn);
  return `M${from} ${CORNER.y - r}H${CORNER.x}${bend}L${end.x} ${end.y}`;
}

/** The bare copper at the end of one. */
function tip(r: number, turn: number) {
  const [a, b] = [along(r, PAST, turn), along(r, PAST - BARE - 1, turn)];
  return `M${b.x} ${b.y}L${a.x} ${a.y}`;
}

/** How far it's bent when the strap is nearest to here. */
function nearest(x: number, y: number) {
  let best = 0;
  let step = 0.08;
  for (let i = 0; i < 3; i++, step /= 8) {
    const [from, to] = i ? [best - step * 8, best + step * 8] : [0, ROUND + 0.1];
    let least = Infinity;
    for (let turn = from; turn <= to; turn += step) {
      const at = along(STRAP.r, STRAP.past, turn);
      const far = Math.hypot(at.x - x, at.y - y);
      if (far < least) [least, best] = [far, turn];
    }
  }
  return clamp(best, 0, ROUND + 0.09);
}

/**
 * The electrician's logo, bent by hand. Three straight wires with a strap round them: pull it down and
 * they go round the corner, and what's left is the logo. They stay where you leave them, as wire does.
 * The slider does the same thing. Styles: app/styles/samples.css.
 */
export default function BendWires() {
  const [degrees, setDegrees] = useState(90);
  const [done, setDone] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const bendTo = useRef<(turn: number, atOnce?: boolean) => void>(() => {});
  const hand = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const stage = root.current!.querySelector<HTMLElement>(".bend-stage")!;
    const lines = [...stage.querySelectorAll<SVGPathElement>("path[data-r]")];
    const strap = stage.querySelector<SVGGElement>(".bend-strap")!;
    const grip = stage.querySelector<HTMLElement>(".bend-grip")!;
    const calm = isCalm();
    const now = { turn: 0, speed: 0, to: 0 };
    let shown = -1;
    let touched = false;

    bendTo.current = (turn, atOnce) => {
      touched = true;
      now.to = turn;
      if (atOnce) [now.turn, now.speed] = [turn, 0];
      wake();
    };
    const stop = addMover((dt) => {
      const held = !!hand.current;
      if (calm) now.turn = now.to;
      else if (held) {
        const was = now.turn;
        now.turn = mix(now.turn, now.to, ease(dt, 26));
        if (dt) now.speed = (now.turn - was) / dt;
      } else {
        for (let left = dt; left > 0; left -= 0.012) {
          const t = Math.min(left, 0.012);
          now.speed += ((now.to - now.turn) * 90 - now.speed * 13) * t;
          now.turn += now.speed * t;
        }
      }
      const turn = clamp(now.turn, 0, ROUND + 0.12);
      for (const line of lines) {
        const r = Number(line.dataset.r);
        line.setAttribute("d", "tip" in line.dataset ? tip(r, turn) : wire(r, turn));
      }
      const at = along(STRAP.r, STRAP.past, turn);
      strap.setAttribute("transform", `translate(${at.x} ${at.y}) rotate(${(turn * 180) / Math.PI})`);
      grip.style.left = `${(at.x / WIDE) * 100}cqw`;
      grip.style.top = `${(at.y / WIDE) * 100}cqw`;
      const whole = Math.round((clamp(turn, 0, ROUND) * 180) / Math.PI);
      if (whole !== shown) {
        shown = whole;
        setDegrees(whole);
      }
      const still = Math.abs(now.to - now.turn) < 0.002 && Math.abs(now.speed) < 0.02;
      setDone(!held && now.to === ROUND && Math.abs(now.to - now.turn) < 0.05);
      return !still && !calm;
    });
    // A little of it by itself, to show that they bend.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (!touched) bendTo.current(0.26);
      },
      { threshold: 0.55 },
    );
    seen.observe(stage);
    return () => {
      seen.disconnect();
      stop();
    };
  }, []);

  /** Where a press is, in the drawing's own units. */
  function spot(event: PointerEvent<HTMLElement>) {
    const box = event.currentTarget.parentElement!.getBoundingClientRect();
    const unit = box.width / WIDE;
    return { x: (event.clientX - box.left) / unit, y: (event.clientY - box.top) / unit };
  }
  function down(event: PointerEvent<HTMLElement>) {
    if (event.button || hand.current) return;
    const at = spot(event);
    const strap = along(STRAP.r, STRAP.past, (degrees * Math.PI) / 180);
    hand.current = { id: event.pointerId, x: strap.x - at.x, y: strap.y - at.y };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }
  function move(event: PointerEvent<HTMLElement>) {
    if (hand.current?.id !== event.pointerId) return;
    const at = spot(event);
    bendTo.current(nearest(at.x + hand.current.x, at.y + hand.current.y));
  }
  function up(event: PointerEvent<HTMLElement>) {
    if (hand.current?.id !== event.pointerId) return;
    hand.current = null;
    const turn = (degrees * Math.PI) / 180;
    // Copper gives a little of it back when it's let go.
    bendTo.current(turn > NEAR ? ROUND : Math.max(0, turn * 0.94));
  }

  return (
    <div ref={root} className="bend" data-done={done ? "" : undefined}>
      <div className="bend-stage">
        <svg viewBox={`0 0 ${WIDE} 72`} aria-hidden="true">
          {["shadow", "tip", "wire", "shine"].map((part) => (
            <g key={part} className={`bend-${part}`}>
              {WIRES.map((r) => (
                <path
                  key={r}
                  data-r={r}
                  data-tip={part === "tip" ? "" : undefined}
                  data-spark={r === STRAP.r ? "" : undefined}
                  d={part === "tip" ? tip(r, ROUND) : wire(r, ROUND)}
                />
              ))}
            </g>
          ))}
          <g className="bend-strap">
            <rect x="-3.25" y="-20.5" width="6.5" height="41" rx="3.25" />
          </g>
        </svg>
        <p className="bend-name" aria-hidden={!done || undefined}>
          Three
          <br />
          Wire
        </p>
        <div className="bend-grip" aria-hidden="true" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v16M6 14l6 6 6-6" />
          </svg>
        </div>
      </div>
      <div className="bend-more">
        <label>
          <span>Bend the wires</span>
          <input
            type="range"
            min={0}
            max={90}
            value={degrees}
            aria-valuetext={`${degrees} degrees`}
            // The slider and its arrow keys move them straight there, so quick presses all count.
            onChange={(event) => bendTo.current((Number(event.target.value) / 90) * ROUND, true)}
            className="ex-range"
          />
        </label>
        <button type="button" className={buttonClass("outline", "md")} onClick={() => bendTo.current(done ? 0 : ROUND)}>
          {done ? "Straighten them" : "Bend them for me"}
        </button>
      </div>
    </div>
  );
}
