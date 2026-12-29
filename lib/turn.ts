import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";

/**
 * Lets someone take hold of a thing that stands in 3D and turn it. Drag sideways and it follows; let go and
 * it keeps the speed it had, then swings home. A finger moving up or down still scrolls the page, and a press
 * that doesn't move is still a click. The buttons in components/stage/TurnButtons.tsx do the same thing.
 *
 * With less motion it stays wherever it's put, and nothing swings.
 */

type Options = {
  /** How far it turns before it pulls back, in degrees: around, and up or down. */
  most?: [around: number, tip: number];
  /** Degrees for each pixel of dragging. */
  pull?: number;
  /** It comes to rest every this many degrees, instead of only where it started: 180 for something with two sides. */
  every?: number;
  /** Where a press belongs to something else: words to select, a field, a link. */
  not?: string;
  /** What has the buttons in it, if that isn't what you take hold of. */
  root?: HTMLElement;
  /** Someone flicked it to the right (1) or to the left (-1), or pressed a button to do that. */
  flick?: (way: 1 | -1, pressed: boolean) => void;
  /** For something that's thrown away: letting go this far out is a flick as well, and pulling it back isn't. */
  thrown?: number;
  /** It's on its way to rest here, counting in `every`. */
  rests?: (at: number) => void;
};

/** How hard it's pulled home, and how soon that dies away. It goes a little past, once. */
const PULL = 46;
const DAMP = 8.4;
/** Pixels before a press counts as dragging. */
const SLACK = 6;
/** The fastest it can be thrown, in degrees a second. */
const FASTEST = 760;
/** What counts as a flick, and as pulling it back, in pixels a millisecond. */
const FLICK = 0.4;
const BACK = 0.2;

export type Turn = ReturnType<typeof createTurn>;

