"use client";

import { getImageProps } from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { addMover, clamp, ease, followPointer, hasMouse, isCalm, mix, pointer, smooth, wake } from "@/lib/motion";
import { createTurn } from "@/lib/turn";

/** The leaf bends in this many strips, each one hinged on the one before. */
const STRIPS = 9;
const PAGE = { width: 816, height: 1056 };

type Page = { src: string; alt: string };

/** One strip of the leaf, with the rest of it hanging from its far edge. */
function Strip({ i, front, back }: { i: number; front: React.ReactNode; back: React.ReactNode }) {
  return (
    <div className="booklet-strip" style={{ "--i": i } as React.CSSProperties}>
      <div className="booklet-front">{front}</div>
      <div className="booklet-back">{back}</div>
      {i < STRIPS - 1 ? <Strip i={i + 1} front={front} back={back} /> : null}
    </div>
  );
}

/**
 * Three pages you turn by hand: a cover, and the two inside it. The cover is a leaf that bends as it's
 * pulled over. Where there's room the two inside lie open next to each other. On a phone it slides from
 * one to the other. Styles: app/styles/samples.css.
 */
export default function Booklet({ pages }: { pages: [cover: Page, left: Page, right: Page] }) {
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const table = root.current!.querySelector<HTMLElement>(".booklet-table")!;
    const body = table.querySelector<HTMLElement>(".booklet-body")!;
    const strips = [...table.querySelectorAll<HTMLElement>(".booklet-strip")];
    const calm = isCalm();
    const leans = !calm && hasMouse();
    const lean = { x: 0, y: 0 };
    const size = { page: 1, last: 1 };
    /** Which way it's being pulled, and how hard, from -1 to 1. The edge in your hand goes first. */
    let lead = 0;
    let was = 0;

    const hold = createTurn(table, {
      root: root.current!,
      every: 100,
      rests(n) {
        const at = clamp(n, 0, size.last);
        if (at !== n) return hold.go(at * 100);
        setSaid(at ? (size.last > 1 ? pages[at].alt : `${pages[1].alt}. ${pages[2].alt}`) : pages[0].alt);
      },
    });
    const measure = () => {
      size.page = body.offsetWidth;
      // Next to each other, or one at a time.
      size.last = table.clientWidth > size.page * 2 + 8 ? 1 : 2;
      hold.pull = -100 / (size.page * (size.last > 1 ? 0.7 : 0.95));
      if (hold.x > size.last * 100) hold.go(size.last * 100);
      wake();
    };

    if (leans) followPointer();
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      if (leans) {
        lean.x = mix(lean.x, pointer.x, ease(dt, 4.5));
        lean.y = mix(lean.y, pointer.y, ease(dt, 4.5));
      }
      const at = hold.x / 100;
      const turned = clamp(at);
      if (dt) {
        lead = mix(lead, calm ? 0 : clamp((at - was) / dt / 2.2, -1, 1), ease(dt, 9));
        was = at;
      }

      // The back of it is what's in the middle of the table. On a phone, whichever page is up is.
      const half = size.page / 2;
      const spine =
        size.last > 1 ? mix(mix(-half, half, smooth(0, 1, turned)), -half, smooth(0, 1, at - 1)) : mix(-half, 0, smooth(0, 1, turned));
      const past = at < 0 ? at : at > size.last ? at - size.last : 0;
      const x = spine - Math.sign(past) * (1 - Math.exp(-Math.abs(past) * 2)) * 34;
      const lie = calm ? 0 : 1;
      body.style.transform = `rotateX(${(lie * 15 - lean.y * 4).toFixed(2)}deg) rotateY(${(lean.x * 5).toFixed(2)}deg) rotateZ(${(lie * mix(-3.5, 0, turned)).toFixed(2)}deg) translate3d(${x.toFixed(1)}px, 0, 0)`;

      // It hangs a little toward whichever side it's nearer, and bends toward the hand.
      const bend = Math.sin(Math.PI * turned) * (30 * (2 * turned - 1) + 58 * lead);
      let before = 0;
      strips.forEach((strip, i) => {
        const angle = clamp(-180 * turned + bend * (0.5 - i / (STRIPS - 1)), -180, 0);
        const lit = Math.cos((angle * Math.PI) / 180);
        strip.style.transform = `rotateY(${(angle - before).toFixed(2)}deg)`;
        strip.style.setProperty("--front", ((1 - lit) * 0.3).toFixed(3));
        strip.style.setProperty("--back", ((1 + lit) * 0.3).toFixed(3));
        before = angle;
      });
      body.style.setProperty("--turned", turned.toFixed(3));
      // Lying flat, it's one sheet, with no strips to see.
      body.dataset.flat = turned === 0 ? "shut" : turned === 1 ? "open" : "";
      return more || Math.abs(lead) > 0.01 || (leans && Math.abs(lean.x - pointer.x) + Math.abs(lean.y - pointer.y) > 0.003);
    });
    const resized = new ResizeObserver(measure);
    resized.observe(table);
    measure();
    return () => {
      resized.disconnect();
      stop();
      hold.remove();
    };
  }, [pages]);

  /** A press on the right half goes on, and on the left half goes back. */
  function press(event: MouseEvent<HTMLElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const way = event.clientX > left + width * 0.42 ? 1 : -1;
    event.currentTarget.dispatchEvent(new CustomEvent("turn", { bubbles: true, detail: way }));
  }

  const [cover, left, right] = pages.map(({ src }) => {
    const { props } = getImageProps({ src, alt: "", ...PAGE, sizes: "(min-width: 64rem) 24rem, 74vw" });
    // eslint-disable-next-line @next/next/no-img-element
    return <img key={src} {...props} alt="" draggable={false} />;
  });

  return (
    <div ref={root} className="booklet">
      <ul className="sr-only">
        {pages.map(({ alt }) => (
          <li key={alt}>{alt}</li>
        ))}
      </ul>
      <div className="booklet-table" aria-hidden="true" onClick={press}>
        <div className="booklet-body" data-flat="shut">
          <i />
          <i />
          <div className="booklet-page">{right}</div>
          <Strip i={0} front={cover} back={left} />
          <div className="booklet-sheet">{cover}</div>
          <div className="booklet-sheet">{left}</div>
        </div>
      </div>
      <TurnButtons what="Turn the pages of the PDF" hint="Turn the page" labels={["The page before", "The next page"]} />
      <p role="status" className="sr-only">
        {said}
      </p>
    </div>
  );
}
