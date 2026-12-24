import { addMover, ease, followPointer, hasMouse, isCalm, mix, pointer, smooth, wake } from "@/lib/motion";

/**
 * The top of the website planner (components/blueprint/Builder.tsx). The plan hangs in the air beside
 * the words, every section over its place on the page. Scroll, and it turns to face you and comes
 * down on the desk as the plan you can edit. On a phone, or with less motion, a small copy stays up
 * there instead (.bp-model). Styles: app/styles/blueprint.css.
 */

/** How it hangs, in degrees: leaning back, and turned. */
const TILT = 52;
const SPIN = -27;
const rad = Math.PI / 180;
/** About how far over the page the highest section hangs (--lift, in components/blueprint/Board.tsx), and over the copy. */
const LIFT = 190;
const COPY_LIFT = 0.6;
/** How long a new plan takes to land, in milliseconds. */
const LANDING = 2600;

export function runAloft(root: HTMLElement) {
  const slot = root.querySelector<HTMLElement>(".bp-slot")!;
  const desk = root.querySelector<HTMLElement>(".bp-stage")!;
  const copy = slot.querySelector<HTMLElement>(".bp-model");
  const sheet = copy ?? root.querySelector<HTMLElement>(".bp-window")!;
  /** The box it's in is what gives it depth. Safari's engine draws the layers in the corner if the sheet does that itself. */
  const frame = copy ? slot : desk;
  const calm = isCalm();

  /** Where its middle is up there and down on the desk, from the top left of the page. */
  let up = [0, 0];
  let down = [0, 0];
  /** And down on the desk, from the top left of its box. */
  let middle = [0, 0];
  /** How far you've scrolled when it lands, and how big it can be up there. */
  let landed = 1;
  let room = 1;

  function measure() {
    const [a, b] = [slot.getBoundingClientRect(), desk.getBoundingClientRect()];
    const [w, h] = [sheet.offsetWidth, sheet.offsetHeight];
    const [cos, sin] = [Math.cos(SPIN * rad), Math.abs(Math.sin(SPIN * rad))];
    const [wide, tall] = [w * cos + h * sin, (w * sin + h * cos) * Math.cos(TILT * rad)];
    const over = LIFT * (copy ? COPY_LIFT : 1) * Math.sin(TILT * rad);
    // What's nearest to you is drawn larger than this, so leave some room at the sides.
    room = Math.min((a.width * 0.87) / wide, (a.height * 0.96) / (tall + over));
    up = [a.left + a.width / 2, a.top + scrollY + (a.height + over * room) / 2];
    down = [b.left + b.width / 2, b.top + scrollY + h / 2];
    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    landed = Math.max(1, copy ? a.bottom + scrollY : b.top + scrollY - header - 84);
    // The copy stays in its place, so all it has to do is make room over it.
    if (copy) down = [up[0], up[1] - (over * room) / 2];
    middle = copy ? [a.width / 2, a.height / 2] : [b.width / 2, h / 2];
  }

  measure();
  /** 1 in the air, 0 on the desk. */
  const height = () => (calm ? 1 : 1 - smooth(0.05, 0.95, scrollY / landed));
  let high = height();
  /** From 0 to 1 as it comes in, once, when the page opens. */
  let here = calm || high < 0.6 ? 1 : 0;
  let size = room;
  const lean = { x: 0, y: 0 };
  let landing = 0;
  if (!here) {
    sheet.dataset.landing = "";
    landing = window.setTimeout(() => delete sheet.dataset.landing, LANDING);
  }

  const stop = addMover((dt) => {
    const goal = height();
    if (!goal && !high && !("air" in sheet.dataset)) return false;
    if (copy && scrollY > landed && !calm) return false;

    const step = calm ? 1 : ease(dt, 9);
    const live = !calm && hasMouse();
    const [toX, toY] = live ? [pointer.x, pointer.y] : [0, 0];
    high = Math.abs(goal - high) < 0.0006 ? goal : mix(high, goal, step);
    here = here > 0.9995 ? 1 : mix(here, 1, ease(dt, 3.6));
    size = Math.abs(room - size) < 0.0004 ? room : mix(size, room, step);
    lean.x = mix(lean.x, toX, ease(dt, 5));
    lean.y = mix(lean.y, toY, ease(dt, 5));

    if (!high && !goal && !copy) {
      // Down. From here on it's an ordinary part of the page.
      delete sheet.dataset.air;
      sheet.style.transform = "";
      frame.style.perspective = frame.style.perspectiveOrigin = "";
      return false;
    }
    sheet.dataset.air = "";
    // It keeps its place in the window as you scroll, so that follows the page at once. The turning takes its time.
    const away = 1 - here;
    const [x, y] = [0, 1].map((k) => (up[k] - down[k]) * (copy ? 1 : goal) + k * away * innerHeight * 0.95);
    const turn = copy ? mix(0.55, 1, high) : smooth(0, 1, high);
    const rx = TILT * turn - lean.y * 5 * high + away * 22;
    const rz = SPIN * turn + lean.x * 5 * high - away * 46;
    // You're always right in front of it.
    frame.style.perspective = "1900px";
    frame.style.perspectiveOrigin = `${(middle[0] + x).toFixed(1)}px ${(middle[1] + y).toFixed(1)}px`;
    sheet.style.transform =
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) ` +
      `rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${(copy ? size : mix(1, size, high)).toFixed(4)})`;
    (copy ?? root).style.setProperty("--air", (copy ? high * COPY_LIFT : smooth(0, 0.8, high)).toFixed(4));
    const leaning = Math.abs(lean.x - toX) + Math.abs(lean.y - toY) > 0.002;
    return high !== goal || here < 1 || size !== room || leaning;
  });

  const resized = new ResizeObserver(() => {
    measure();
    wake();
  });
  for (const thing of [slot, desk, sheet]) resized.observe(thing);
  if (!calm) followPointer();

  /** Tabbing to a section, or to the switch over it, brings the plan down to where it can be moved. */
  const workspace = desk.parentElement!;
  const visit = (event: FocusEvent) => {
    if ("air" in sheet.dataset && (event.target as HTMLElement).matches(":focus-visible")) scrollTo({ top: landed });
  };
  if (!copy) workspace.addEventListener("focusin", visit);
  /** Pressing the plan while it's up there does what the link beside it does. */
  const press = () => {
    if ("air" in sheet.dataset) root.querySelector<HTMLElement>(".bp-cue")!.click();
  };
  const under = copy ? [slot] : [slot, desk];
  for (const thing of under) thing.addEventListener("click", press);

  return () => {
    stop();
    resized.disconnect();
    clearTimeout(landing);
    workspace.removeEventListener("focusin", visit);
    for (const thing of under) thing.removeEventListener("click", press);
    delete sheet.dataset.landing;
    delete sheet.dataset.air;
    sheet.style.transform = "";
    frame.style.perspective = frame.style.perspectiveOrigin = "";
    root.style.removeProperty("--air");
  };
}

/** Lifts the plan that's there now off the page, to make room for the next one. Call it before that's drawn. */
export function clearOff(root: HTMLElement) {
  if (isCalm()) return;
  for (const page of root.querySelectorAll<HTMLElement>(".bp-page:not(.bp-ghost)")) {
    if (!page.querySelector(".bp-board, .bp-list")) continue;
    const ghost = ghostOf(page);
    ghost.classList.add("bp-leaving");
    page.parentElement!.append(ghost);
    setTimeout(() => ghost.remove(), 800);
  }
}

/** A copy of what's on the page now that nobody can press, to move out of the way. */
export function ghostOf(page: HTMLElement) {
  const ghost = page.cloneNode(true) as HTMLElement;
  ghost.classList.add("bp-ghost");
  ghost.inert = true;
  ghost.setAttribute("aria-hidden", "true");
  delete ghost.dataset.dealt;
  for (const named of ghost.querySelectorAll("[id]")) named.removeAttribute("id");
  return ghost;
}
