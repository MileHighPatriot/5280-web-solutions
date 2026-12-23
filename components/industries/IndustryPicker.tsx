"use client";

import Link from "next/link";
import { useState } from "react";
import { liveFonts } from "@/components/live/fonts";
import LivePoster from "@/components/live/LivePoster";
import { industryWords } from "@/data/industryWords";

type Item = { slug: string; label: string; audience: string; teaser: string };
export type IndustryGroup = { title: string; items: Item[] };

const words = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f']/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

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

/** Every word typed starts a word we know, or is a longer form of one ("plumbers"). */
function matches(item: Item, query: string[]) {
  const known = words(`${item.label} ${item.audience} ${industryWords[item.slug]}`);
  return query.every((typed) =>
    known.some((word) => word.startsWith(typed) || (word.length > 3 && typed.startsWith(word))),
  );
}

/** All 18 industries as posters in their own colors, with a search that knows what trades call themselves. */
export default function IndustryPicker({ groups }: { groups: IndustryGroup[] }) {
  const [text, setText] = useState("");
  const query = words(text).filter((word) => !filler.has(word));
  const shown = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => matches(item, query)) }))
    .filter((group) => group.items.length);
  const count = shown.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="wrap">
      <search className="picker-search">
        <label htmlFor="what" className="type-3">
          What do you do?
        </label>
        <div>
          <input
            id="what"
            type="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Plumber, food truck, yoga"
            autoComplete="off"
            enterKeyHint="search"
          />
          <p role="status" className="type-body">
            {!query.length
              ? null
              : count
                ? `${count} ${count === 1 ? "match" : "matches"}`
                : "Nothing here by that name yet. We can still build it, so tell us what you do."}
          </p>
        </div>
      </search>

      {shown.map((group) => (
        <section key={group.title} aria-label={group.title} className="picker-group">
          <h2 className="type-2">{group.title}</h2>
          <ul>
            {group.items.map((item) => (
              <li key={item.slug}>
                <div className={`tile ${liveFonts[item.slug]}`} data-live={item.slug}>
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
  );
}
