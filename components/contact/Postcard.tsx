"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Sides from "@/components/stage/Sides";
import TurnButtons from "@/components/stage/TurnButtons";
import { site } from "@/data/site";
import { addMover, ease, followPointer, hasMouse, isCalm, mix, pointer } from "@/lib/motion";
import { createTurn } from "@/lib/turn";

const blank = { name: "", business: "", phone: "", email: "", reply_by: "", message: "" };

/** How big the letters can be with the name on lines that fit, in hundredths of the card's width. */
function letters(name: string) {
  for (let size = 14; size > 6; size -= 0.5) {
    const room = 88 / (size * 0.74);
    let lines = 1;
    let used = 0;
    for (const { length } of name.split(" ")) {
      if (used && used + 1 + length > room) [lines, used] = [lines + 1, 0];
      used += length + (used ? 1 : 0);
      if (length > room) lines = Infinity;
    }
    if (lines * size <= 33) return size;
  }
  return 6;
}

/**
 * The message they're writing, as a postcard. The business name goes in big letters on the picture side,
 * and everything else on the back, so it turns over to whichever they're filling in. Drag it to turn it
 * over yourself. When the form's sent it gets its postmark and goes. It only shows what's in the form:
 * nothing is kept. Styles: app/styles/postcard.css.
 */
export default function Postcard({ form }: { /** The id of whatever has the form in it. */ form: string }) {
  const [note, setNote] = useState(blank);
  const [sent, setSent] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = isCalm();
    const leans = !calm && hasMouse();
    const lean = { x: 0, y: 0 };
    /** Half turns. The picture is on the even ones. */
    let side = 0;
    const hold = createTurn(root.current!.querySelector<HTMLElement>(".postcard-hold")!, {
      root: root.current!,
      every: 180,
      most: [180, 16],
      pull: 0.42,
      rests: (at) => (side = at),
    });
    if (leans) followPointer();
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      if (leans) {
        lean.x = mix(lean.x, pointer.x, ease(dt, 4.5));
        lean.y = mix(lean.y, pointer.y, ease(dt, 4.5));
      }
      const half = (hold.x * Math.PI) / 180;
      // It lifts off the page while it's on its edge.
      const up = Math.abs(Math.sin(half));
      const rest = calm ? 0 : 1;
      card.current!.style.transform = `translate3d(0, ${(up * -8).toFixed(1)}px, ${(up * 48).toFixed(1)}px) rotateX(${(rest * 7 - lean.y * 4 - hold.y).toFixed(2)}deg) rotateY(${(hold.x - rest * 12 + lean.x * 6).toFixed(2)}deg) rotateZ(${(rest * Math.cos(half) * -2.5).toFixed(2)}deg)`;
      return more || (leans && Math.abs(lean.x - pointer.x) + Math.abs(lean.y - pointer.y) > 0.003);
    });

    const section = document.getElementById(form)!;
    const read = () => {
      const fields = section.querySelector("form");
      if (!fields) return;
      const now = new FormData(fields);
      const get = (name: string) => String(now.get(name) ?? "").trim();
      setNote({
        name: get("name"),
        business: get("business").replace(/\s+/g, " "),
        phone: get("phone"),
        email: get("email"),
        reply_by: get("reply_by"),
        message: get("message"),
      });
    };
    const write = (event: Event) => {
      read();
      setSent(false);
      const picture = (event.target as HTMLInputElement).name === "business";
      if (picture !== (side % 2 === 0)) hold.go((side % 2 ? side - 1 : side + 1) * 180);
    };
    const send = () => {
      if (side % 2 === 0) hold.go((side + 1) * 180);
      setSent(true);
    };
    const off = new AbortController();
    const { signal } = off;
    section.addEventListener("input", write, { signal });
    section.addEventListener("focusout", read, { signal });
    section.addEventListener("sent", send, { signal });
    // The browser may have kept what was typed before, and links here can fill things in.
    const first = setTimeout(read, 300);
    return () => {
      off.abort();
      clearTimeout(first);
      stop();
      hold.remove();
    };
  }, [form]);

  const from = note.business || "the Front Range";
  const signed = [note.name, note.business].filter(Boolean).join(", ");
  const reach = [note.phone, note.email].filter(Boolean).join(" · ");

  return (
    <div ref={root} className="postcard" data-sent={sent ? "" : undefined}>
      <div className="postcard-place">
        <p className="postcard-gone type-body">{sent ? `On its way to ${site.founder.split(" ")[0]}.` : null}</p>
        <div className="postcard-hold" aria-hidden="true">
          <div ref={card} className="postcard-card solid">
            <Sides />
            <div className="postcard-front">
              <Image src="/contact/flatirons.jpg" alt="" width={1440} height={960} sizes="(min-width: 64rem) 32vw, 90vw" />
              <p>
                <span>Hello from</span>
                <span style={{ fontSize: `${letters(from)}cqw` }}>{from}</span>
              </p>
            </div>
            <div className="postcard-back day">
              <div className="postcard-note">
                <p>Hi {site.founder.split(" ")[0]},</p>
                <p data-empty={note.message ? undefined : ""}>{note.message}</p>
                <p data-empty={signed ? undefined : ""}>{signed}</p>
                <p>
                  {note.reply_by ? `${note.reply_by} me back${reach ? ": " : "."}` : ""}
                  {reach}
                </p>
              </div>
              <div className="postcard-to">
                <span className="postcard-stamp">
                  <i>{site.shortName}</i>
                </span>
                <svg className="postcard-mark" viewBox="0 0 150 60" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="30" cy="30" r="26" />
                  <circle cx="30" cy="30" r="17" />
                  <path d="M60 14c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0M60 25c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0M60 36c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0M60 47c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0" />
                </svg>
                <p>{site.founder}</p>
                <p>{site.name}</p>
                <p>{site.region}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TurnButtons what="A postcard of your message" labels={["Turn it over", "Turn it over the other way"]} />
    </div>
  );
}
