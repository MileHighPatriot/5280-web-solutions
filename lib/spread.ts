import { canLight, STRIPS } from "@/lib/can";
import { addMover, clamp, ease, followPointer, isCalm, mix, pointer, smooth, wake } from "@/lib/motion";
import { along, readingLine } from "@/lib/stage";

/** How the table is seen: tipped back, then turned. In degrees. */
const TIP = 50;
const TURN = -24;

/**
 * Moves the view over the table of samples on the services page (components/services/Spread.tsx) to
 * whatever is being read about, and lifts it up to face the reader. The last one can be turned by hand.
 */
export function runSpread(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>(".spread-stage")!;
  const table = stage.querySelector<HTMLElement>(".spread-table")!;
  const rows = [...root.querySelectorAll<HTMLElement>(".spread-list li")];
  const things = [...table.querySelectorAll<HTMLElement>(".thing")].map((el) => {
    const read = (name: string) => parseFloat(el.style.getPropertyValue(name));
    const stands = el.hasAttribute("data-stands");
    return {
      el,
      body: el.querySelector<HTMLElement>(".thing-body")!,
      stands,
      x: read("--x"),
      y: read("--y"),
      h: read("--h"),
      /** How far off the table its middle is while it's being read about. */
      high: read("--h") * (stands ? 0.5 : 0.38) + (stands ? 9 : 5),
      turn: read("--turn"),
    };
  });
  const last = things.length - 1;
  const label = stage.querySelector<HTMLElement>(".can-label")!;
  const strips = [...label.children] as HTMLElement[];
  const calm = isCalm();

  let u = 8;
  let at = -1;
  const lean = { x: 0, y: 0 };
  /** The can: how far it's turned, how fast it's still turning, and where the hand on it is. */
  const can = { turn: 0, speed: 0, held: null as number | null };

  function place() {
    const i = clamp(Math.floor(at), 0, last - 1);
    const t = smooth(0.16, 0.84, at - i);
    const [from, to] = [things[i], things[i + 1]];
    // Pull back a little on the way from one to the next.
    const back = Math.sin(t * Math.PI) * -16;
    const x = mix(from.x, to.x, t);
    const y = mix(from.y, to.y, t);
    // Whatever is up in the air stays in the middle of the view.
    const high = from.high * (1 - t) ** 2 + to.high * t * t;
    const turn = (value: number) => `${value.toFixed(2)}deg`;
    table.style.transform = `translate3d(0, ${(high * Math.sin((TIP * Math.PI) / 180) * u).toFixed(1)}px, ${(back * u).toFixed(1)}px) rotateX(${turn(TIP - lean.y * 4)}) rotateZ(${turn(TURN + lean.x * 5)}) translate3d(${(-x * u).toFixed(1)}px, ${(-y * u).toFixed(1)}px, 0)`;

    things.forEach((thing, k) => {
      const up = k === i ? 1 - t : k === i + 1 ? t : 0;
      thing.el.style.setProperty("--up", up.toFixed(3));
      thing.el.toggleAttribute("data-on", up > 0.6);
      const spin = (-TURN - thing.turn) * (thing.stands ? 1 : up);
      const rise = thing.stands ? mix(thing.h / 2, thing.high, up) : up * thing.high;
      thing.body.style.transform = thing.stands
        ? `translateZ(${(rise * u).toFixed(1)}px) rotateZ(${turn(spin)}) rotateX(${turn(mix(-90, -TIP - (k === last ? 25 : 13), up))})`
        : `translateZ(${(rise * u).toFixed(1)}px) rotateZ(${turn(spin)}) rotateX(${turn(-(TIP - 6) * up)}) rotateY(${turn(-17 * up)})`;
    });
    if (at > last - 2) {
      // Half the strips face away at any moment, and those need no light.
      const spun = can.turn + (at - last) * 150 - 90;
      label.style.transform = `rotateY(${turn(spun)})`;
      strips.forEach((strip, k) => {
        const facing = ((((k * 360) / STRIPS + spun + 180) % 360) + 360) % 360 - 180;
        if (Math.abs(facing) < 96) for (const [name, value] of Object.entries(canLight(facing))) strip.style.setProperty(name, value);
      });
    }
  }

  function fit() {
    u = Math.min(stage.clientWidth, stage.clientHeight * 1.04) / 80;
    stage.style.setProperty("--u", `${u.toFixed(3)}px`);
  }

  const stop = addMover((dt) => {
    const box = stage.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const { beside, line } = readingLine(stage);
    const read = along(
      rows.map((row) => {
        const { top, height } = row.getBoundingClientRect();
        return top + (beside ? height / 2 : Math.min(height / 2, 120)) - line;
      }),
    );
    const goal = calm ? Math.round(read) : read;
    at = calm || at < 0 || Math.abs(goal - at) < 0.001 ? goal : mix(at, goal, ease(dt, 6));
    const x = calm ? 0 : pointer.x;
    const y = calm ? 0 : pointer.y;
    lean.x = mix(lean.x, x, ease(dt, 5));
    lean.y = mix(lean.y, y, ease(dt, 5));
    if (can.held === null) {
      can.turn += can.speed * dt;
      can.speed *= Math.exp(-dt * 2.2);
      if (Math.abs(can.speed) < 1) can.speed = 0;
    }
    stage.toggleAttribute("data-turns", at > last - 0.4);
    place();
    return at !== goal || can.speed !== 0 || Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002;
  });

  const taken = new AbortController();
  const listen = { signal: taken.signal };
  stage.addEventListener(
    "pointerdown",
    (event) => {
      if (at < last - 0.4) return;
      can.held = event.clientX;
      can.speed = 0;
      stage.setPointerCapture(event.pointerId);
    },
    listen,
  );
  stage.addEventListener(
    "pointermove",
    (event) => {
      if (can.held === null) return;
      const by = (event.clientX - can.held) * (90 / (u * 24));
      can.held = event.clientX;
      can.turn += by;
      can.speed = mix(can.speed, by * 60, 0.35);
      wake();
    },
    listen,
  );
  for (const over of ["pointerup", "pointercancel"] as const) {
    stage.addEventListener(
      over,
      () => {
        can.held = null;
        if (calm) can.speed = 0;
        wake();
      },
      listen,
    );
  }
  addEventListener("scroll", wake, { passive: true, signal: taken.signal });

  const resized = new ResizeObserver(() => {
    fit();
    if (at >= 0) place();
    wake();
  });
  fit();
  resized.observe(stage);
  followPointer();

  return () => {
    stop();
    resized.disconnect();
    taken.abort();
  };
}
