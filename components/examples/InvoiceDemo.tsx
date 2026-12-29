"use client";

import { useEffect, useRef, useState } from "react";
import { sendOff, tearOff } from "@/components/examples/paper";
import { Photo } from "@/components/examples/parts";
import { buttonClass } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { addMover } from "@/lib/motion";
import { createTurn } from "@/lib/turn";

type State = "waiting" | "draft" | "sent";

const dollars = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
const contract = 9800;
const deposit = 2940;
const extra = 420;

/**
 * Mark a job done, and watch an invoice get drafted, checked and sent. It prints, a line nobody signed for
 * can be torn off it, and it can be thrown to the customer. The buttons do all of that too. Nothing leaves
 * the page. What moves is styled in app/styles/tools.css.
 */
export default function InvoiceDemo() {
  const [state, setState] = useState<State>("waiting");
  const [unsigned, setUnsigned] = useState(false);
  const done = state !== "waiting";
  const sent = state === "sent";
  const held = state === "draft" && unsigned;

  const desk = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const extraLine = useRef<HTMLDivElement>(null);

  /** The line nobody signed for comes off the page. */
  function leaveOff(way: 1 | -1 = 1, x = 0) {
    tearOff(extraLine.current!, desk.current!, way, x);
    setUnsigned(false);
  }
  function send(way: 1 | -1 = 1) {
    sendOff(sheet.current!, desk.current!, way);
    setState("sent");
  }
  /** What a throw does right now. */
  const thrown = useRef<Record<"sheet" | "line", (way: 1 | -1) => void>>({ sheet: () => {}, line: () => {} });
  useEffect(() => {
    thrown.current = {
      sheet: (way) => state === "draft" && !held && send(way),
      line: (way) => leaveOff(way, way * 70),
    };
  });

  // The page can be picked up while there is one, and the line can be pulled off it while it's on hold.
  useEffect(() => {
    if (!done) return;
    const page = sheet.current!;
    const hold = createTurn(page, {
      most: [24, 0],
      pull: 0.15,
      thrown: 13,
      not: "button, .paper-extra",
      flick: (way) => thrown.current.sheet(way),
    });
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      const x = hold.x;
      page.style.transform = x ? `perspective(70rem) translate3d(${(x * 5).toFixed(1)}px, 0, 0) rotateY(${(x * 0.8).toFixed(2)}deg) rotateZ(${(x * 0.14).toFixed(2)}deg)` : "";
      return more;
    });
    return () => {
      stop();
      hold.remove();
    };
  }, [done]);
  useEffect(() => {
    if (!held) return;
    const line = extraLine.current!;
    const hold = createTurn(line, { most: [30, 0], pull: 0.2, thrown: 15, flick: (way) => thrown.current.line(way) });
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      const x = hold.x;
      line.style.transform = x ? `translate3d(${(x * 4.6).toFixed(1)}px, ${(Math.abs(x) * 0.5).toFixed(1)}px, 0) rotate(${(x * 0.22).toFixed(2)}deg)` : "";
      return more;
    });
    return () => {
      stop();
      hold.remove();
    };
  }, [held]);

  const steps: [title: string, detail: string, ticked: boolean][] = [
    ["Job marked done", done ? "By you, today" : "Waiting on you", done],
    ["Contract and deposit checked", done ? (unsigned ? "One extra has no signature" : "Everything matches") : "", done],
    ["Invoice drafted", done ? "Number 312" : "", done],
    ["You check it and send it", sent ? "Sent by you" : held ? "Held until you decide on the extra" : done ? "Ready for you" : "", sent],
  ];

  return (
    <section
      aria-label="Try it"
      className="wrap section grid items-start gap-x-[clamp(2rem,4vw,4rem)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
    >
      <div className="slab overflow-hidden">
        <Photo name="house-outside" alt="A white house with a red front door" sizes="(min-width: 64rem) 32rem, 92vw" className="aspect-[2/1]" first />
        <div className="p-6 sm:p-8">
          <h2 className="type-3">Bungalow exterior, Denver</h2>
          <p className="mt-1 text-quiet">Siding, trim and the front door</p>
          <label className="mt-5 flex cursor-pointer items-start gap-3 py-1">
            <input
              type="checkbox"
              checked={unsigned}
              disabled={done}
              onChange={(event) => setUnsigned(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-blue"
            />
            Pretend there&rsquo;s an extra nobody signed for
          </label>
          <button
            type="button"
            onClick={() => {
              setState(done ? "waiting" : "draft");
              if (done) setUnsigned(false);
            }}
            className={buttonClass(done ? "outline" : "primary", "lg", "mt-5 w-full")}
          >
            {done ? "Start over" : "Mark job done"}
          </button>
          <ol className="mt-7">
            {steps.map(([title, detail, ticked]) => (
              <li key={title} className="flex gap-4 border-t border-rule py-3.5">
                <span className="ex-tick" data-on={ticked || undefined}>
                  {ticked ? <CheckIcon className="h-4 w-4" /> : null}
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="block min-h-6 text-quiet">{detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div ref={desk} className="paper-desk">
        <div className="paper-tray" aria-live="polite">
          <i className="paper-slot" aria-hidden="true" />
          {done ? (
            <div ref={sheet} className="paper-sheet">
              <p className="rounded-md bg-wash p-4 font-semibold text-ink">
                {sent
                  ? "Sent. On a live system, the customer would have it now. Nothing really went out from this example."
                  : held
                    ? "On hold. Painting the garage door, $420, has no signed change order. Get it signed, or leave it off."
                    : "Draft. Only you can see this."}
              </p>
              <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-4">
                <div>
                  <h2 className="type-2">Invoice 312</h2>
                  <p className="mt-1 text-quiet">Final payment, due when you get it</p>
                </div>
                <p className="sm:text-right">
                  <b className="font-semibold">Wet Edge Painting</b>
                  <br />
                  Denver, Colorado
                </p>
              </div>
              <dl className="mt-8">
                {(
                  [
                    ["Contract price", dollars(contract)],
                    ["Deposit, 30%, paid at signing", `−${dollars(deposit)}`],
                  ] as [string, string][]
                ).map(([name, value]) => (
                  <div key={name} className="flex justify-between gap-6 border-t border-rule py-4">
                    <dt>{name}</dt>
                    <dd className="text-right whitespace-nowrap tabular-nums">{value}</dd>
                  </div>
                ))}
                {held ? (
                  <div ref={extraLine} className="paper-extra flex justify-between gap-6 py-4">
                    <dt>Garage door, not signed for</dt>
                    <dd className="text-right whitespace-nowrap tabular-nums">{dollars(extra)}, held</dd>
                  </div>
                ) : null}
                <div className="type-3 flex justify-between gap-6 border-t-2 border-strong py-5">
                  <dt>Left to pay</dt>
                  <dd className="tabular-nums">{dollars(contract - deposit)}</dd>
                </div>
              </dl>
              {sent ? null : (
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  {held ? (
                    <button type="button" onClick={() => leaveOff()} className={buttonClass()}>
                      Leave the extra off
                    </button>
                  ) : (
                    <button type="button" onClick={() => send()} className={buttonClass()}>
                      Send the invoice
                    </button>
                  )}
                  <p className="text-quiet">{held ? "Then the rest can go out." : "This is only an example. Nothing is sent."}</p>
                  <p className="w-full text-quiet">
                    {held ? "Or take hold of that line and tear it off." : "Or take hold of the invoice and throw it."}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="m-auto max-w-[34ch] py-16 text-center">
              <h2 className="type-3">No invoice yet</h2>
              <p className="mt-2 text-quiet">Mark the job done and it shows up here, ready to check.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
