"use client";

import { useSyncExternalStore } from "react";
import { type Block, type BlockVariant, type BlueprintPreset, blocksFor } from "@/data/blueprint";

/**
 * The plan laid out on /blueprint/, in units of 16 pixels. The desktop screen it's for is 1280 pixels
 * wide, so the page is 80 units across, and every section sits on a whole one. Sections never
 * overlap: each one slides up until it meets the one above it.
 */
export type Rect = { x: number; y: number; w: number; h: number };
export type Rects = Record<string, Rect>;
export type Plan = {
  /** Section ids in the order they were added, so keyboard focus never jumps when one moves. */
  ids: string[];
  rects: Rects;
  /** Dragged or resized by hand. Until then the sections keep themselves in two neat columns. */
  moved: boolean;
};

export const SHEET = 80;
const EDGE = 2;
const GAP = 2;
const FULL = SHEET - 2 * EDGE;
const HALF = (FULL - GAP) / 2;

/** Every site has these three. The menu and hero stay on top, and the footer stays under the rest. */
export const menuRect: Rect = { x: EDGE, y: EDGE, w: FULL, h: 6 };
export const heroRect: Rect = { x: EDGE, y: 10, w: FULL, h: 21 };
const START = heroRect.y + heroRect.h + GAP;
const FOOTER = 6;

const heights: Record<BlockVariant, number> = {
  rows: 16,
  cards: 16,
  media: 16,
  bars: 15,
  chips: 15,
  form: 15,
  gallery: 18,
  slots: 15,
  map: 17,
  quotes: 16,
  faq: 16,
  email: 14,
  team: 17,
  callout: 14,
  products: 19,
  social: 17,
  stats: 16,
  steps: 15,
  logos: 14,
  compare: 17,
  chat: 16,
  banner: 14,
  calendar: 20,
  split: 17,
};

const bottom = (rect: Rect) => rect.y + rect.h;
const apart = (a: Rect, b: Rect) => a.x >= b.x + b.w || b.x >= a.x + a.w;
const byTop = (rects: Rects) => Object.keys(rects).sort((a, b) => rects[a].y - rects[b].y || rects[a].x - rects[b].x);

/** Slides every section up as far as it will go, taking them in the order given. */
function settle(rects: Rects, order = byTop(rects)): Rects {
  const settled: Rects = {};
  for (const id of order) {
    const over = Object.values(settled).filter((other) => !apart(other, rects[id]));
    settled[id] = { ...rects[id], y: Math.max(START, ...over.map((other) => bottom(other) + GAP)) };
  }
  return settled;
}

/** Two columns in the order given. A last one on its own gets the whole width. */
export function tidy(ids: string[], blocks: Map<string, Block>): Rects {
  const rects: Rects = {};
  let y = START;
  for (let i = 0; i < ids.length; i += 2) {
    const row = ids.slice(i, i + 2);
    const h = Math.max(...row.map((id) => heights[blocks.get(id)!.variant]));
    row.forEach((id, column) => {
      rects[id] = { x: EDGE + column * (HALF + GAP), y, w: row.length > 1 ? HALF : FULL, h };
    });
    y += h + GAP;
  }
  return rects;
}

/** Where everything lands if a section is let go here. It trades places once it's halfway past another. */
export function dropAt(rects: Rects, id: string, rect: Rect): Rects {
  const { [id]: from, ...others } = rects;
  const edge = rect.y > from.y ? bottom(rect) : rect.y;
  const order = byTop(others);
  order.splice(order.filter((other) => others[other].y + others[other].h / 2 < edge).length, 0, id);
  return settle({ ...others, [id]: rect }, order);
}

export const resize = (rects: Rects, id: string, rect: Rect) => settle({ ...rects, [id]: rect });

/** One place up or down past whatever is over or under it. */
export function hop(rects: Rects, id: string, direction: -1 | 1): Rects {
  const order = byTop(rects);
  const near = order.filter((other) => other !== id && !apart(rects[other], rects[id]));
  const past =
    direction < 0
      ? near.findLast((other) => rects[other].y < rects[id].y)
      : near.find((other) => rects[other].y > rects[id].y);
  if (!past) return rects;
  const next = order.filter((other) => other !== id);
  next.splice(next.indexOf(past) + (direction > 0 ? 1 : 0), 0, id);
  return settle(rects, next);
}

/** The sections as a visitor would read them: rows from the top, each from left to right. */
export function rowsOf(rects: Rects): string[][] {
  const rows: string[][] = [];
  for (const id of byTop(rects)) {
    const row = rows.at(-1);
    const middle = rects[id].y + rects[id].h / 2;
    if (row?.every((other) => apart(rects[other], rects[id]) && middle < bottom(rects[other]))) row.push(id);
    else rows.push([id]);
  }
  return rows.map((row) => row.sort((a, b) => rects[a].x - rects[b].x));
}

/** The footer sits right under the lowest section. */
export const footerRect = (rects: Rects): Rect => ({
  x: EDGE,
  y: Math.max(START, ...Object.values(rects).map((rect) => bottom(rect) + GAP)),
  w: FULL,
  h: FOOTER,
});

export const sheetHeight = (rects: Rects) => bottom(footerRect(rects)) + EDGE;

export function addTo(plan: Plan, id: string, blocks: Map<string, Block>): Plan {
  const ids = [...plan.ids, id];
  if (!plan.moved) return { ids, rects: tidy([...rowsOf(plan.rects).flat(), id], blocks), moved: false };
  // The column with room higher up, at the height this kind of section starts out.
  const spots = [EDGE, EDGE + HALF + GAP].map((x) => {
    const rect = { x, y: sheetHeight(plan.rects), w: HALF, h: heights[blocks.get(id)!.variant] };
    return settle({ ...plan.rects, [id]: rect });
  });
  return { ids, rects: spots[1][id].y < spots[0][id].y ? spots[1] : spots[0], moved: true };
}

export function removeFrom(plan: Plan, id: string, blocks: Map<string, Block>): Plan {
  const rects = { ...plan.rects };
  delete rects[id];
  return {
    ids: plan.ids.filter((other) => other !== id),
    rects: plan.moved ? settle(rects) : tidy(rowsOf(rects).flat(), blocks),
    moved: plan.moved,
  };
}

export const planOf = (ids: string[], blocks: Map<string, Block>): Plan => ({
  ids,
  rects: tidy(ids, blocks),
  moved: false,
});

const starters = new Map<string, Plan>();

/** What each kind of business starts with. */
export function starterPlan(preset: BlueprintPreset): Plan {
  let plan = starters.get(preset.slug);
  if (!plan) {
    plan = planOf(preset.defaults, new Map(blocksFor(preset).map((block) => [block.id, block])));
    starters.set(preset.slug, plan);
  }
  return plan;
}

/* Plans are kept for this browser tab, one for each kind of business, like the visitor's name is
   (lib/visitor.ts). So "Change it" on the report form comes back to the plan they made. */
const KEY = "5280-plans";
const none: Record<string, Plan> = {};
let current = none;
let loaded = false;
const listeners = new Set<() => void>();

function read() {
  if (loaded) return current;
  loaded = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (saved && typeof saved === "object") current = saved;
  } catch {
    // Storage blocked: start from the defaults.
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Leave out the plan to go back to the starter. */
export function savePlan(slug: string, plan?: Plan) {
  const plans = { ...read() };
  if (plan) plans[slug] = plan;
  else delete plans[slug];
  current = plans;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Storage blocked: it still works until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

export const usePlans = () => useSyncExternalStore(subscribe, read, () => none);
