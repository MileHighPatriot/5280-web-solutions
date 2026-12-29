"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/ui/icons";
import { addMover, ease, isCalm, mix, smooth, wake } from "@/lib/motion";

/** How far down the screen someone's reading. */
const LINE = 0.36;

/**
 * What's on a long page of words. A piece of glass slides down the list along with whoever's reading,
 * and the part it's on is lit. On a phone it's one line under the bar that opens. It finds the parts by
 * their ids. Styles: app/styles/legal.css.
 */
export default function LegalList({ parts }: { parts: { id: string; title: string }[] }) {
  const [now, setNow] = useState(0);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  /** The one they asked for, which is the one they're on until they scroll. A short one can end above the line. */
  const asked = useRef(-1);

  useEffect(() => {
    const links = [...nav.current!.querySelectorAll<HTMLElement>("a")];
    const glass = nav.current!.querySelector<HTMLElement>("ol > i")!;
    const texts = parts.map(({ id }) => document.getElementById(id)!);
    const calm = isCalm();
    const at = { y: -1, h: 0 };
    let current = -1;
    const stop = addMover((dt) => {
      const line = innerHeight * LINE;
      const tops = texts.map((text) => text.getBoundingClientRect().top - line);
      const i = asked.current < 0 ? Math.max(0, tops.findLastIndex((top) => top <= 0)) : asked.current;
      if (i !== current) {
        texts[current]?.removeAttribute("data-now");
        texts[i].dataset.now = "";
        current = i;
        setNow(i);
      }
      // It waits on each one, and sets off for the next near the end of it.
      const next = Math.min(i + 1, texts.length - 1);
      const through = next > i && tops[i] < 0 && asked.current < 0 ? tops[i] / (tops[i] - tops[next]) : 0;
      const way = calm ? 0 : smooth(0.72, 1, through);
      const y = mix(links[i].offsetTop, links[next].offsetTop, way);
      const h = mix(links[i].offsetHeight, links[next].offsetHeight, way);
      const step = calm || at.y < 0 ? 1 : ease(dt, 16);
      at.y = mix(at.y, y, step);
      at.h = mix(at.h, h, step);
      glass.style.transform = `translate3d(0, ${at.y.toFixed(1)}px, 0)`;
      glass.style.height = `${at.h.toFixed(1)}px`;
      return Math.abs(y - at.y) + Math.abs(h - at.h) > 0.2;
    });
    nav.current!.dataset.ready = "";
    const off = new AbortController();
    for (const kind of ["wheel", "touchmove", "keydown"] as const) {
      addEventListener(kind, () => (asked.current = -1), { passive: true, signal: off.signal });
    }
    return () => {
      off.abort();
      stop();
    };
  }, [parts]);

  // The list has no size until it's open, on a phone.
  useEffect(() => wake(), [open]);

  return (
    <nav
      ref={nav}
      aria-label="On this page"
      className="legal-list"
      data-open={open ? "" : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>
          <span className="sr-only">On this page. You’re at: </span>
          {parts[now].title}
        </span>
        <ChevronIcon className="h-5 w-5" />
      </button>
      <ol>
        {parts.map(({ id, title }, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={i === now ? "true" : undefined}
              onClick={() => {
                asked.current = i;
                setOpen(false);
                wake();
              }}
            >
              {title}
            </a>
          </li>
        ))}
        <i aria-hidden="true" />
      </ol>
    </nav>
  );
}
