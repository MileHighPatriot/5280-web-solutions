"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import LiveSections from "@/components/live/LiveSections";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import Sides from "@/components/stage/Sides";
import { aNoun, blocksFor } from "@/data/blueprint";
import { isCalm, isSmall } from "@/lib/motion";
import { runTrade } from "@/lib/trade";
import { setVisitor, useVisitor } from "@/lib/visitor";

/** Without scripts, the words come first and the two windows follow. The same as less motion in trade.css. */
const plain = `.trade{display:block;padding-bottom:0}.trade .trade-words{width:auto;max-width:60rem;height:auto;padding-block:3rem}
.trade :is(.trade-track,.trade-pin,.trade-desk,.trade-note){position:static;height:auto}.trade .trade-row{gap:1.5rem}
.trade .trade-pin{padding-bottom:4rem}.trade .trade-note{padding:0}`;

/**
 * The top of a trade's page: the words, and an example site for that trade with the visitor's own
 * name on it (lib/trade.ts moves it). Everything in it is live. Styles: app/styles/trade.css.
 */
export default function TradeStage({ type, title, children }: { type: string; title: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const visitor = useVisitor();
  /** How many times the picture is cut out, one behind another, to give it some thickness. None until it moves. */
  const [copies, setCopies] = useState(0);
  const preset = presetFor(type);
  const name = visitor.name.trim() || preset.example;
  const all = blocksFor(preset);
  const blocks = preset.defaults.flatMap((id) => all.find((block) => block.id === id) ?? []);

  // The rest of the site's previews switch to this kind of business too.
  useEffect(() => setVisitor({ type }), [type]);

  useEffect(() => {
    if (isCalm()) return;
    const ready = requestAnimationFrame(() => setCopies(isSmall() ? 3 : 5));
    const stop = runTrade(root.current!);
    return () => {
      cancelAnimationFrame(ready);
      stop();
    };
  }, []);

  const site = <LiveSite type={type} name={visitor.name} town={visitor.town} />;
  const page = (
    <div className="show-page show-live">
      <div className="lv-screen">{site}</div>
      <LiveSections type={type} town={visitor.town} blocks={blocks} />
    </div>
  );
  // The picture again, by itself, to stand out in front of the glass.
  const pop = copies ? (
    <div className="pop show-live" aria-hidden="true">
      {Array.from({ length: copies }, (_, i) => (
        <div key={i} className="lv-screen">
          {site}
        </div>
      ))}
    </div>
  ) : null;

  return (
    <div ref={root} className="trade night under-bar" data-trade={type}>
      <header className="trade-words">
        <div>{children}</div>
      </header>
      <section className="trade-track" aria-labelledby="example">
        <div className="trade-pin">
          <div className="trade-bar">
            <h2 id="example" className="type-3">
              {title}
            </h2>
            <div className="trade-name">
              <label htmlFor="trade-name">Put your name on it</label>
              <input
                id="trade-name"
                className="input"
                value={visitor.name}
                onChange={(event) => setVisitor({ name: event.target.value })}
                maxLength={40}
                autoComplete="organization"
                placeholder={preset.example}
              />
            </div>
          </div>
          <div className="trade-row">
            <figure className="trade-desk">
              <div className="trade-body solid">
                <Sides />
                <div className="trade-face">
                  <div className="window-bar" aria-hidden="true">
                    <span>{siteDomain(name)}</span>
                  </div>
                  <div
                    className="show-view"
                    role="img"
                    aria-label={`${name}: ${aNoun(preset)} website on a desktop`}
                    tabIndex={copies ? undefined : 0}
                  >
                    {page}
                  </div>
                </div>
                {pop}
              </div>
            </figure>
            <figure className="trade-phone">
              <div className="trade-body solid">
                <Sides />
                <div className="trade-face">
                  <div
                    className="show-view"
                    role="img"
                    aria-label="The same website on a phone"
                    tabIndex={copies ? undefined : 0}
                  >
                    {page}
                  </div>
                </div>
                {pop}
              </div>
            </figure>
          </div>
          <p className="trade-note">
            We made this one up to show the idea. The names, photos, and numbers are placeholders. Yours go in.
          </p>
        </div>
      </section>
      <noscript>
        <style>{plain}</style>
      </noscript>
    </div>
  );
}
