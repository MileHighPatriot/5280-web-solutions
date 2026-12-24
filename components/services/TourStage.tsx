"use client";

import { type CSSProperties, type FocusEvent, useEffect, useRef, useState } from "react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import LiveSections from "@/components/live/LiveSections";
import LiveSite, { presetFor } from "@/components/live/LiveSite";
import Sides from "@/components/stage/Sides";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";
import { aNoun, type Block } from "@/data/blueprint";
import { runTour } from "@/lib/tour";
import { useVisitor } from "@/lib/visitor";

const reviews: Block[] = [{ id: "reviews", tag: "Reviews", legend: "", variant: "quotes" }];

/** The page in the pieces it's built from, top to bottom, and what the ones that matter most are for. */
const pieces: { id: string; note?: string }[] = [
  { id: "menu" },
  { id: "headline", note: "What you do" },
  { id: "line", note: "Where you work" },
  { id: "buttons", note: "A big button" },
  { id: "picture" },
  { id: "reviews", note: "What people say about you" },
  { id: "foot" },
];

const care = ["Hosting", "Domain", "Uptime", "Edits"];

/** Where the page is cut, as shares of its height. */
function cutsOf(page: HTMLElement) {
  const edge = (selector: string) => {
    let el = page.querySelector<HTMLElement>(selector);
    const high = el?.offsetHeight ?? 0;
    let top = 0;
    for (; el && el !== page; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
    return { top, end: top + high };
  };
  const all = page.offsetHeight;
  const [menu, head, line, buttons, art, foot] = [
    ".lv-nav",
    ".lv-h",
    ".lv-sub",
    ".lv-btns",
    ".lv-hero",
    ".lv-foot",
  ].map(edge);
  if (!all || !head.top) return null;
  const drop = Math.min(all * 0.016, (art.end - buttons.end) / 2);
  return [0, menu.end, (head.end + line.top) / 2, (line.end + buttons.top) / 2, buttons.end + drop, art.end, foot.top, all].map(
    (cut) => cut / all,
  );
}

/** The studio beside the words on the services page, and everything in it. */
export default function TourStage() {
  const visitor = useVisitor();
  const preset = presetFor(visitor.type);
  const name = visitor.name.trim() || preset.example;
  const search = preset.search ?? `${preset.noun} near me`;
  const stage = useRef<HTMLDivElement>(null);
  const whole = useRef<HTMLDivElement>(null);
  const [cuts, setCuts] = useState<number[] | null>(null);

  // Every business has its own typeface and its own headline, so cut the page where its parts really end.
  useEffect(() => {
    const page = whole.current!;
    const measure = () => {
      const next = cutsOf(page);
      setCuts((now) => (next && now && next.every((cut, i) => Math.abs(cut - now[i]) < 0.0005) ? now : next));
    };
    const observer = new ResizeObserver(measure);
    for (const el of [page, ...page.querySelectorAll(".lv-h, .lv-sub, .lv-btns, .lv-sec")]) observer.observe(el);
    return () => observer.disconnect();
  }, [preset.slug]);

  useEffect(() => runTour(stage.current!), []);

  const page = (art: boolean) => (
    <>
      <div className="lv-screen">
        <LiveSite type={preset.slug} name={visitor.name} town={visitor.town} art={art} />
      </div>
      <LiveSections type={preset.slug} town={visitor.town} blocks={reviews} />
    </>
  );

  return (
    <div ref={stage} className="tour-stage">
      <div className="tour-lights" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="tour-ground" aria-hidden="true">
        <div className="tour-map">
          <canvas width={1} height={1} />
          <i />
        </div>
      </div>
      <div className="tour-world">
        {care.map((label, i) => (
          <div key={label} className="tour-care solid" style={{ "--i": i } as CSSProperties} aria-hidden="true">
            <Sides />
            <span>{label}</span>
          </div>
        ))}

        <div className="tour-phone solid" role="img" aria-label={`Example: ${name}, ${aNoun(preset)} website on a phone`}>
          <Sides />
          <div className="tour-screen" aria-hidden="true">
            <div ref={whole} className="tour-page" data-cut={cuts ? "" : undefined}>
              {page(true)}
            </div>
          </div>
          <div className="tour-pieces" aria-hidden="true">
            {cuts?.length
              ? pieces.map(({ id, note }, i) => {
                const share = cuts[i + 1] - cuts[i];
                return (
                  <div
                    key={id}
                    className="tour-piece"
                    data-live={preset.slug}
                    style={{ top: `${cuts[i] * 100}%`, height: `${share * 100}%` }}
                  >
                    <div className="tour-cut">
                      <div
                        className="tour-page"
                        style={{ height: `${100 / share}%`, top: `${(-cuts[i] / share) * 100}%` }}
                      >
                        {page(id === "picture")}
                      </div>
                    </div>
                    {note ? <p className="tour-note">{note}</p> : null}
                  </div>
                );
                })
              : null}
          </div>
        </div>

        <div className="tour-window solid" onFocus={showRedesign}>
          <Sides />
          <BeforeAfterSlider driven />
        </div>

        <div className="tour-pin" aria-hidden="true">
          <i />
          <span>
            <PinIcon className="h-[1.15em] w-[1.15em]" />
            {name}
          </span>
        </div>

        <div
          className="tour-listing day"
          role="img"
          aria-label={`Example: ${name} on the map when someone searches for “${search}”`}
        >
          <p className="tour-search">{search}</p>
          <div className="tour-found">
            <p className="type-3">{name}</p>
            <p className="first-letter:uppercase">
              {preset.noun} in {visitor.town}
            </p>
            <p>Open until 6pm</p>
            <p className="tour-actions">
              <span>
                <PhoneIcon className="h-[1.15em] w-[1.15em]" />
                Call
              </span>
              <span>Directions</span>
              <span>Website</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Whoever gets to the slider by keyboard sees it, wherever they were on the page. */
function showRedesign(event: FocusEvent<HTMLElement>) {
  if (event.target.matches(":focus-visible")) document.getElementById("redesigns")?.scrollIntoView({ block: "center" });
}
