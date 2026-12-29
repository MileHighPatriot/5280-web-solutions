"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/ui/icons";
import { fourpost } from "@/lib/fourpost";

/** Where the handle rests: --split's initial value in app/styles/compare.css. */
const START = 38;

/**
 * Drag (or arrow-key) between a dated contractor site and the kind of site I build, for a company
 * we made up. Both are built in HTML and sized in container units, so they scale with the frame. The
 * split is one number, --split; the first time it's on screen a CSS animation moves it once to show
 * it can (see .compare in app/styles/compare.css). With `driven`, whatever it's in sets --split
 * instead, until someone takes hold of it.
 */
export default function BeforeAfterSlider({
  driven = false,
  bar = "Fourpost Decks & Pavilions",
  before = <BeforeSite />,
  after = <AfterSite />,
  tags = ["Before", "After"],
  label = "Compare the old website with the redesign. Slide left to see more of the redesign.",
}: {
  driven?: boolean;
  /** Two other things to compare: what the bar along the top says, and the two sides. */
  bar?: string;
  before?: ReactNode;
  after?: ReactNode;
  /** What each side is called, in the bottom corners. */
  tags?: [before: string, after: string];
  /** What the slider does, for a screen reader. */
  label?: string;
}) {
  const [split, setSplit] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || driven) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setSeen(true);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [driven]);

  return (
    <div
      ref={frame}
      className="compare"
      data-nudge={(seen && split === null) || undefined}
      style={split === null ? undefined : ({ "--split": split } as CSSProperties)}
    >
      <div className="window-bar" aria-hidden="true">
        <span>{bar}</span>
      </div>
      <div className="@container relative aspect-[4/5] select-none sm:aspect-[16/10]">
        {after}
        <div className="compare-before">
          {before}
        </div>
        <span className="compare-tag left-3.5">{tags[0]}</span>
        <span className="compare-tag right-3.5">{tags[1]}</span>
        <div aria-hidden="true" className="compare-handle">
          <span>
            <ChevronIcon className="h-5 w-5 rotate-90" />
            <ChevronIcon className="-ml-1 h-5 w-5 -rotate-90" />
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={split ?? START}
          onChange={(event) => setSplit(Number(event.target.value))}
          onPointerDown={() => setSplit((value) => value ?? START)}
          aria-label={label}
          className="compare-range"
        />
      </div>
    </div>
  );
}

/**
 * A believable 2009-era contractor site. On phones it does what those sites do:
 * it stays desktop-width, so you only see the left part of the page.
 */
function BeforeSite() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#d6d6d6]">
      <div className="@container h-full w-full max-sm:w-[180%]">
        <div className="relative h-full font-serif text-[#111] [font-size:1.6cqw]">
          <div className="bg-gradient-to-b from-[#3a5fb0] to-[#1d3c85] py-[1.4cqw] text-center">
            <p className="font-bold text-[#ffe14d] [font-size:1.5cqw] [letter-spacing:0.2cqw]">
              ★ WELCOME TO OUR WEBSITE!!! ★
            </p>
            <p className="font-bold text-white [font-size:3.6cqw] [text-shadow:0.2cqw_0.2cqw_0_#000]">
              Fourpost Decks &amp; Pavilions LLC
            </p>
          </div>
          <p className="border-y border-[#888] bg-[#eee] py-[0.6cqw] text-center text-[#1a0dab] underline [font-size:1.35cqw]">
            Home | About Us | Services | Photo Gallery | Links | Guestbook | Contact Us
          </p>
          <div className="grid grid-cols-[1fr_1.4fr] gap-[2cqw] p-[2cqw]">
            <div>
              <p className="font-bold text-[#b00000] [font-size:2.2cqw]">DECK SEASON IS HERE!!!</p>
              <div className="mt-[1cqw] flex aspect-[4/3] items-center justify-center border-[0.3cqw] border-dashed border-[#999] bg-[repeating-linear-gradient(45deg,#c4c4c4,#c4c4c4_1cqw,#b9b9b9_1cqw,#b9b9b9_2cqw)] text-[#666]">
                [image not found]
              </div>
              <p className="mt-[1cqw] text-center italic text-[#555] [font-size:1.3cqw]">One of our decks (2008)</p>
            </div>
            <div className="leading-snug">
              <p className="text-center font-bold text-[#006a00] [font-size:1.9cqw]">*** NOW BUILDING PAVILIONS ***</p>
              <p className="mt-[1.2cqw]">
                We have been proudly serving the community for many years and we pride ourselves on quality and customer
                satisfaction. Please browse our website to learn more about our services and our history. For pricing
                information please call us during business hours. If no one answers please leave a message. Thank you
                for visiting!!
              </p>
              <p className="mt-[1.2cqw] text-[#1a0dab] underline">Click here for more information &gt;&gt;</p>
              <p className="mt-[1.2cqw] text-[#555]">Page last updated: March 2014</p>
            </div>
          </div>
          <p className="absolute inset-x-0 bottom-0 bg-[#bbb] py-[0.8cqw] text-center text-[#333] [font-size:1.2cqw] max-sm:pb-[2.2rem]">
            Best viewed in Internet Explorer at 800x600 · You are visitor #004127 · © 2009
          </p>
        </div>
      </div>
    </div>
  );
}

