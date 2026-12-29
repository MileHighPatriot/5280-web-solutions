"use client";

import { Fragment, useState } from "react";
import Faq from "@/components/Faq";
import FaqCards from "@/components/FaqCards";
import GlassWord from "@/components/glass/GlassWord";
import Button from "@/components/ui/Button";
import type { FaqItem } from "@/data/faq";
import { site } from "@/data/site";
import { sameWord, words } from "@/lib/text";

type Group = { id: string; title: string; items: FaqItem[]; more?: { href: string; label: string } };

// Too common to tell one question from another.
const filler = new Set(
  "a an and are at be can could do does for from get have how i if in is it me my of on or our should that the there this to us was we what when where which who why will with would you your".split(
    " ",
  ),
);

/** A word without its ending, so "pricing" finds "prices" and "owned" finds "own". */
function root(word: string) {
  const one = word.length > 3 ? word.replace(/s$/, "") : word;
  const short = /eed?$/.test(one) ? one : one.replace(/(ing|ed|e)$/, "");
  return short.length > 2 ? short : one;
}

/**
 * The whole FAQ, with a search at the top that marks the words it found. The question mark is solid glass,
 * and melts into the number of answers as you type. Between the lists is a pile of cards to draw from,
 * until there's a search. Styles: app/styles/ask.css.
 */
export default function FaqSearch({ groups }: { groups: Group[] }) {
  const [text, setText] = useState("");
  const query = words(text)
    .filter((word) => word.length > 1 && !filler.has(word))
    .map(root);

  // The questions that have the most of the words typed.
  const score = (item: FaqItem) => {
    const known = words(`${item.question} ${item.answer} ${item.words}`).map(root);
    return query.filter((typed) => known.some((word) => sameWord(word, typed))).length;
  };
  const best = query.length ? Math.max(...groups.flatMap((group) => group.items.map(score))) : 0;
  const shown = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !query.length || (best && score(item) === best)),
    }))
    .filter((group) => group.items.length);
  const count = shown.reduce((sum, group) => sum + group.items.length, 0);
  const all = groups.reduce((sum, group) => sum + group.items.length, 0);
  const marks = ["?", ...Array.from({ length: all + 1 }, (_, n) => String(n))];

  const hit = (word: string) => query.some((typed) => sameWord(root(words(word)[0]), typed));

  return (
    <>
      <header className="ask-stage night under-bar">
        <h1 className="type-hero">Questions, answered.</h1>
        <GlassWord
          main
          dark
          text={query.length ? String(count) : "?"}
          words={marks}
          floor={0.76}
          tip={9}
          className="ask-glass"
        />
        <div className="ask-desk">
          <search>
            <label htmlFor="faq-search" className="field-label">
              Search the answers
            </label>
            <input
              id="faq-search"
              type="search"
              className="input mt-2"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Cancel, photos, Google"
              autoComplete="off"
              enterKeyHint="search"
            />
            <p role="status" className="mt-2 min-h-[1.6em] pl-[1.375rem]">
              {!query.length ? null : count ? `${count} ${count === 1 ? "answer" : "answers"}` : "Nothing found"}
            </p>
          </search>
          <p className="type-body mt-3">
            Can&rsquo;t find what you&rsquo;re looking for? Call or text{" "}
            <a href={site.phoneHref} className="link whitespace-nowrap">
              {site.phoneDisplay}
            </a>{" "}
            and ask us directly.
          </p>
        </div>
      </header>

      <div className="ask-lists">
        {shown.map((group, i) => (
          <Fragment key={group.id}>
            <section
              aria-labelledby={group.id}
              className="wrap grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
            >
              <div className="lg:sticky lg:top-[calc(var(--header)+2.5rem)] lg:self-start">
                <h2 id={group.id} className="type-2">
                  {group.title}
                </h2>
                {group.more ? (
                  <Button href={group.more.href} variant="outline" className="mt-7 max-lg:hidden">
                    {group.more.label}
                  </Button>
                ) : null}
              </div>
              <div>
                <Faq items={group.items} hit={query.length ? hit : undefined} open={query.length > 0 && count <= 3} />
                {group.more ? (
                  <Button href={group.more.href} variant="outline" className="mt-7 lg:hidden">
                    {group.more.label}
                  </Button>
                ) : null}
              </div>
            </section>
            {i || query.length ? null : <FaqCards items={groups.flatMap((each) => each.items)} />}
          </Fragment>
        ))}

        {query.length ? (
          <div className="wrap">
            <div className="slab p-7 sm:p-12">
              <p className="type-2 [overflow-wrap:anywhere]">
                {count ? "Not what you were asking?" : <>Nothing here about &ldquo;{text.trim()}&rdquo; yet.</>}
              </p>
              <p className="type-lede mt-5 max-w-[46ch] text-quiet">
                Send us the question. We&rsquo;ll reply within {site.replyTime}, usually sooner.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={`/contact/?question=${encodeURIComponent(text.trim())}#request`}>Send my question</Button>
                <Button href={site.smsHref} variant="outline">
                  Text it instead
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}
