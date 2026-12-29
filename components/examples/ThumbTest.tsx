"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { addMover, clamp, isCalm, wake } from "@/lib/motion";

/** The two pictures are of a phone this big, and a thumb covers this much of it. */
const SCREEN = { width: 390, height: 844 };
const THUMB = 48;

type Box = [name: string, left: number, top: number, right: number, bottom: number];

/** What there is to press on each page, measured off the pictures. */
const pages: { id: string; label: string; alt: string; boxes: Box[] }[] = [
  {
    id: "roof-old-phone",
    label: "Before",
    alt: "The old site shrunk onto a phone, too small to read",
    boxes: [
      ["Home", 78, 45, 93, 54],
      ["Company", 103, 45, 129, 54],
      ["Residential", 139, 45, 174, 54],
      ["Commercial", 184, 45, 218, 54],
      ["Gallery", 229, 45, 252, 54],
      ["Links", 262, 45, 278, 54],
      ["Contact", 288, 45, 313, 54],
      ["Quote request form", 45, 138, 89, 145],
      ["Click here for more information", 168, 223, 246, 230],
    ],
  },
  {
    id: "roof-new-phone",
    label: "After",
    alt: "The new site on a phone, with a big headline and a call button",
    boxes: [
      ["303-555-0142", 243, 18, 370, 66],
      ["Get your roof checked", 20, 388, 247, 437],
      ["Call", 12, 786, 155, 834],
      ["Get it checked", 163, 786, 378, 834],
    ],
  },
];

/** Places worth trying: where a thumb rests, then the menu, a link in the text, and the middle. */
const spots = [
  [84, 810],
  [241, 50],
  [206, 227],
  [134, 412],
];

/** What's under a thumb that's here. */
const under = (boxes: Box[], x: number, y: number) =>
  boxes.flatMap(([, left, top, right, bottom], i) =>
    Math.hypot(x - clamp(x, left, right), y - clamp(y, top, bottom)) < THUMB / 2 ? [i] : [],
  );

const said = (page: number, hits: number[]) => {
  const { boxes } = pages[page];
  if (!hits.length) return "Nothing to press here";
  if (page) return `${hits.length > 1 ? "Two buttons" : "One button"}: ${hits.map((i) => boxes[i][0]).join(" and ")}`;
  if (hits.length > 1) return `${hits.length} links under one thumb`;
  return `One link, ${boxes[hits[0]][4] - boxes[hits[0]][2]} pixels tall`;
};

/**
 * The same thumb on the old page and the new one. Drag it, or tap a place, and it says what it would press.
 * A finger only takes hold of the thumb itself, so the rest still scrolls. Styles: app/styles/tools.css.
 */
