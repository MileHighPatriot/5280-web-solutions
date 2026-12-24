import { aim, type Eye } from "./draw";
import type { Box } from "./lift";
import { towns } from "./map";

/** Miles away that a town still gets its tag. */
const FAR = 80;

/** The tags over the towns: they follow the drawing, and none covers another. */
export function createTags(stage: HTMLElement) {
  const tags = [...stage.querySelectorAll<HTMLElement>("[data-town]")].map((it) => {
    const name = it.dataset.town!;
    return { it, name, spot: towns[name], main: it.localName === "a", size: [0, 0], shown: false };
  });

  return {
    measure() {
      for (const tag of tags) tag.size = [tag.it.offsetWidth, tag.it.offsetHeight];
    },

    /** Puts each tag over its town, `without` some, and clear of what's `taken`. `on` is how far south the power is on. */
    place(
      eye: Eye,
      [w, h]: [width: number, height: number],
      { on, taken, without }: { on: number; taken: Box[]; without: string[] },
    ) {
      const { matrix: m } = aim(eye, w / h);
      const boxes = [...taken];
      const free = (it: Box) =>
        it.left > 8 &&
        it.left + it.width < w - 8 &&
        it.top > 60 &&
        it.top + it.height < h - 60 &&
        !boxes.some(
          (other) =>
            it.left < other.left + other.width + 6 &&
            other.left < it.left + it.width + 6 &&
            it.top < other.top + other.height + 3 &&
            other.top < it.top + it.height + 3,
        );
      const places = tags.map((tag) => {
        const [x, z] = tag.spot;
        const far = m[3] * x + m[11] * z + m[15];
        const left = (((m[0] * x + m[8] * z + m[12]) / far + 1) * w) / 2;
        const top = ((1 - (m[1] * x + m[9] * z + m[13]) / far) * h) / 2;
        return { tag, far, left, top };
      });
      // The near ones choose first, and the ones with a page of their own before that.
      places.sort((a, b) => a.far * (a.tag.main ? 0.55 : 1) - b.far * (b.tag.main ? 0.55 : 1));
      for (const { tag, far, left, top } of places) {
        const [width, height] = tag.size;
        const box = { left: left - width / 2, top: top - height, width, height };
        const show = far > 1.5 && far < FAR && on > tag.spot[1] + 1 && !without.includes(tag.name) && free(box);
        if (show) boxes.push(box);
        if (show !== tag.shown) {
          tag.shown = show;
          tag.it.toggleAttribute("data-on", show);
        }
        if (far > 0.5) tag.it.style.transform = `translate(${box.left.toFixed(1)}px, ${box.top.toFixed(1)}px)`;
      }
    },
  };
}