const pill = "rounded-full px-[2.3cqw] py-[1.15cqw] max-sm:px-[5cqw] max-sm:py-[3cqw]";

/** The redesign: the same company, with its best picture as the whole first screen. */
function AfterSite() {
  return (
    <div
      className={`${fourpost.variable} absolute inset-0 overflow-hidden bg-[#2f3357] [font-family:var(--font-fourpost),sans-serif] text-white [font-size:1.5cqw] max-sm:[font-size:3.9cqw]`}
    >
      {/* Only the one that shows is fetched. */}
      <Image
        src="/made/fourpost-wide.jpg"
        alt=""
        fill
        sizes="98vw"
        className="object-cover max-sm:hidden"
      />
      <Image src="/made/fourpost-tall.jpg" alt="" fill sizes="92vw" className="object-cover sm:hidden" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(26_28_56/0.74),rgb(26_28_56/0.5)_32%,transparent_58%)] max-sm:bg-[linear-gradient(180deg,rgb(26_28_56/0.66),rgb(26_28_56/0.3)_38%,transparent_58%)]" />

      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-[3.4cqw] py-[2.2cqw] font-semibold max-sm:px-[5cqw] max-sm:py-[4.4cqw]">
        <span className="flex items-center gap-[0.9cqw] font-bold tracking-[-0.02em] [font-size:2cqw] max-sm:gap-[2cqw] max-sm:[font-size:5cqw]">
          <svg viewBox="0 0 40 34" className="h-[2cqw] w-auto max-sm:h-[5cqw]" fill="currentColor" aria-hidden="true">
            <path d="M20 0 40 11v5H0v-5zM3 18h5v16H3zM13 18h4v13h-4zM23 18h4v13h-4zM32 18h5v16h-5z" />
          </svg>
          Fourpost
        </span>
        <span className="flex items-center gap-[2.6cqw]">
          <span className="max-sm:hidden">Decks</span>
          <span className="max-sm:hidden">Pavilions</span>
          <span className="max-sm:hidden">Past jobs</span>
          <span className="max-sm:hidden">About us</span>
          <span className="sm:hidden">Menu</span>
        </span>
      </div>

      <p className="absolute top-[13.5cqw] left-[3.4cqw] w-[44cqw] leading-[0.9] font-bold tracking-[-0.045em] [font-size:7.8cqw] max-sm:top-[17cqw] max-sm:left-[5cqw] max-sm:w-[84cqw] max-sm:[font-size:13.6cqw]">
        Your yard is missing a room.
      </p>
      <p className="absolute top-[37.5cqw] left-[3.4cqw] w-[31cqw] leading-snug font-medium [font-size:1.75cqw] max-sm:hidden">
        Decks and pavilions, designed and built around Littleton.
      </p>
      <div className="absolute top-[44.5cqw] left-[3.4cqw] flex gap-[1cqw] font-bold max-sm:inset-x-[5cqw] max-sm:top-auto max-sm:bottom-[3.6rem] max-sm:gap-[2.6cqw]">
        <span className={`${pill} bg-[#f0935a] text-[#20213d] max-sm:flex-1 max-sm:text-center`}>Get an estimate</span>
        <span className={`${pill} bg-white text-[#20213d] max-sm:flex-1 max-sm:text-center`}>Call us</span>
      </div>
    </div>
  );
}