export default function ThumbTest() {
  const [hits, setHits] = useState(() => pages.map(({ boxes }) => under(boxes, spots[0][0], spots[0][1])));
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const screens = [...el.querySelectorAll<HTMLElement>(".thumb-screen")];
    const thumbs = screens.map((it) => it.querySelector<HTMLElement>(".thumb")!);
    const calm = isCalm();
    /** Where it is, how fast it's going, and where it's wanted, in the phone's own pixels. */
    const at = { x: spots[0][0], y: spots[0][1], vx: 0, vy: 0 };
    let to = { x: at.x, y: at.y };
    let spot = 0;
    let now = "";
    let hand: { id: number; screen: HTMLElement; dx: number; dy: number } | null = null;

    const go = (x: number, y: number) => {
      to = { x: clamp(x, 8, SCREEN.width - 8), y: clamp(y, 8, SCREEN.height - 8) };
      if (calm) Object.assign(at, to);
      wake();
    };
    const place = (screen: HTMLElement, event: MouseEvent) => {
      const { left, top, width } = screen.getBoundingClientRect();
      const scale = SCREEN.width / width;
      return [(event.clientX - left) * scale, (event.clientY - top) * scale];
    };
    const stop = addMover((dt) => {
      for (let left = dt; left > 0; left -= 0.012) {
        const t = Math.min(left, 0.012);
        // A hand is followed closely. A tap or a button sends it over, a little slower.
        const [pull, damp] = hand ? [900, 54] : [150, 21];
        at.vx += ((to.x - at.x) * pull - at.vx * damp) * t;
        at.vy += ((to.y - at.y) * pull - at.vy * damp) * t;
        at.x += at.vx * t;
        at.y += at.vy * t;
      }
      for (const [i, thumb] of thumbs.entries()) {
        const scale = screens[i].offsetWidth / SCREEN.width;
        thumb.style.transform = `translate3d(${(at.x * scale).toFixed(1)}px, ${(at.y * scale).toFixed(1)}px, 0)`;
      }
      const found = pages.map(({ boxes }) => under(boxes, at.x, at.y));
      if (JSON.stringify(found) !== now) {
        now = JSON.stringify(found);
        setHits(found);
      }
      return Math.abs(to.x - at.x) + Math.abs(to.y - at.y) + Math.abs(at.vx) + Math.abs(at.vy) > 0.4;
    });

    const off = new AbortController();
    const { signal } = off;
    for (const [i, screen] of screens.entries()) {
      screen.addEventListener("pointerdown", (event) => {
        const mine = thumbs[i].contains(event.target as Node);
        if (event.button || hand || (!mine && event.pointerType !== "mouse")) return;
        event.preventDefault();
        const [x, y] = place(screen, event);
        // By the bit that was taken hold of. Anywhere else, it comes to the pointer.
        hand = { id: event.pointerId, screen, dx: mine ? at.x - x : 0, dy: mine ? at.y - y : 0 };
        screen.setPointerCapture(event.pointerId);
        el.dataset.held = "";
        go(x + hand.dx, y + hand.dy);
      }, { signal });
      screen.addEventListener("pointermove", (event) => {
        if (hand?.id !== event.pointerId) return;
        const [x, y] = place(screen, event);
        go(x + hand.dx, y + hand.dy);
      }, { signal });
      for (const end of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
        screen.addEventListener(end, (event) => {
          if (hand?.id !== event.pointerId) return;
          hand = null;
          delete el.dataset.held;
          wake();
        }, { signal });
      }
      screen.addEventListener("click", (event) => {
        if (thumbs[i].contains(event.target as Node)) return;
        const [x, y] = place(screen, event);
        go(x, y);
      }, { signal });
    }
    el.addEventListener("turn", (event) => {
      spot = (spot + (event as CustomEvent<1 | -1>).detail + spots.length) % spots.length;
      go(spots[spot][0], spots[spot][1]);
    }, { signal });
    const sized = new ResizeObserver(wake);
    screens.forEach((it) => sized.observe(it));
    const buttons = el.querySelector<HTMLElement>("[data-turner]")!;
    buttons.dataset.ready = "";
    el.dataset.ready = "";
    return () => {
      off.abort();
      sized.disconnect();
      stop();
      delete buttons.dataset.ready;
      delete el.dataset.ready;
    };
  }, []);

  return (
    <div ref={root} className="thumb-test">
      <div className="grid grid-cols-2 gap-[clamp(1rem,4vw,3rem)]">
        {pages.map(({ id, label, alt, boxes }, page) => (
          <figure key={id}>
            <div className="thumb-phone">
              <Image
                src={`/examples/${id}.webp`}
                alt={alt}
                width={780}
                height={1688}
                sizes="(min-width: 64rem) 20rem, 44vw"
                draggable={false}
                className="ex-phone"
              />
              <div className="thumb-screen" aria-hidden="true">
                {boxes.map(([name, left, top, right, bottom], i) => (
                  <i
                    key={name}
                    data-on={hits[page].includes(i) || undefined}
                    style={{
                      left: `${(left / SCREEN.width) * 100}%`,
                      top: `${(top / SCREEN.height) * 100}%`,
                      width: `${((right - left) / SCREEN.width) * 100}%`,
                      height: `${((bottom - top) / SCREEN.height) * 100}%`,
                    }}
                  />
                ))}
                <div className="thumb">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M7.6 4.3a8.7 8.7 0 0 1 8.8 0M4.4 13.2V11a7.6 7.6 0 0 1 15.2 0v3.4M7 16.6V11a5 5 0 0 1 10 0v6.2M9.5 18.9V11a2.5 2.5 0 0 1 5 0v8.4M12 11.2v9.4" />
                  </svg>
                </div>
              </div>
            </div>
            <figcaption className="mt-5">
              <b className="block font-semibold">{label}</b>
              <span className="mt-1 block min-h-12 text-quiet">{said(page, hits[page])}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-5 flex justify-center">
        <TurnButtons what="Move the thumb" hint="Drag the thumb" labels={["The place before", "The next place"]} />
      </div>
      <p role="status" className="sr-only">
        {`Before: ${said(0, hits[0])}. After: ${said(1, hits[1])}.`}
      </p>
    </div>
  );
}
