"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";
import WallStage from "@/components/industries/WallStage";
import { liveFonts } from "@/components/live/fonts";
import LivePoster from "@/components/live/LivePoster";
import { industryWords } from "@/data/industryWords";
import { sameWord, words } from "@/lib/text";

type Item = { slug: string; label: string; audience: string; teaser: string };
export type IndustryGroup = { title: string; items: Item[] };

// Said about any business, so no help in telling them apart.
const filler = new Set([
  "a",
  "an",
  "the",
  "my",
  "our",
  "i",
  "run",
  "own",
  "am",
  "business",
  "company",
  "small",
  "local",
]);

function matches(item: Item, query: string[]) {
  const known = words(`${item.label} ${item.audience} ${industryWords[item.slug]}`);
  return query.every((typed) => known.some((word) => sameWord(word, typed)));
}

/**
 * All 18 trades, with a search that knows what they call themselves. At the top, an example site
 * for each is on a curved wall, and the eye goes up to whichever ones match (lib/wall). Below that
 * they're posters in their own colors, with words. Styles: app/styles/wall.css and industries.css.
 */
export default function IndustryPicker({
  title,
  lede,
  groups,
  wall,
}: {
  title: ReactNode;
  lede: ReactNode;
  groups: IndustryGroup[];
  /** The same trades in the order they hang on the wall. */
  wall: { slug: string; label: string }[];
}) {
  const router = useRouter();
  const [text, setText] = useState("");
  const query = words(text).filter((word) => !filler.has(word));
  const shown = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => matches(item, query)) }))
    .filter((group) => group.items.length);
  const matching = shown.flatMap((group) => group.items);
  const count = matching.length;
  const only = query.length && count === 1 ? matching[0] : null;
  const found = query.length
    ? wall.flatMap(({ slug }, i) => (matching.some((item) => item.slug === slug) ? [i] : []))
    : null;

  return (
    <>
      <div className="wall night under-bar" suppressHydrationWarning>
        <h1 className="type-1">{title}</h1>
        <p className="wall-lede type-lede">{lede}</p>
        <search className="wall-search">
          <label htmlFor="what" className="type-4">
            What do you do?
          </label>
          <input
            id="what"
            className="input"
            type="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && only && router.push(`/industries/${only.slug}/`)}
            placeholder="Plumber, framer, deck builder"
            autoComplete="off"
            enterKeyHint="search"
          />
          <div className="wall-found">
            <p role="status">
              {!query.length
                ? null
                : count
                  ? `${count} ${count === 1 ? "match" : "matches"}`
                  : "Nothing here by that name yet. We can still build it, so tell us what you do."}
            </p>
            {only ? (
              <Link href={`/industries/${only.slug}/`} className="link font-semibold">
                Websites for {only.audience}
              </Link>
            ) : null}
          </div>
        </search>
        <div className="wall-space" />
        <WallStage items={wall} found={found} />
        <p className="wall-note">Example sites we made up to show the idea. Yours gets its own.</p>
      </div>

      <div className="wrap pt-6">
        {shown.map((group) => (
          <section key={group.title} aria-label={group.title} className="picker-group">
            <h2 className="type-2">{group.title}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.slug}>
                  <div className={`tile ${liveFonts[item.slug]}`} data-live={item.slug} data-portal={`trade/${item.slug}`}>
                    <LivePoster type={item.slug} />
                    <h3 className="lv-h">{item.label}</h3>
                    <div className="tile-text">
                      <p className="type-body">{item.teaser}</p>
                      <Link href={`/industries/${item.slug}/`} className="link font-semibold">
                        Websites for {item.audience}
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
