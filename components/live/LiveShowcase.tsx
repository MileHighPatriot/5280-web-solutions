"use client";

import { type ReactNode, useEffect } from "react";
import LiveSections from "@/components/live/LiveSections";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import { Blade, Hook } from "@/components/tape/Tape";
import ScrollView from "@/components/work/ScrollView";
import { aNoun, blocksFor } from "@/data/blueprint";
import { setVisitor, useVisitor } from "@/lib/visitor";

/**
 * A whole example homepage for one kind of business, on a desktop and a phone at one scale, with
 * the visitor's own name on it. Same windows, tapes and scrolling as a case study
 * (components/work/Showcase.tsx), but live instead of screenshots. Phones get the phone only.
 */
export default function LiveShowcase({ type, title }: { type: string; title: ReactNode }) {
  const visitor = useVisitor();
  const preset = presetFor(type);
  const name = visitor.name.trim() || preset.example;
  const all = blocksFor(preset);
  const blocks = preset.defaults.flatMap((id) => all.find((block) => block.id === id) ?? []);

  // The rest of the site's previews switch to this kind of business too.
  useEffect(() => setVisitor({ type }), [type]);

  const page = (
    <div className="show-page show-live">
      <div className="lv-screen">
        <LiveSite type={type} name={visitor.name} town={visitor.town} />
      </div>
      <LiveSections type={type} town={visitor.town} blocks={blocks} />
    </div>
  );

  return (
    <section className="showcase showcase-live" aria-labelledby="example">
      <div className="showcase-pin">
        <div className="wrap">
          <div className="showcase-bar">
            <h2 id="example" className="type-4 text-black">
              {title}
            </h2>
            <div className="showcase-name">
              <label htmlFor="showcase-name">Put your name on it</label>
              <input
                id="showcase-name"
                value={visitor.name}
                onChange={(event) => setVisitor({ name: event.target.value })}
                maxLength={40}
                autoComplete="organization"
                placeholder={preset.example}
              />
            </div>
          </div>
          <div className="showcase-row">
            <figure className="show show-desk">
              <div>
                <div className="window-bar" aria-hidden="true">
                  <span>{siteDomain(name)}</span>
                </div>
                <ScrollView role="img" label={`${name}: ${aNoun(preset)} website on a desktop`}>
                  {page}
                </ScrollView>
              </div>
              <div className="show-tape" aria-hidden="true">
                <Hook />
                <Blade max={80} />
              </div>
            </figure>
            <figure className="show show-phone">
              <ScrollView role="img" label="The same website on a phone">
                {page}
              </ScrollView>
              <div className="show-tape" aria-hidden="true">
                <Hook />
                <Blade max={24.375} />
              </div>
            </figure>
          </div>
          <p className="showcase-note">
            We made this one up to show the idea. The names, photos, and numbers are placeholders. Yours go in.
          </p>
        </div>
      </div>
    </section>
  );
}
