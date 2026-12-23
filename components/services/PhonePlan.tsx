"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import LiveSections from "@/components/live/LiveSections";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import { Blade, Hook } from "@/components/tape/Tape";
import { aNoun, type Block } from "@/data/blueprint";
import { useVisitor } from "@/lib/visitor";

const reviews: Block[] = [{ id: "reviews", tag: "Reviews", legend: "", variant: "quotes" }];

export type Note = {
  /** Selector for the part of the page the note is about. */
  part: string;
  /** Roughly how many inches down that is, until it's been measured. */
  at: number;
  text: string;
};

/**
 * What a phone visitor needs, pointed out on a real page: the same preview site as the homepage,
 * with a note level with each part. Styles: .phone-plan in app/styles/services.css.
 */
export default function PhonePlan({ notes }: { notes: Note[] }) {
  const visitor = useVisitor();
  const preset = presetFor(visitor.type);
  const name = visitor.name.trim() || preset.example;
  const page = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // Headlines wrap differently in every business's type, so the notes follow the real layout.
  useEffect(() => {
    const [from, to] = [page.current, list.current];
    if (!from || !to) return;
    const place = () => {
      const top = to.getBoundingClientRect().top;
      notes.forEach((note, i) => {
        const part = from.querySelector(note.part)?.getBoundingClientRect();
        if (part) (to.children[i] as HTMLElement).style.top = `${Math.round(part.top + part.height / 2 - top)}px`;
      });
    };
    const observer = new ResizeObserver(place);
    observer.observe(from);
    notes.forEach((note) => {
      const part = from.querySelector(note.part);
      if (part) observer.observe(part);
    });
    return () => observer.disconnect();
  }, [notes, preset.slug]);

  return (
    <figure className="phone-plan">
      <div ref={page}>
        <div className="phone-plan-window" role="img" aria-label={`${name}: ${aNoun(preset)} website on a phone`}>
          <div className="window-bar" aria-hidden="true">
            <span>{siteDomain(name)}</span>
          </div>
          <div className="lv-screen">
            <LiveSite type={preset.slug} name={visitor.name} town={visitor.town} />
          </div>
          <LiveSections type={preset.slug} town={visitor.town} blocks={reviews} />
        </div>
        <div className="show-tape" aria-hidden="true">
          <Hook />
          <Blade max={24.375} />
        </div>
      </div>
      <ul ref={list} className="phone-plan-notes">
        {notes.map((note) => (
          <li key={note.part} style={{ "--at": note.at } as CSSProperties}>
            {note.text}
          </li>
        ))}
      </ul>
    </figure>
  );
}
