"use client";

import Link from "next/link";
import { useState } from "react";
import GlassWord from "@/components/glass/GlassWord";
import TurnButtons from "@/components/stage/TurnButtons";
import { buttonClass } from "@/components/ui/Button";
import { customBuild, money, tiers } from "@/data/pricing";

/** The ways to pay for a website, in the order they're explained further down the page. */
const ways = [
  ...tiers.map((tier) => ({
    id: `tier-${tier.id}`,
    name: tier.name,
    note: tier.highlight,
    price: money(tier.monthly),
    from: false,
    terms: `+ ${money(tier.setupFee)} setup fee, paid once`,
    ask: { href: `/contact/?plan=${tier.id}`, text: "Get started", with: ` with the ${tier.name} plan` },
  })),
  {
    id: "flat-fee",
    name: `${customBuild.name}, paid once`,
    note: undefined,
    price: money(customBuild.from),
    from: true,
    terms: `Optional hosting and care from ${money(customBuild.careFrom)}/mo`,
    ask: { href: "/contact/?plan=flat-fee", text: "Request a quote", with: " for a one-time custom website" },
  },
];
const prices = ways.map((way) => way.price);
/** The glass turns a little toward whichever price was picked. */
const faces = [13, 2, -9];

/**
 * The top of the pricing page: the price in solid glass, which melts into the next as you pick a way to pay.
 * It can be taken hold of and turned, and a flick is a way of picking too.
 */
export default function PriceStage({ title, lede }: { title: string; lede: React.ReactNode }) {
  const [picked, setPicked] = useState(0);
  const [over, setOver] = useState<number | null>(null);
  const shown = over ?? picked;
  const { id, ask } = ways[picked];

  return (
    <header className="price-stage night under-bar" data-turns>
      <div className="price-head">
        <h1 className="type-1">{title}</h1>
        <div className="price-lede type-body">{lede}</div>
      </div>
      <GlassWord
        main
        dark
        text={ways[shown].price}
        words={prices}
        face={faces[shown]}
        floor={0.72}
        thick={0.25}
        tip={5}
        flick={(way) => setPicked((now) => (now - way + ways.length) % ways.length)}
        className="price-glass"
      />
      <TurnButtons
        what="Look through the prices"
        hint="Drag, or flick for the next one"
        labels={["The price before", "The next price"]}
        className="price-turner"
      />
      <div className="price-desk">
        <fieldset className="price-ways">
          <legend className="sr-only">Pick a way to pay</legend>
          {ways.map((way, i) => (
            <label
              key={way.id}
              className="price-way"
              onPointerEnter={(event) => event.pointerType === "mouse" && setOver(i)}
              onPointerLeave={() => setOver(null)}
            >
              <input
                type="radio"
                name="price-way"
                checked={picked === i}
                onChange={() => setPicked(i)}
                className="pick-input"
              />
              <span className="price-name">
                {way.name}
                {way.note ? <small>{way.note}</small> : null}
              </span>
              <span className="price-cost">
                {way.from ? "from " : ""}
                <span className="type-num">{way.price}</span>
                {way.from ? "" : " a month"}
              </span>
              <span className="price-terms">{way.terms}</span>
            </label>
          ))}
        </fieldset>
        <div className="price-go">
          <Link href={ask.href} className={buttonClass("primary")}>
            {ask.text}
            <span className="sr-only">{ask.with}</span>
          </Link>
          <a href={`#${id}`} className="link font-semibold">
            See what&rsquo;s included
          </a>
        </div>
      </div>
    </header>
  );
}
