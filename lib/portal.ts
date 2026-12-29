/**
 * Going through a card into the page behind it, and back out again.
 *
 * Anything marked data-portal="a-name" is a way through. Follow a link in it and the next page opens inside
 * its outline, which grows to fill the screen. The Back button does the same in reverse: the page draws in to
 * the card it came from, at the same place on the page. The browser draws it all (the view transition rules at
 * the end of app/globals.css); this only tells it where the card was.
 *
 * React animates a new page by itself, so going in only needs the marks made in time. It never animates Back,
 * so that one is started here. Without view transitions, or with less motion, pages change as usual.
 */

type Box = { top: number; left: number; right: number; bottom: number; round: number };
/** Kept with the page in the browser's history. */
type Mark = { key: string; to: string; y: number; box: Box; w: number; h: number };

const root = () => document.documentElement;
const works = () => "startViewTransition" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches;
/** The longest anyone waits for the page they came from, in milliseconds. */
const PATIENCE = 700;

let path = "";
let named: HTMLElement[] = [];
let pending: { mark: Mark; hash: string } | null = null;
let arrive: (() => void) | null = null;
let clearing: ReturnType<typeof setTimeout> | undefined;
let passing = false;

const at = (key: string) => document.querySelector<HTMLElement>(`[data-portal="${CSS.escape(key)}"]`);

function boxOf(card: HTMLElement): Box {
  const { top, left, right, bottom } = card.getBoundingClientRect();
  const wide = card.offsetWidth || 1;
  const round = (parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0) * ((right - left) / wide);
  return { top, left, right: innerWidth - right, bottom: innerHeight - bottom, round };
}

function outline(box: Box) {
  const { style } = root();
  for (const side of ["top", "left", "right", "bottom", "round"] as const)
    style.setProperty(`--portal-${side}`, `${box[side].toFixed(1)}px`);
}

function name(el: HTMLElement | null | undefined, as: string) {
  if (!el) return;
  el.style.viewTransitionName = as;
  named.push(el);
}

function forget() {
  named.forEach((el) => (el.style.viewTransitionName = ""));
  named = [];
}

function clear() {
  clearTimeout(clearing);
  forget();
  pending = null;
  delete root().dataset.portal;
}

/** The heading a card and its page share, if they do. */
const headingAt = (hash: string) => (hash ? document.querySelector<HTMLElement>(`#${CSS.escape(hash)} h2`) : null);

function onClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href]");
  if (!link) return;
  clear();
  // The words beside a picture go through the picture.
  const card =
    link.closest<HTMLElement>("[data-portal]") ??
    [...(link.closest("li")?.querySelectorAll<HTMLAnchorElement>("a[data-portal]") ?? [])].find((a) => a.pathname === link.pathname);
  if (!card || link.closest("[data-wait]") || link.target || link.origin !== location.origin || link.pathname === location.pathname || !works()) return;
  const box = boxOf(card);
  const mark: Mark = { key: card.dataset.portal!, to: link.pathname, y: scrollY, box, w: innerWidth, h: innerHeight };
  pending = { mark, hash: link.hash.slice(1) };
  outline(box);
  name(card, "portal");
  name(card.querySelector<HTMLElement>("[data-portal-title]"), "portal-title");
  root().dataset.portal = "in";
  // Back puts the page where it was by itself, once the page being left has had its picture taken.
  history.replaceState({ ...history.state, portal: mark }, "");
  history.scrollRestoration = "manual";
}

/** Called as each new page is put in place, before it's seen. */
export function arrived(now: string) {
  const before = path;
  path = now;
  arrive?.();
  arrive = null;
  if (!before || before === now) return;
  history.scrollRestoration = "auto";
  if (!pending) return;
  forget();
  if (pending.mark.to === now || pending.mark.to === `${now}/`) name(headingAt(pending.hash), "portal-title");
  pending = null;
  clearing = setTimeout(clear, 900);
}

/** Puts the page where it was, and keeps it there while the last of it finds its size, unless someone moves it. */
function settle(mark: Mark) {
  const put = () => scrollTo({ top: mark.y, behavior: "instant" });
  put();
  const sizes = new ResizeObserver(put);
  sizes.observe(document.querySelector("main")!);
  const ways = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
  const leave = () => {
    clearTimeout(done);
    sizes.disconnect();
    ways.forEach((way) => removeEventListener(way, leave, true));
  };
  const done = setTimeout(leave, 900);
  ways.forEach((way) => addEventListener(way, leave, { capture: true, passive: true }));
  history.scrollRestoration = "auto";
  const state = { ...history.state };
  delete state.portal;
  history.replaceState(state, "");
}

function onBack(event: PopStateEvent) {
  if (passing) return;
  const mark: Mark | undefined = event.state?.portal;
  if (!mark) return clear();
  const there = new Promise<boolean>((done) => {
    arrive = () => done(true);
    setTimeout(() => done(false), PATIENCE);
  });
  const from = path.replace(/\/?$/, "/");
  // A swipe back has already been drawn by the browser.
  if (!works() || event.hasUAVisualTransition || from !== mark.to) {
    there.then(() => settle(mark));
    return;
  }

  event.stopImmediatePropagation();
  clear();
  const same = mark.w === innerWidth && mark.h === innerHeight;
  outline(mark.box);
  const hash = [...document.querySelectorAll<HTMLElement>("main section[id]")].find((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top < innerHeight * 0.6 && bottom > innerHeight * 0.4;
  })?.id;
  const title = mark.key.endsWith(`/${hash}`) ? headingAt(hash!) : null;
  name(title, "portal-title");
  root().dataset.portal = "out";
  const change = document.startViewTransition(async () => {
    passing = true;
    dispatchEvent(new PopStateEvent("popstate", { state: event.state }));
    passing = false;
    await there;
    settle(mark);
    forget();
    const card = at(mark.key);
    if (card && !same) outline(boxOf(card));
    if (title) name(card?.querySelector<HTMLElement>("[data-portal-title]"), "portal-title");
  });
  change.ready.catch(() => {});
  change.finished.catch(() => {}).then(() => root().dataset.portal === "out" && clear());
}

/** Starts listening. Returns a function that stops. */
export function openPortals() {
  // Came back from another site, or reloaded, to a page left through a card.
  const mark: Mark | undefined = history.state?.portal;
  if (mark && history.scrollRestoration === "manual") settle(mark);
  addEventListener("click", onClick, true);
  addEventListener("popstate", onBack, true);
  return () => {
    removeEventListener("click", onClick, true);
    removeEventListener("popstate", onBack, true);
    clear();
  };
}
