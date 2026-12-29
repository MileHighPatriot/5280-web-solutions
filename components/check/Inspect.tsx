"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";

export type Find = {
  title: string;
  /** What's wrong, and where it is on the picture, from 0 to 1 across and down. */
  found: string;
  at: [x: number, y: number];
};

/** Milliseconds the glass has to be over something before it counts as found. */
const LOOK = 180;

/**
 * Try the report out on a made-up roofer's old site: move a glass over it and find what's wrong. It
 * follows the mouse, a finger drags it, and the buttons in the list take it there. Once everything's
 * been found, the new site opens up from under the glass. Styles: app/styles/inspect.css.
 */
export default function Inspect({ finds }: { finds: Find[] }) {
  const [found, setFound] = useState<number[]>([]);
  const [fixed, setFixed] = useState(false);
  const [said, setSaid] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const show = useRef<(i: number) => void>(() => {});
  const done = found.length === finds.length;

  useEffect(() => {
    const el = stage.current!;
    const lens = el.querySelector<HTMLElement>(".inspect-lens")!;
    const close = el.querySelector<HTMLElement>(".inspect-close")!;
    const calm = isCalm();
    const at = { x: 0.94, y: 0.76 };
    const to = { ...at };
    const size = { w: 0, h: 0, r: 0, zoom: 1 };
    const seen = new Set<number>();
    /** What it's over, and since when. */
    let over = -1;
    let since = 0;
    let speed = 14;
    let hand: { id: number; x: number; y: number } | null = null;

    const measure = () => {
      size.w = el.clientWidth;
      size.h = el.clientHeight;
      size.r = lens.offsetWidth / 2;
      // Small print has to be readable in it on a phone too.
      size.zoom = clamp(1300 / size.w, 1.9, 3.4);
      close.style.width = `${size.w * size.zoom}px`;
      wake();
    };
    const resized = new ResizeObserver(measure);
    resized.observe(el);
    measure();

    const go = (x: number, y: number, how: number) => {
      to.x = clamp(x);
      to.y = clamp(y);
      speed = how;
      wake();
    };

    const stop = addMover((dt, now) => {
      const { w, h, r, zoom } = size;
      const step = calm ? 1 : ease(dt, speed);
      at.x = mix(at.x, to.x, step);
      at.y = mix(at.y, to.y, step);
      const [x, y] = [at.x * w, at.y * h];
      lens.style.transform = `translate3d(${(x - r).toFixed(1)}px, ${(y - r).toFixed(1)}px, 0)`;
      close.style.transform = `translate3d(${(r - x * zoom).toFixed(1)}px, ${(r - y * zoom).toFixed(1)}px, 0)`;
      const under = finds.findIndex((find) => Math.hypot(find.at[0] * w - x, find.at[1] * h - y) < r * 0.45);
      if (under !== over) [over, since] = [under, now];
      const looking = under >= 0 && !seen.has(under);
      if (looking && now - since > LOOK) {
        seen.add(under);
        setFound([...seen]);
        setSaid(`${finds[under].title}: ${finds[under].found}`);
        el.style.setProperty("--x", `${finds[under].at[0] * 100}%`);
        el.style.setProperty("--y", `${finds[under].at[1] * 100}%`);
      }
      return looking || Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.0005;
    });

    show.current = (i) => {
      const [x, y] = finds[i].at;
      go(x, y, 5);
    };

    const spot = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height] as const;
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || hand || !(event.target as Element).closest(".inspect-lens")) return;
      const [x, y] = spot(event);
      hand = { id: event.pointerId, x: at.x - x, y: at.y - y };
      lens.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      const [x, y] = spot(event);
      if (event.pointerType === "mouse") go(x, y, 14);
      else if (hand?.id === event.pointerId) go(x + hand.x, y + hand.y, 26);
    };
    const up = (event: PointerEvent) => {
      if (hand?.id === event.pointerId) hand = null;
    };
    // A tap on the page brings the glass there.
    const tap = (event: MouseEvent) => go(...spot(event as PointerEvent), 7);

    // It comes in from the side, clear of everything there is to find.
    const { x: start } = at;
    const arrives = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        arrives.disconnect();
        if (to.x === start) go(0.62, 0.63, 2.2);
      },
      { threshold: 0.6 },
    );
    arrives.observe(el);

    const off = new AbortController();
    const { signal } = off;
    el.addEventListener("pointerdown", down, { signal });
    el.addEventListener("pointermove", move, { signal });
    for (const end of ["pointerup", "pointercancel"] as const) el.addEventListener(end, up, { signal });
    el.addEventListener("click", tap, { signal });
    el.dataset.ready = "";
    return () => {
      off.abort();
      arrives.disconnect();
      resized.disconnect();
      stop();
    };
  }, [finds]);

  // A moment to read the last one, and then the new site.
  useEffect(() => {
    if (!done) return;
    const later = setTimeout(() => setFixed(true), 2200);
    return () => clearTimeout(later);
  }, [done]);

  return (
    <section aria-labelledby="inspect" className="inspect bay bg-stone" data-fixed={fixed ? "" : undefined}>
      <div className="wrap section">
        <div className="inspect-head">
          <h2 id="inspect" className="type-1">
            Four things here cost this roofer calls. Find them.
          </h2>
          <p className="type-lede mt-5 max-w-[46ch] text-quiet">
            Move the glass over the old website and look at it the way I would.
          </p>
        </div>
        <div className="inspect-window">
          <div className="window-bar" aria-hidden="true">
            <span>Tall Ladder Roofing</span>
          </div>
          <div ref={stage} className="inspect-stage">
            <Image
              src="/examples/roof-old.webp"
              alt="A roofer's old website: small print, a photo of a front door, and a form to fax"
              width={1920}
              height={1200}
              sizes="(min-width: 64rem) 58vw, 92vw"
            />
            {found.map((i) => (
              <svg
                key={i}
                className="inspect-ring"
                viewBox="0 0 100 60"
                aria-hidden="true"
                style={{ left: `${finds[i].at[0] * 100}%`, top: `${finds[i].at[1] * 100}%` }}
              >
                <path d="M78 9C56 2 21 5 9 22c-9 14 8 30 40 31 30 1 46-10 43-27C89 13 66 6 44 8" pathLength={1} />
                <path d="M78 9C56 2 21 5 9 22c-9 14 8 30 40 31 30 1 46-10 43-27C89 13 66 6 44 8" pathLength={1} />
              </svg>
            ))}
            <Image
              src="/examples/roof-new.webp"
              alt={fixed ? "The same roofer's new website: a short headline, a house, and a number to call" : ""}
              width={1920}
              height={1200}
              sizes="(min-width: 64rem) 58vw, 92vw"
              className="inspect-new"
            />
            <div className="inspect-lens" aria-hidden="true">
              <div>
                <Image
                  src="/examples/roof-old.webp"
                  alt=""
                  width={1920}
                  height={1200}
                  sizes="1920px"
                  className="inspect-close"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="inspect-list">
          <ol>
            {finds.map((find, i) => {
              const has = found.includes(i);
              return (
                <li key={find.title} data-found={has ? "" : undefined}>
                  <button type="button" onClick={() => show.current(i)}>
                    <i aria-hidden="true">{has ? <CheckIcon /> : i + 1}</i>
                    <span className="type-4">{find.title}</span>
                    <span className="inspect-show">Show me</span>
                  </button>
                  <div>
                    <p>{find.found}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" className={buttonClass("ink", "md")} onClick={() => setFixed(!fixed)}>
              {fixed ? "Back to the old site" : "Show it fixed"}
            </button>
            <Link href="/examples/website-redesign/" className="link font-semibold">
              See the whole redesign
            </Link>
          </div>
          <p className="type-small mt-6 text-quiet">Tall Ladder is a made-up company.</p>
          <p role="status" className="sr-only">
            {said}
          </p>
        </div>
      </div>
    </section>
  );
}
