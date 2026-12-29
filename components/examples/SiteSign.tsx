"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { leanWithMouse } from "@/lib/lean";
import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";
import { curly } from "@/lib/text";
import { createTurn } from "@/lib/turn";

/** One for each side of the sign. Their pictures are cut from the whole homepage: public/examples/parts. */
const parts = [
  {
    id: "work",
    title: "The finished work, first",
    why: "People are picking who builds the thing in their yard, so they see one right away.",
  },
  {
    id: "prices",
    title: "Real sizes and prices",
    why: "A range next to each size, so nobody has to call just to find out if it's in reach.",
  },
  {
    id: "wood",
    title: "How it's put together",
    why: "What holds it up and why it lasts, in words a homeowner uses.",
  },
  {
    id: "ask",
    title: "One thing to do next",
    why: "Call, or ask for an estimate. The same two buttons, wherever you are on the page.",
  },
];

/** The same part as a computer and a phone show it, in pixels. They turn against each other, like gears. */
const posts = [
  { size: "wide", width: 1280, height: 750, sizes: "(min-width: 64rem) 27rem, 52vw", way: -1 },
  { size: "tall", width: 780, height: 1310, sizes: "15rem", way: 1 },
];

/** A quarter turn. */
const STEP = 90;
/** Which part `n` quarter turns brings round. */
const sideOf = (n: number) => ((n % parts.length) + parts.length) % parts.length;

/**
 * What each part of a homepage is for. Two signs with four sides stand next to the list, with one part of
 * the page on each side. Pick a part and they turn to it, or drag them round. Styles: app/styles/samples.css.
 */
export default function SiteSign() {
  const [at, setAt] = useState(0);
  /** For a screen reader, after it's been turned. */
  const [said, setSaid] = useState("");
  const root = useRef<HTMLElement>(null);
  const bring = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".sign-stage")!;
    const signs = [...stage.querySelectorAll<HTMLElement>(".sign-body")].map((body, i) => ({
      body,
      faces: [...body.querySelectorAll<HTMLElement>(".sign-face")],
      way: posts[i].way,
    }));
    const rows = [...el.querySelectorAll<HTMLElement>(".sign-list li")];
    const glass = el.querySelector<HTMLElement>(".sign-list > i")!;
    const calm = isCalm();
    /** Where the glass behind the list is. */
    const pane = { x: 0, y: 0, w: 0, h: 0 };
    /** Quarter turns, counting on and on. */
    let home = 0;
    const hold = createTurn(stage, {
      root: el,
      every: STEP,
      most: [STEP, 10],
      rests(n) {
        home = n;
        const part = parts[sideOf(n)];
        setAt(sideOf(n));
        setSaid(curly(`${part.title}. ${part.why}`));
      },
    });
    const measure = () => {
      // The side in front keeps up with the hand on it. There's only one sign on a phone.
      hold.pull = -115 / Math.max(...signs.map(({ body }) => body.offsetWidth));
      pane.w = 0;
      wake();
    };
    bring.current = (i) => {
      const on = sideOf(i - home);
      hold.go((home + (on > parts.length / 2 ? on - parts.length : on)) * STEP);
      stage.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    };
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      for (const { body, faces, way } of signs) {
        const around = hold.x * way;
        body.style.transform = `translateZ(calc(var(--w) / -2)) rotateX(${(-hold.y).toFixed(2)}deg) rotateY(${around.toFixed(2)}deg)`;
        faces.forEach((face, i) => {
          // The light comes from the left, over your shoulder.
          const facing = Math.cos(((around - way * i * STEP + 24) * Math.PI) / 180);
          face.style.setProperty("--shade", clamp((0.9 - facing) * 0.85, 0, 0.74).toFixed(3));
        });
      }
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = rows[sideOf(home)];
      const step = calm || !pane.w ? 1 : ease(dt, 15);
      Object.assign(pane, { x: mix(pane.x, x, step), y: mix(pane.y, y, step), w: mix(pane.w, w, step), h: mix(pane.h, h, step) });
      glass.style.transform = `translate3d(${pane.x.toFixed(1)}px, ${pane.y.toFixed(1)}px, 0)`;
      glass.style.width = `${pane.w.toFixed(1)}px`;
      glass.style.height = `${pane.h.toFixed(1)}px`;
      const left = Math.abs(x - pane.x) + Math.abs(y - pane.y) + Math.abs(w - pane.w) + Math.abs(h - pane.h);
      return more || left > 0.3;
    });
    const still = leanWithMouse(el);
    const resized = new ResizeObserver(measure);
    resized.observe(el);
    measure();
    return () => {
      resized.disconnect();
      still?.();
      stop();
      hold.remove();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="look-for" className="sign wrap">
      <div>
        <h2 id="look-for" className="type-2 max-w-[16ch]">
          What each part is for
        </h2>
        <p className="type-lede mt-5 max-w-[46ch] text-quiet">
          Every piece answers something a customer wants to know before they call.
        </p>
      </div>
      <div className="sign-show">
        {/* A press turns it to the next one. */}
        <div className="sign-stage" aria-hidden="true" onClick={() => bring.current(at + 1)}>
          <div className="sign-ground">
            {posts.map(({ size, width, height, sizes, way }) => (
              <div key={size} className={`sign-post sign-${size}`}>
                <i />
                <div className="sign-body">
                  <i />
                  {parts.map(({ id }, i) => (
                    <div
                      key={id}
                      className="sign-face"
                      style={{ transform: `rotateY(${i * STEP * -way}deg) translateZ(calc(var(--w) / 2))` }}
                    >
                      <Image
                        src={`/examples/parts/${id}-${size}.webp`}
                        alt=""
                        width={width}
                        height={height}
                        sizes={sizes}
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <TurnButtons what="Turn to another part of the website" labels={["The part before", "The next part"]} />
        <p role="status" className="sr-only">
          {said}
        </p>
      </div>
      <div>
        <div className="sign-list">
          <ul>
            {parts.map(({ id, title, why }, i) => (
              <li key={id}>
                <button type="button" aria-pressed={i === at} onClick={() => bring.current(i)}>
                  <span className="type-4">{curly(title)}</span>
                  <span>{curly(why)}</span>
                </button>
              </li>
            ))}
          </ul>
          <i aria-hidden="true" />
        </div>
        <p className="type-body mt-8">
          Another trade?{" "}
          <Link href="/industries/" className="link font-semibold">
            See example websites by trade
          </Link>
        </p>
      </div>
    </section>
  );
}
