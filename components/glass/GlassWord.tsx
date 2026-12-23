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
  dark = false,
  tip,
  className = "",
  style,
}: {
  text: string;
  /** Letters to go through one by one before settling on `text`, once it's in view. */
  climb?: string[];
  /** Every character `text` can turn into. They all get the same room, so they melt into each other. */
  letters?: string;
  dark?: boolean;
  tip?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const piece = useRef<Piece | null>(null);
  const wanted = useRef(text);
  const steps = climb?.join("") ?? "";

  useEffect(() => {
    const el = slot.current!;
    let left = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let arrived: IntersectionObserver | null = null;

    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const { stand } = await import("@/lib/glass/stand");
        if (left) return;
        const made = (piece.current = stand(el, { dark, tip, letters: steps ? steps + wanted.current : letters }));
        if (!steps || matchMedia("(prefers-reduced-motion: reduce)").matches) {
          made.say(wanted.current, false);
          return;
        }
        await made.say(steps[0], false);
        if (left) return;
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
      left = true;
      near.disconnect();
      arrived?.disconnect();
      timers.forEach(clearTimeout);
      piece.current?.remove();
      piece.current = null;
    };
  }, [dark, tip, steps, letters]);

  // Wait for a pause in the typing, so each letter doesn't start a new shape.
  useEffect(() => {
    if (wanted.current === text) return;
    wanted.current = text;
    const timer = setTimeout(() => piece.current?.say(text), 160);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div ref={slot} className={`glass-word ${className}`} style={style} aria-hidden="true">
      <p className="wide">{text}</p>
      <canvas />
    </div>
  );
}
