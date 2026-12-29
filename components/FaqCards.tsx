"use client";

import { useEffect, useRef, useState } from "react";
import { Answer } from "@/components/Faq";
import Sides from "@/components/stage/Sides";
import TurnButtons from "@/components/stage/TurnButtons";
import type { FaqItem } from "@/data/faq";
import { leanWithMouse } from "@/lib/lean";
import { addMover } from "@/lib/motion";
import { curly } from "@/lib/text";
import { createTurn } from "@/lib/turn";

/** How many are drawn: the last few to go, which can still be on their way, and the top of the pile. */
const GONE = 3;
const PILE = 5;

/** Mixed up, but the same way every time, so the page and the browser agree on it. */
const weigh = (text: string) => [...text].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 997, 7);
/** The pile starts over once it's through. */
const from = (cards: FaqItem[], n: number) => cards[((n % cards.length) + cards.length) % cards.length];

/**
 * The questions as a pile of cards. Drag or flick the top one off and the next comes up. Press it and it
 * turns over to its answer. They're the same ones as in the lists, so nothing is only here.
 * Styles: app/styles/ask.css.
 */
export default function FaqCards({ items }: { items: FaqItem[] }) {
  const [cards] = useState(() => [...items].sort((a, b) => weigh(a.question) - weigh(b.question)));
  /** How many have gone. */
  const [at, setAt] = useState(0);
  const [turned, setTurned] = useState<Record<number, boolean>>({});
  /** Which way each one went. */
  const [ways, setWays] = useState<Record<number, 1 | -1>>({});
  /** For a screen reader, after something's been pressed. */
  const [said, setSaid] = useState("");
  const root = useRef<HTMLElement>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => leanWithMouse(root.current!), []);
  useEffect(() => {
    const stage = root.current!.querySelector<HTMLElement>(".ask-pile")!;
    const hold = createTurn(stage, {
      root: root.current!,
      most: [420, 30],
      pull: 1,
      thrown: 84,
      not: "a",
      // By hand, either way takes it off. The buttons go on, or back to the one before.
      flick(way, pressed) {
        const back = pressed && way === 1;
        hold.drop();
        rest();
        if (!back) setWays((all) => ({ ...all, [now.current]: way }));
        now.current += back ? -1 : 1;
        setAt(now.current);
        setSaid(from(cards, now.current).question);
      },
    });
    const now = { current: 0 };
    /** Gives the top one back to the styles, which take it from wherever it is. */
    function rest() {
      top.current?.removeAttribute("data-held");
      top.current?.style.removeProperty("transform");
    }
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      const { x, y } = hold;
      if (!hold.held && !x && !y) rest();
      else if (top.current) {
        top.current.dataset.held = "";
        top.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 3rem) rotateY(${(x * 0.07).toFixed(2)}deg) rotateZ(${(x * 0.045).toFixed(2)}deg)`;
      }
      return more;
    });
    return () => {
      stop();
      hold.remove();
    };
  }, [cards]);

  function turnOver() {
    setSaid(turned[at] ? from(cards, at).question : from(cards, at).answer);
    setTurned({ ...turned, [at]: !turned[at] });
  }

  return (
    <section ref={root} aria-labelledby="draw" className="ask-cards bay night night-lit [--lamp:70%_52%]">
      <div className="wrap section">
        <div>
          <h2 id="draw" className="type-1">
            Not sure what to ask? Draw a card.
          </h2>
          <p className="type-lede mt-6 max-w-[34ch] text-quiet">
            Flick one away for the next question. Turn it over for the answer.
          </p>
        </div>
        <div className="ask-table">
          <div
            className="ask-pile"
            onClick={(event) => {
              if (!(event.target as Element).closest("a")) turnOver();
            }}
          >
            {Array.from({ length: GONE + PILE }, (_, i) => {
              const n = i - GONE;
              const item = from(cards, at + n);
              const over = turned[at + n];
              return (
                <div
                  key={at + n}
                  ref={n ? undefined : top}
                  className="ask-card"
                  data-n={n < 0 ? "gone" : n}
                  style={{ "--n": n, "--way": ways[at + n] ?? -1 } as React.CSSProperties}
                >
                  <div className="ask-card-body solid" data-over={over ? "" : undefined}>
                    <Sides />
                    <div className="ask-front" inert={n !== 0 || over}>
                      <p>{curly(item.question)}</p>
                      <p>Turn it over for the answer</p>
                    </div>
                    <div className="ask-back day" inert={n !== 0 || !over}>
                      <p className="type-4">{curly(item.question)}</p>
                      <p>
                        <Answer item={item} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <TurnButtons what="Go through the cards" hint="Flick through" labels={["The card before", "The next card"]}>
            <button type="button" className="turner-main" aria-pressed={!!turned[at]} onClick={turnOver}>
              Turn it over
            </button>
          </TurnButtons>
          <p role="status" className="sr-only">
            {said}
          </p>
        </div>
      </div>
    </section>
  );
}
