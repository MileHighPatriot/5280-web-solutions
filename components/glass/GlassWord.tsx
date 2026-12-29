"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import type { stand } from "@/lib/glass/stand";

type Piece = ReturnType<typeof stand>;

/**
 * Words in solid glass, standing in the page. Decoration: it's hidden from screen readers, so say the
 * same thing in text nearby. The words are there in plain blue from the start. The glass is only
 * fetched when they come near the screen, and where 3D isn't available the blue stays.
 */
export default function GlassWord({
  text,
  climb,
  letters,
  words,
  floor,
  face,
  thick,
  left = false,
  rings = false,
  dark = false,
  tip,
  main = false,
  flick,
  className = "",
  style,
}: {
  text: string;
  /** Letters to go through one by one before settling on `text`, once it's in view. */
  climb?: string[];
  /** Every character `text` can turn into. They all get the same room, so they melt into each other. */
  letters?: string;
  /** The same for whole words. Set it once: it isn't meant to change. */
  words?: string[];
  /** Where the floor it stands on is, as a share of the height, to see it reflected there. */
  floor?: number;
  /** Which way it faces, in degrees. */
  face?: number;
  thick?: number;
  /** Lines start together at the left. */
  left?: boolean;
  /** It rings like a phone, for the number to call. */
  rings?: boolean;
  dark?: boolean;
  tip?: number;
  /** The largest glass on a page that has more than one draws the others too. */
  main?: boolean;
  /** Someone took hold of it and flicked it to the right (1) or to the left (-1). Anyone can turn it. */
  flick?: (way: 1 | -1) => void;
  className?: string;
  style?: CSSProperties;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const piece = useRef<Piece | null>(null);
  const wanted = useRef(text);
  const way = useRef(face);
  const flicked = useRef(flick);
  const steps = climb?.join("") ?? "";
  const list = words?.join("|") ?? "";

  useEffect(() => {
    const el = slot.current!;
    let over = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let arrived: IntersectionObserver | null = null;

    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const { stand } = await import("@/lib/glass/stand");
        if (over) return;
        const made = (piece.current = stand(el, {
          dark,
          tip,
          floor,
          thick,
          left,
          rings,
          letters: steps ? steps + wanted.current : letters,
          words: list ? list.split("|") : undefined,
          flick: (way) => flicked.current?.(way),
        }));
        if (way.current !== undefined) made.face(way.current);
        if (!steps || matchMedia("(prefers-reduced-motion: reduce)").matches) {
          made.say(wanted.current, false);
          return;
        }
        await made.say(steps[0], false);
        if (over) return;
        arrived = new IntersectionObserver(
          ([now]) => {
            if (!now.isIntersecting) return;
            arrived?.disconnect();
            [...steps.slice(1), wanted.current].forEach((letter, i) =>
              timers.push(setTimeout(() => made.say(letter), 900 + i * 780)),
            );
          },
          { threshold: 0.55 },
        );
        arrived.observe(el);
      },
      { rootMargin: "70% 0px" },
    );
    near.observe(el);

    return () => {
      over = true;
      near.disconnect();
      arrived?.disconnect();
      timers.forEach(clearTimeout);
      piece.current?.remove();
      piece.current = null;
    };
  }, [dark, tip, steps, letters, list, floor, thick, left, rings]);

  // Wait for a pause in the typing, so each letter doesn't start a new shape.
  useEffect(() => {
    if (wanted.current === text) return;
    wanted.current = text;
    // Words that are ready can change at once.
    const timer = setTimeout(() => piece.current?.say(text), list ? 0 : 160);
    return () => clearTimeout(timer);
  }, [text, list]);

  useEffect(() => {
    way.current = face;
    if (face !== undefined) piece.current?.face(face);
  }, [face]);

  useEffect(() => {
    flicked.current = flick;
  }, [flick]);

  return (
    <div ref={slot} className={`glass-word ${className}`} style={style} aria-hidden="true">
      <p className="wide">{text}</p>
      <canvas data-glass-main={main || undefined} />
      {floor ? (
        <canvas className="glass-floor" style={{ top: `${floor * 100}%`, height: `${(1 - floor) * 100}%` }} />
      ) : null}
    </div>
  );
}
