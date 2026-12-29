"use client";

import { type KeyboardEvent, type ReactNode } from "react";
import { ChevronIcon } from "@/components/ui/icons";

const turn = (from: HTMLElement, way: 1 | -1) => from.dispatchEvent(new CustomEvent("turn", { bubbles: true, detail: way }));

/**
 * Says that something can be turned by hand, and turns it for anyone who isn't dragging. They're only
 * there while there's something to turn: lib/turn.ts shows them, and listens for them. Put them inside
 * whatever it's told is the root. Styles: app/styles/turn.css.
 */
export default function TurnButtons({
  what,
  hint = "Drag to turn",
  labels = ["Turn left", "Turn right"],
  children,
  className = "",
}: {
  /** "Turn the letters", for a screen reader. */
  what: string;
  hint?: string;
  /** What the two buttons do, if it isn't that. */
  labels?: [left: string, right: string];
  /** Another button, after these. */
  children?: ReactNode;
  className?: string;
}) {
  function arrows(event: KeyboardEvent<HTMLElement>) {
    const way = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!way) return;
    event.preventDefault();
    turn(event.currentTarget, way);
  }
  return (
    <div role="group" aria-label={what} data-turner className={`turner ${className}`} onKeyDown={arrows}>
      <button type="button" aria-label={labels[0]} onClick={(event) => turn(event.currentTarget, -1)}>
        <ChevronIcon className="h-5 w-5 rotate-90" />
      </button>
      <span aria-hidden="true">{hint}</span>
      <button type="button" aria-label={labels[1]} onClick={(event) => turn(event.currentTarget, 1)}>
        <ChevronIcon className="h-5 w-5 -rotate-90" />
      </button>
      {children}
    </div>
  );
}
