"use client";

import Image from "next/image";
import { useState } from "react";
import Slats from "@/components/examples/Slats";
import Tape from "@/components/examples/Tape";
import { buttonClass } from "@/components/ui/Button";
import { money } from "@/data/pricing";

/** Made-up prices for a made-up fence company. */
const kinds = [
  { id: "cedar", name: "Cedar privacy", detail: "6 feet, solid", line: "Cedar privacy fence", foot: 46 },
  { id: "rail", name: "Split rail", detail: "With dog mesh", line: "Split rail with mesh", foot: 28 },
  { id: "steel", name: "Black steel", detail: "4 feet, open", line: "Black steel fence", foot: 52 },
];
const gate = 420;
const removal = 6;

/** A ballpark is this much either side of the total, to the nearest hundred. */
const spread = 0.11;
const hundred = (n: number) => Math.round(n / 100) * 100;

export default function FenceEstimator() {
  const [feet, setFeet] = useState(160);
  const [kind, setKind] = useState(kinds[0]);
  const [gates, setGates] = useState(1);
  const [old, setOld] = useState(true);
  const [asked, setAsked] = useState(false);

  const lines: [string, number][] = [[`${kind.line}, ${feet} feet`, feet * kind.foot]];
  if (gates) lines.push([gates === 1 ? "One walk gate" : `${gates} walk gates`, gates * gate]);
  if (old) lines.push(["Take the old one away", feet * removal]);
  const total = lines.reduce((sum, [, price]) => sum + price, 0);
  const range = `${money(hundred(total * (1 - spread)))} to ${money(hundred(total * (1 + spread)))}`;

  // Any new answer puts the button back.
  const pick =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setAsked(false);
    };

  return (
    <div className="wrap section grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <form className="grid gap-10" onSubmit={(event) => event.preventDefault()}>
        <div>
          <label htmlFor="feet" className="type-3 flex flex-wrap items-baseline justify-between gap-x-6">
            How long is it?
            <output htmlFor="feet" className="type-num text-[1.75rem] tracking-[-0.04em]">
              {feet} feet
            </output>
          </label>
          <Tape feet={feet} onChange={pick(setFeet)} />
          <p className="text-quiet">Pace it off. One big step is about three feet.</p>
        </div>
        <fieldset>
          <legend className="type-3">What kind?</legend>
          <div className="ex-picks mt-4">
            {kinds.map((item) => (
              <label key={item.id}>
                <input
                  type="radio"
                  name="kind"
                  checked={kind === item}
                  onChange={() => pick(setKind)(item)}
                  className="pick-input"
                />
                <Image
                  src={`/examples/fence-${item.id}.webp`}
                  alt=""
                  width={1500}
                  height={1000}
                  sizes="(min-width: 64rem) 17rem, 30vw"
                  loading="eager"
                />
                <span>
                  <b className="font-semibold">{item.name}</b>
                  <small className="type-small block text-quiet">{item.detail}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="type-3">How many gates?</legend>
          <div className="choices mt-4">
            {["None", "1", "2", "3"].map((name, n) => (
              <label key={name}>
                <input type="radio" name="gates" checked={gates === n} onChange={() => pick(setGates)(n)} className="pick-input" />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="type-3">Is there an old fence?</legend>
          <div className="choices mt-4">
            {[true, false].map((yes) => (
              <label key={String(yes)}>
                <input type="radio" name="old" checked={old === yes} onChange={() => pick(setOld)(yes)} className="pick-input" />
                <span>{yes ? "Yes, take it away" : "No, bare ground"}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <section aria-labelledby="ballpark" className="slab overflow-hidden lg:sticky lg:top-[calc(var(--header)+1.5rem)]">
        <Slats src={`/examples/fence-${kind.id}.webp`} alt={`${kind.name} fence`} />
        <div className="p-6 sm:p-8">
          <h2 id="ballpark" className="text-quiet">
            Your ballpark
          </h2>
          <p className="type-2 mt-1 tabular-nums" aria-live="polite">
            {range}
          </p>
          <dl className="mt-6">
            {lines.map(([name, price]) => (
              <div key={name} className="flex justify-between gap-6 border-t border-rule py-3">
                <dt>{name}</dt>
                <dd className="tabular-nums">{money(price)}</dd>
              </div>
            ))}
          </dl>
          <p className="type-small border-t border-rule pt-4 text-quiet">
            Rock, slope and tree roots move the number. The company walks the line with you before it gives a firm price.
          </p>
          <div role="status">
            {asked ? (
              <p className="mt-5 rounded-md bg-wash p-4 text-ink">
                On a live site, the customer would leave their name and number here. The fence company would get those
                with this ballpark, {range}, and call about a firm price. Nothing was sent from this example.
              </p>
            ) : null}
          </div>
          {asked ? null : (
            <button type="button" onClick={() => setAsked(true)} className={buttonClass("primary", "lg", "mt-5 w-full")}>
              Get a firm price
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
