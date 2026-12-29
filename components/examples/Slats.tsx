"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { addMover, clamp, isCalm, wake } from "@/lib/motion";

const SLATS = Array.from({ length: 11 }, (_, i) => i);
/** Seconds between one slat setting off and the next. */
const AFTER = 0.045;
/** How hard a slat is turned to where it belongs, and how soon that dies away. */
const PULL = 78;
const DAMP = 7.2;

const size = { width: 1500, height: 1000, sizes: "(min-width: 64rem) 34rem, 92vw", loading: "eager" } as const;

/**
 * A photo of a fence that behaves like one. Run along it and its slats swing, like a stick along pickets,
 * and another photo comes round on the back of them. While nothing moves it's just the photo, and with less
 * motion it always is. Styles: app/styles/tools.css.
 */
export default function Slats({ src, alt }: { src: string; alt: string }) {
  /** What's on the front and on the back, and how many times they've been turned over. */
  const [side, setSide] = useState({ over: 0, photos: [src, src] });
  if (side.photos[side.over % 2] !== src) {
    const over = side.over + 1;
    setSide({ over, photos: over % 2 ? [side.photos[0], src] : [src, side.photos[1]] });
  }
  const { over, photos } = side;
  const root = useRef<HTMLDivElement>(null);
  const turnTo = useRef<(over: number) => void>(() => {});

  useEffect(() => {
    const el = root.current!;
    if (isCalm()) return;
    const slats = [...el.querySelectorAll<HTMLElement>(".slat")].map((it) => ({ it, at: 0, speed: 0, home: 0, from: 0 }));
    let time = 0;
    let seen = false;
    /** Which photo they're waiting for, by how many times they'll have been turned over. */
    let waitingFor: number | null = null;
    /** Where the pointer was, in slats from the left. */
    let was: number | null = null;

    const push = (i: number, by: number) => {
      if (slats[i]) slats[i].speed = clamp(slats[i].speed + by, -520, 520);
    };
    const start = () => {
      el.dataset.moving = "";
      wake();
    };
    turnTo.current = (n) => {
      const home = n * 180;
      if (slats[0].home === home) return;
      waitingFor = n;
      start();
      const go = () => {
        if (waitingFor !== n) return;
        waitingFor = null;
        slats.forEach((slat, i) => Object.assign(slat, { home, from: time + i * AFTER }));
        wake();
      };
      // Once there's a photo on the other side to see.
      el.querySelectorAll<HTMLImageElement>(".slat img")[n % 2].decode().then(go, go);
    };
    const stop = addMover((dt) => {
      if (el.dataset.moving === undefined) return false;
      time += dt;
      let more = waitingFor !== null;
      for (const slat of slats) {
        const waiting = time < slat.from;
        // It stays where it was until it's its turn.
        const to = waiting ? Math.round(slat.at / 180) * 180 : slat.home;
        for (let left = dt; left > 0; left -= 0.012) {
          const t = Math.min(left, 0.012);
          slat.speed += ((to - slat.at) * PULL - slat.speed * DAMP) * t;
          slat.at += slat.speed * t;
        }
        if (waiting || Math.abs(slat.home - slat.at) + Math.abs(slat.speed) * 0.1 > 0.12) more = true;
        else Object.assign(slat, { at: slat.home, speed: 0 });
        const shade = clamp(1 - Math.abs(Math.cos(((slat.at + 14) * Math.PI) / 180))) * 0.9;
        slat.it.style.transform = `rotateY(${slat.at.toFixed(2)}deg)`;
        slat.it.style.setProperty("--shade", shade.toFixed(3));
      }
      if (!more) delete el.dataset.moving;
      return more;
    });

    const off = new AbortController();
    const { signal } = off;
    const place = (event: PointerEvent) => {
      const { left, width } = el.getBoundingClientRect();
      return ((event.clientX - left) / width) * slats.length;
    };
    el.addEventListener("pointermove", (event) => {
      const now = place(event);
      const before = was ?? now;
      was = now;
      const by = clamp((now - before) * 420, -430, 430);
      const [low, high] = [Math.min(before, now), Math.max(before, now)];
      // Every edge that was gone past, so a quick hand gets them all.
      let any = false;
      for (let i = Math.ceil(low); i <= Math.floor(high); i++) {
        push(i, by);
        push(i - 1, by * 0.55);
        any = true;
      }
      if (any) start();
    }, { signal });
    for (const end of ["pointerleave", "pointercancel"] as const) el.addEventListener(end, () => (was = null), { signal });

    // They swing once by themselves, the first time they're seen.
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || seen) return;
      seen = true;
      watch.disconnect();
      slats.forEach((_, i) => setTimeout(() => push(i, 330), i * 55));
      start();
      setTimeout(start, slats.length * 55);
    }, { threshold: 0.6 });
    watch.observe(el);
    return () => {
      off.abort();
      watch.disconnect();
      stop();
    };
  }, []);

  useEffect(() => turnTo.current(over), [over]);

  return (
    <div ref={root} className="slats">
      <Image src={src} alt={alt} {...size} className="slats-still" />
      <div aria-hidden="true">
        {SLATS.map((i) => (
          <div key={i} className="slat" style={{ "--i": i } as CSSProperties}>
            {photos.map((photo, n) => (
              <span key={n}>
                <Image src={photo} alt="" {...size} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
