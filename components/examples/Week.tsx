"use client";

import { type CSSProperties, type KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";

export type Block = {
  /** Which job, how many days, and what they're doing there. */
  job: string;
  days: number;
  doing: string;
  /** What goes wrong if it isn't where it started. */
  moved: string;
};

export type Crew = { crew: string; people: string; blocks: Block[] };

const days = [
  ["Mon 8", ""],
  ["Tue 9", "Today"],
  ["Wed 10", ""],
  ["Thu 11", "Rain after 2"],
  ["Fri 12", ""],
];

/** The days a job covers, and anything to know about them: "Thu 11 to Fri 12" and "Rain after 2 on Thu 11". */
function when(blocks: Block[], index: number) {
  const start = blocks.slice(0, index).reduce((sum, block) => sum + block.days, 0);
  const covered = days.slice(start, start + blocks[index].days);
  return {
    dates: `${covered[0][0]} to ${covered[covered.length - 1][0]}`,
    notes: covered.filter(([, note]) => note).map(([day, note]) => (note === "Today" ? `Today is ${day}` : `${note} on ${day}`)),
  };
}

/** Moves one to another place, and the rest make room. */
const move = (blocks: Block[], from: number, to: number) => {
  const next = blocks.toSpliced(from, 1);
  return next.toSpliced(to, 0, blocks[from]);
};

type Hand = {
  id: number;
  el: HTMLElement;
  /** Whose week it's in, and which block. */
  crew: number;
  key: string;
  /** Where it was taken hold of, and where the hand is now. */
  fromX: number;
  fromY: number;
  x: number;
  y: number;
  lifted: boolean;
};

/**
 * A week with two crews. Pick up a job and put it on other days: the rest move over, and the dates and the
 * weather under it change. The arrow keys and the button under a crew's name do the same.
 * Styles: app/styles/examples.css, and tools.css for what moves.
 */
export default function Week({
  plan,
  onPlan,
  start,
  picked,
  onPick,
  nameOf,
}: {
  plan: Crew[];
  onPlan: (plan: Crew[]) => void;
  /** How it was before anybody moved anything. */
  start: Crew[];
  picked: string;
  onPick: (job: string) => void;
  nameOf: (job: string) => string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [said, setSaid] = useState("");
  const hand = useRef<Hand | null>(null);
  /** What's in the air: how far it is from its place, how fast that's changing, and how far it's lifted. */
  const air = useRef({ el: null as HTMLElement | null, x: 0, y: 0, vx: 0, vy: 0, up: 0, tilt: 0 });
  /** Where every block was, before the last change. */
  const was = useRef(new Map<HTMLElement, { x: number; y: number }>());
  const dragged = useRef(false);

  const isList = () => matchMedia("(pointer: coarse)").matches || root.current!.offsetWidth < 656;
  const blocksOf = () => [...root.current!.querySelectorAll<HTMLElement>("[data-block]")];
  /** Its place in the page, whatever it's being moved by. */
  const placeOf = (el: HTMLElement) => ({ x: el.offsetLeft, y: el.offsetTop });

  function put(crew: number, from: number, to: number) {
    const blocks = plan[crew].blocks;
    if (to < 0 || to >= blocks.length || from === to) return;
    was.current = new Map(blocksOf().map((el) => [el, placeOf(el)]));
    const next = move(blocks, from, to);
    onPlan(plan.map((it, i) => (i === crew ? { ...it, blocks: next } : it)));
    const block = next[to];
    const problems = next.filter((it, i) => it !== start[crew].blocks[i] && it.moved);
    setSaid(
      `${nameOf(block.job)} is now ${when(next, to).dates}.` +
        (problems.length ? ` ${problems.map((it) => it.moved).join(" ")}` : ""),
    );
  }

  // The ones that had to make room slide over from where they were. The one in the hand stays in the hand.
  useLayoutEffect(() => {
    for (const el of blocksOf()) {
      const before = was.current.get(el);
      const now = placeOf(el);
      if (!before || (before.x === now.x && before.y === now.y)) continue;
      const [dx, dy] = [before.x - now.x, before.y - now.y];
      const held = hand.current;
      if (held?.el === el) {
        held.fromX -= dx;
        held.fromY -= dy;
        air.current.x += dx;
        air.current.y += dy;
      } else if (!isCalm()) {
        el.animate(
          [{ transform: `translate3d(${dx}px, ${dy}px, 0)` }, { transform: "none" }],
          { duration: 380, easing: "cubic-bezier(0.12, 0.8, 0.2, 1)" },
        );
      }
    }
    was.current.clear();
    wake();
  }, [plan]);

  useEffect(() => {
    const it = air.current;
    const calm = isCalm();
    return addMover((dt) => {
      const { el } = it;
      if (!el || !dt) return Boolean(el);
      const held = hand.current;
      const lifted = Boolean(held?.lifted);
      if (lifted) {
        const follow = calm ? 1 : ease(dt, 26);
        const [x, y] = [it.x, it.y];
        it.x = mix(x, held!.x - held!.fromX, follow);
        it.y = mix(y, held!.y - held!.fromY, follow);
        it.vx = mix(it.vx, (it.x - x) / dt, 0.4);
        it.vy = mix(it.vy, (it.y - y) / dt, 0.4);
      } else {
        for (let left = dt; left > 0; left -= 0.012) {
          const t = Math.min(left, 0.012);
          it.vx += (-it.x * 260 - it.vx * 26) * t;
          it.vy += (-it.y * 260 - it.vy * 26) * t;
          it.x += it.vx * t;
          it.y += it.vy * t;
        }
      }
      it.up = calm ? Number(lifted) : mix(it.up, Number(lifted), ease(dt, 16));
      it.tilt = calm ? 0 : mix(it.tilt, clamp(it.vx / 90, -9, 9), ease(dt, 12));
      const done = !lifted && (calm || Math.abs(it.x) + Math.abs(it.y) + it.up * 20 + Math.abs(it.vx) * 0.05 < 0.3);
      if (done) {
        el.style.transform = "";
        delete el.dataset.up;
        Object.assign(it, { el: null, x: 0, y: 0, vx: 0, vy: 0, up: 0, tilt: 0 });
        return false;
      }
      el.style.transform =
        `perspective(50rem) translate3d(${it.x.toFixed(1)}px, ${(it.y - it.up * 7).toFixed(1)}px, ${(it.up * 46).toFixed(1)}px) ` +
        `rotateY(${(it.tilt * 1.4).toFixed(2)}deg) rotateZ(${(it.tilt * 0.45).toFixed(2)}deg)`;
      return true;
    });
  }, []);

  /** Whether it's been moved far enough past the next one to take its place. */
  function pass(held: Hand) {
    const row = blocksOf().filter((el) => el.dataset.crew === String(held.crew));
    const at = row.indexOf(held.el);
    const down = row.length > 1 && row[0].offsetTop !== row[1].offsetTop;
    const by = down ? held.y - held.fromY : held.x - held.fromX;
    const other = row[at + Math.sign(by)];
    if (!other) return;
    // Once its edge is over the middle of the other one.
    if (Math.abs(by) > (down ? other.offsetHeight : other.offsetWidth) / 2 + 4) put(held.crew, at, at + Math.sign(by));
  }

  function lift(held: Hand) {
    held.lifted = dragged.current = true;
    held.el.setPointerCapture(held.id);
    if (air.current.el && air.current.el !== held.el) air.current.el.style.transform = "";
    Object.assign(air.current, { el: held.el });
    held.el.dataset.up = "";
  }

  const drop = (event: React.PointerEvent) => {
    if (hand.current?.id !== event.pointerId) return;
    // A finger starts out held by the dots it landed on, which lose it when the whole job is picked up.
    if (event.type === "lostpointercapture" && event.target !== hand.current.el) return;
    hand.current = null;
    setTimeout(() => (dragged.current = false), 60);
    wake();
  };

  function keys(event: KeyboardEvent, crew: number, index: number) {
    const way = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (!way) return;
    event.preventDefault();
    put(crew, index, index + way);
  }

  const changed = plan.some(({ blocks }, i) => blocks.some((block, n) => block !== start[i].blocks[n]));

  return (
    <div>
      <div className="slab overflow-hidden">
        <div className="ex-week-fit" role="group" aria-label="June 8 to 12">
          <div ref={root} className="ex-week">
            <span />
            {days.map(([day, note]) => (
              <p key={day} className="ex-day font-semibold">
                {day}
                <span className="type-small block min-h-6 font-normal text-quiet">{note}</span>
              </p>
            ))}
            {plan.map(({ crew, people, blocks }, c) => (
              <div key={crew} className="contents">
                <div className="ex-crew">
                  <p className="font-semibold">
                    {crew}
                    <span className="type-small block font-normal text-quiet">{people}</span>
                  </p>
                  <button type="button" className="week-swap" aria-label={`Swap ${crew}'s two jobs`} onClick={() => put(c, 0, 1)}>
                    Swap
                  </button>
                </div>
                {blocks.map((block, index) => {
                  const { job, days: span, doing, moved } = block;
                  const { dates, notes } = when(blocks, index);
                  const wrong = block !== start[c].blocks[index] && moved;
                  return (
                    <button
                      key={doing}
                      type="button"
                      data-block=""
                      data-crew={c}
                      aria-pressed={picked === job}
                      aria-describedby="week-how"
                      onClick={() => !dragged.current && onPick(job)}
                      onKeyDown={(event) => keys(event, c, index)}
                      onPointerDown={(event) => {
                        const grip = (event.target as Element).closest(".week-grip");
                        // A finger may be on its way down the page. On a list it has to take the handle.
                        if (event.button || hand.current || (event.pointerType !== "mouse" && isList() && !grip)) return;
                        const [x, y] = [event.clientX, event.clientY];
                        hand.current = { id: event.pointerId, el: event.currentTarget, crew: c, key: doing, fromX: x, fromY: y, x, y, lifted: false };
                      }}
                      onPointerMove={(event) => {
                        const held = hand.current;
                        if (held?.id !== event.pointerId) return;
                        Object.assign(held, { x: event.clientX, y: event.clientY });
                        if (!held.lifted) {
                          if (Math.hypot(held.x - held.fromX, held.y - held.fromY) < 6) return;
                          Object.assign(held, { fromX: held.x, fromY: held.y });
                          lift(held);
                        }
                        pass(held);
                        wake();
                      }}
                      onPointerUp={drop}
                      onPointerCancel={drop}
                      onLostPointerCapture={drop}
                      style={{ "--days": span } as CSSProperties}
                    >
                      <span className="week-grip" aria-hidden="true" />
                      <span className="ex-when">{dates}</span>
                      <b>{nameOf(job)}</b>
                      {doing}
                      {notes.length ? <span className="ex-when text-quiet">{notes.join(", ")}</span> : null}
                      {wrong ? <span className="week-wrong">{moved}</span> : null}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-2">
        <p id="week-how" className="text-quiet">
          Take a job by its dots and move it to other days.
          <span className="pointer-coarse:hidden"> The arrow keys work too.</span>
        </p>
        {changed ? (
          <button
            type="button"
            className="link font-semibold"
            onClick={() => {
              was.current = new Map(blocksOf().map((el) => [el, placeOf(el)]));
              onPlan(start);
              setSaid("Everything is back where it was.");
            }}
          >
            Put it back
          </button>
        ) : null}
      </div>
      <p role="status" className="sr-only">
        {said}
      </p>
    </div>
  );
}