export function createTurn(
  handle: HTMLElement,
  { most = [58, 20], pull = 0.32, every, not, root = handle, flick, thrown, rests }: Options = {},
) {
  const calm = isCalm();
  /** Degrees around and up, how fast that's changing, where a hand wants it, and where it comes to rest. */
  const now = { x: 0, y: 0, vx: 0, vy: 0, toX: 0, toY: 0, home: 0 };
  let reach = most;
  let hand: { id: number; x: number; y: number; atX: number; atY: number; dragging: boolean; mouse: boolean } | null = null;
  /** The last place a hand was, when, and how fast it was going: the thing itself is always a little behind. */
  const last = { x: 0, at: 0, speed: 0 };
  let dragged = false;

  /** The link it's in, if it is, which has presses and ideas of its own. */
  const outer = handle.closest("a") ?? handle;

  /** Past as far as it goes, it follows less and less. */
  const give = (value: number, limit: number) => {
    const over = Math.abs(value) - limit;
    return over > 0 ? Math.sign(value) * (limit + (over * 26) / (over + 60)) : value;
  };

  function settle(home: number) {
    now.home = home;
    if (calm) Object.assign(now, { x: home, y: 0 });
    if (every) rests?.(Math.round(home / every));
    wake();
  }

  function down(event: PointerEvent) {
    // The same mouse again means the last press ended somewhere out of sight. Another finger has to wait.
    if (event.button || (hand && hand.id !== event.pointerId)) return;
    hand = null;
    dragged = false;
    if (not && (event.target as Element).closest(not)) return;
    hand = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      atX: now.x,
      atY: now.y,
      dragging: false,
      mouse: event.pointerType === "mouse",
    };
  }

  function move(event: PointerEvent) {
    if (hand?.id !== event.pointerId) return;
    if (hand.mouse && !event.buttons) return up(event);
    const [dx, dy] = [event.clientX - hand.x, event.clientY - hand.y];
    if (!hand.dragging) {
      if (Math.hypot(dx, dy) < SLACK) return;
      hand.dragging = dragged = true;
      // From here, not from where the press was, so it doesn't jump.
      Object.assign(hand, { x: event.clientX, y: event.clientY });
      Object.assign(last, { x: event.clientX, at: event.timeStamp, speed: 0 });
      handle.setPointerCapture(hand.id);
      handle.dataset.turning = "";
      return;
    }
    const around = hand.atX + dx * pull;
    now.toX = every ? around : give(around, reach[0]);
    // A finger only turns it: up and down is for the page.
    now.toY = hand.mouse ? give(hand.atY + dy * pull * 0.6, reach[1]) : 0;
    const took = event.timeStamp - last.at;
    if (took > 0) {
      const speed = (event.clientX - last.x) / took;
      Object.assign(last, { x: event.clientX, at: event.timeStamp, speed: mix(last.speed, speed, 0.5) });
    }
    if (calm) Object.assign(now, { x: now.toX, y: now.toY });
    wake();
  }

  function up(event: PointerEvent) {
    if (hand?.id !== event.pointerId) return;
    // A finger starts out held by whatever it landed on, which loses it when this takes over.
    if (event.type === "lostpointercapture" && event.target !== handle) return;
    const held = hand;
    hand = null;
    if (!held.dragging) return;
    delete handle.dataset.turning;
    setTimeout(() => (dragged = false), 60);
    // Held still before letting go, so it isn't thrown.
    if (event.timeStamp - last.at > 90) now.vx = now.vy = last.speed = 0;
    now.vx = clamp(now.vx, -FASTEST, FASTEST);
    now.vy = clamp(now.vy, -FASTEST, FASTEST);
    if (every) return settle(Math.round((now.x + now.vx * 0.2) / every) * every);
    if (calm && flick) {
      const far = now.x - held.atX;
      settle(0);
      if (Math.abs(far) > (thrown ?? 16)) flick(far > 0 ? 1 : -1, false);
    } else if (calm) now.home = now.x;
    else if (event.type === "pointerup" && flick) {
      // Where the hand is, not the thing itself, which is still catching up.
      const way = (thrown ? now.toX : last.speed) > 0 ? 1 : -1;
      const speed = last.speed * way;
      if (speed > FLICK || (thrown && Math.abs(now.toX) > thrown && speed > -BACK)) flick(way, false);
    }
    wake();
  }

  /** One of the buttons: a step that way, and a push so it answers even when it's as far as it goes. */
  function step(event: Event) {
    const way = (event as CustomEvent<1 | -1>).detail;
    if (flick) {
      // Next is what a flick to the left does.
      if (!calm) now.vx -= way * 260;
      flick(way === 1 ? -1 : 1, true);
      return wake();
    }
    const size = every ?? reach[0] * 0.62;
    if (!calm) now.vx += way * 60;
    settle(every ? now.home + way * size : clamp(now.home + way * size, -size, size));
  }

  /** The end of a drag isn't a press on whatever was under it. */
  function click(event: Event) {
    if (!dragged) return;
    event.preventDefault();
    event.stopPropagation();
  }
  /** Links and pictures would be picked up by the browser instead, and words selected. */
  const mine = (event: Event) => {
    if (hand) event.preventDefault();
  };

  const off = new AbortController();
  const { signal } = off;
  handle.addEventListener("pointerdown", down, { signal });
  handle.addEventListener("pointermove", move, { signal });
  for (const end of ["pointerup", "pointercancel", "lostpointercapture"] as const) handle.addEventListener(end, up, { signal });
  outer.addEventListener("click", click, { signal, capture: true });
  outer.addEventListener("dragstart", mine, { signal });
  handle.addEventListener("selectstart", mine, { signal });
  root.addEventListener("turn", step, { signal });
  handle.dataset.turn = "";
  const buttons = root.querySelectorAll<HTMLElement>("[data-turner]");
  buttons.forEach((it) => (it.dataset.ready = ""));

  return {
    /** Degrees around, and up or down. */
    get x() {
      return now.x;
    },
    get y() {
      return now.y;
    },
    /** Whether a hand is on it. */
    get held() {
      return !!hand?.dragging;
    },
    /** How far it can go, if that depends on what it is right now. */
    set reach(most: [around: number, tip: number]) {
      reach = most;
    },
    /** Degrees for each pixel, if that depends on how big it is. */
    set pull(size: number) {
      pull = size;
    },
    /** Turns it to rest here. */
    go: settle,
    /** Puts it at rest here at once: something else has taken its place, or is moving it. */
    drop(at = 0) {
      Object.assign(now, { x: at, y: 0, vx: 0, vy: 0, toX: at, toY: 0, home: at });
    },
    /**
     * Moves it along. Call it every frame; it says whether it needs another. The first frame after a rest
     * can take no time at all, and still has to ask for the next.
     */
    step(dt: number) {
      if (calm) return false;
      if (hand?.dragging) {
        if (dt) {
          const [wasX, wasY] = [now.x, now.y];
          const follow = ease(dt, 30);
          now.x = mix(now.x, now.toX, follow);
          now.y = mix(now.y, now.toY, follow);
          now.vx = mix(now.vx, (now.x - wasX) / dt, 0.4);
          now.vy = mix(now.vy, (now.y - wasY) / dt, 0.4);
        }
        return Math.abs(now.toX - now.x) + Math.abs(now.toY - now.y) > 0.01;
      }
      // Small steps, so a slow frame can't throw it.
      for (let left = dt; left > 0; left -= 0.012) {
        const t = Math.min(left, 0.012);
        now.vx += ((now.home - now.x) * PULL - now.vx * DAMP) * t;
        now.vy += (-now.y * PULL - now.vy * DAMP) * t;
        now.x += now.vx * t;
        now.y += now.vy * t;
      }
      if (Math.abs(now.home - now.x) + Math.abs(now.y) > 0.02 || Math.abs(now.vx) + Math.abs(now.vy) > 0.3) return true;
      Object.assign(now, { x: now.home, y: 0, vx: 0, vy: 0 });
      return false;
    },
    remove() {
      off.abort();
      delete handle.dataset.turn;
      delete handle.dataset.turning;
      buttons.forEach((it) => delete it.dataset.ready);
    },
  };
}

/**
 * Keeps --turn-x and --turn-y on `root` at how far it's been turned by hand, for its styles to use.
 * Returns a function that stops.
 */
export function turnByHand(root: HTMLElement, { handle = root, ...options }: Options & { handle?: HTMLElement } = {}) {
  const hold = createTurn(handle, { root, ...options });
  const stop = addMover((dt) => {
    const more = hold.step(dt);
    root.style.setProperty("--turn-x", `${hold.x.toFixed(2)}deg`);
    root.style.setProperty("--turn-y", `${hold.y.toFixed(2)}deg`);
    return more;
  });
  return () => {
    stop();
    hold.remove();
  };
}
