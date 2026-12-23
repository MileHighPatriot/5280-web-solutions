"use client";

import { type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode, useRef } from "react";
import Sketch, { FooterDrawing, HeroDrawing, MenuDrawing } from "@/components/blueprint/Sketch";
import { CloseIcon } from "@/components/ui/icons";
import type { Block, BlueprintPreset } from "@/data/blueprint";
import {
  dropAt,
  footerRect,
  heroRect,
  hop,
  menuRect,
  type Rect,
  type Rects,
  resize,
  SHEET,
  sheetHeight,
} from "@/lib/plan";

export type Held = { id: string; mode: "move" | "size"; grabX: number; grabY: number; start: Rect; rect: Rect };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const place = ({ x, y, w, h }: Rect) => ({ "--left": x, "--top": y, "--wide": w, "--high": h }) as CSSProperties;

/** Where things land if the section in hand is let go now. */
export const landing = (rects: Rects, held: Held | null) =>
  held ? (held.mode === "move" ? dropAt : resize)(rects, held.id, held.rect) : rects;

/**
 * The plan as loose sheets you can rearrange, on tablets and up. Drag a section to move it (on a
 * touch screen by its title, so a finger anywhere else still scrolls the page), drag its corner to
 * resize it, or do both from the keyboard.
 */
export default function Board({
  ids,
  rects,
  blocks,
  numbers,
  preset,
  name,
  town,
  held,
  delays,
  onHold,
  onPlace,
  onRemove,
}: {
  ids: string[];
  rects: Rects;
  blocks: Map<string, Block>;
  numbers: Map<string, number>;
  preset: BlueprintPreset;
  name: string;
  town: string;
  held: Held | null;
  /** When the whole plan has just been laid out, how long each section waits its turn. */
  delays: Map<string, number>;
  onHold: (held: Held | null) => void;
  /** A section was put somewhere new. */
  onPlace: (rects: Rects, id: string) => void;
  onRemove: (id: string) => void;
}) {
  const board = useRef<HTMLDivElement>(null);
  const shown = landing(rects, held);
  const height = Math.max(sheetHeight(shown), held ? held.rect.y + held.rect.h + 2 : 0);

  function grab(event: PointerEvent<HTMLElement>, id: string) {
    const target = event.target as HTMLElement;
    const mode = target.closest(".bp-corner") ? "size" : "move";
    if (event.button !== 0 || target.closest("button")) return;
    if (event.pointerType === "touch" && mode === "move" && !target.closest(".bp-title")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    onHold({ id, mode, grabX: event.pageX, grabY: event.pageY, start: rects[id], rect: rects[id] });
  }

  function drag(event: PointerEvent<HTMLElement>) {
    if (!held || !board.current) return;
    const unit = board.current.clientWidth / SHEET;
    const dx = Math.round((event.pageX - held.grabX) / unit);
    const dy = Math.round((event.pageY - held.grabY) / unit);
    const { x, y, w, h } = held.start;
    const rect =
      held.mode === "move"
        ? { x: clamp(x + dx, 0, SHEET - w), y: Math.max(heroRect.y, y + dy), w, h }
        : { x, y, w: clamp(w + dx, 18, SHEET - x), h: Math.max(12, h + dy) };
    if (rect.x !== held.rect.x || rect.y !== held.rect.y || rect.w !== held.rect.w || rect.h !== held.rect.h) {
      onHold({ ...held, rect });
    }
  }

  function letGo() {
    if (!held) return;
    onHold(null);
    if (held.rect !== held.start) onPlace(shown, held.id);
  }

  function onKey(event: KeyboardEvent<HTMLElement>, id: string) {
    if (event.key === "Escape" && held) return onHold(null);
    if (event.target !== event.currentTarget) return;
    if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      return onRemove(id);
    }
    const arrows: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    if (!arrows[event.key]) return;
    event.preventDefault();
    const [dx, dy] = arrows[event.key];
    const { x, y, w, h } = rects[id];
    if (event.shiftKey) {
      const rect = { x, y, w: clamp(w + dx, 18, SHEET - x), h: Math.max(12, h + dy) };
      return onPlace(resize(rects, id, rect), id);
    }
    if (dy) return onPlace(hop(rects, id, dy < 0 ? -1 : 1), id);
    onPlace(dropAt(rects, id, { x: clamp(x + dx, 0, SHEET - w), y, w, h }), id);
  }

  return (
    <div ref={board} className="bp-board" style={{ "--tall": height } as CSSProperties}>
      <Fixed rect={menuRect}>
        <MenuDrawing name={name} preset={preset} />
      </Fixed>
      <Fixed rect={heroRect}>
        <HeroDrawing preset={preset} town={town} />
      </Fixed>
      {held?.mode === "move" ? <span className="bp-landing" style={place(shown[held.id])} /> : null}
      {ids.map((id) => {
        const block = blocks.get(id)!;
        const inHand = held?.id === id;
        return (
          <div
            key={id}
            role="group"
            aria-roledescription="movable section"
            aria-label={`Section ${numbers.get(id)}: ${block.tag}`}
            aria-describedby="bp-keys"
            tabIndex={0}
            className="bp-part"
            data-part={id}
            data-held={inHand ? held.mode : undefined}
            style={{
              ...place(inHand && held.mode === "move" ? held.rect : shown[id]),
              animationDelay: `${delays.get(id) ?? 0}ms`,
            }}
            onPointerDown={(event) => grab(event, id)}
            onPointerMove={drag}
            onPointerUp={letGo}
            onPointerCancel={() => onHold(null)}
            onKeyDown={(event) => onKey(event, id)}
          >
            <p className="bp-title">
              <span className="bp-num">{numbers.get(id)}</span>
              <span>{block.tag}</span>
            </p>
            <p className="bp-legend">{block.legend}</p>
            <div className="bp-sketch" aria-hidden="true">
              <Sketch block={block} />
            </div>
            <button type="button" aria-label={`Remove ${block.tag}`} className="bp-x" onClick={() => onRemove(id)}>
              <CloseIcon className="h-4 w-4" />
            </button>
            <span className="bp-corner" aria-hidden="true" />
          </div>
        );
      })}
      <Fixed rect={footerRect(shown)}>
        <FooterDrawing />
      </Fixed>
    </div>
  );
}

function Fixed({ rect, children }: { rect: Rect; children: ReactNode }) {
  return (
    <div className="bp-fixed" style={place(rect)}>
      {children}
    </div>
  );
}
