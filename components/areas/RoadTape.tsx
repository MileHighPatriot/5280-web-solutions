import Link from "next/link";
import type { CSSProperties } from "react";
import { areas } from "@/data/areas";
import { NORTH, SOUTH, type Stop, stops } from "@/data/road";

const areaFor = (stop: Stop) => areas.find((area) => area.city === stop.cities[0]);

/**
 * Where each label goes so none overlap. Every label wants to sit at its own mile; where they'd
 * collide, neighbors share the difference (isotonic regression, by pooling adjacent labels).
 * Everything in rem.
 */
function settle(labels: { at: number; size: number }[]) {
  let before = 0;
  const offsets = labels.map(({ size }) => (before += size) - size);
  const pools: { sum: number; count: number }[] = [];
  labels.forEach(({ at }, i) => {
    pools.push({ sum: at - offsets[i], count: 1 });
    while (pools.length > 1) {
      const [a, b] = pools.slice(-2);
      if (a.sum / a.count <= b.sum / b.count) break;
      pools.splice(-2, 2, { sum: a.sum + b.sum, count: a.count + b.count });
    }
  });
  const settled = pools.flatMap(({ sum, count }) => Array<number>(count).fill(sum / count));
  return settled.map((place, i) => Math.round((Math.max(0, place) + offsets[i]) * 100) / 100);
}

/** The room each kind of label takes, and rem to the mile, on wide screens and on phones. Five miles is a whole number of pixels, so the marks stay sharp. */
const layouts = {
  full: { wide: { mile: 0.8, big: 7.75, small: 2.5 }, phone: { mile: 0.7, big: 4.1, small: 2.25 } },
  compact: { wide: { mile: 0.4, big: 2.5, small: 1.9 }, phone: { mile: 0.4, big: 2.5, small: 1.9 } },
};

/**
 * I-25 as a tape measure, one mark to the mile, with every town we serve at its exit. North is up.
 * As you scroll down the page the tape pulls out beside you and the case reads the mile (CSS only;
 * see .road in app/styles/areas.css).
 *
 * `compact` is the small one for other pages: names only, and `here` marks one town.
 */
export default function RoadTape({ compact = false, here }: { compact?: boolean; here?: string }) {
  const { wide, phone } = layouts[compact ? "compact" : "full"];
  const labels = stops.map((stop) => ({ ...stop, area: areaFor(stop), miles: NORTH - stop.mile }));
  const place = (list: typeof labels, { mile, big, small }: typeof wide) =>
    settle(list.map(({ miles, area }) => ({ at: miles * mile, size: area ? big : small })));

  const marked = labels.flatMap((label) => (label.area ? label.mile : []));

  const west = labels.filter((label) => label.side === "west");
  const east = labels.filter((label) => label.side === "east");
  const spots = { west: place(west, wide), east: place(east, wide), phone: place(labels, phone) };
  const length = (NORTH - SOUTH) * wide.mile;
  const phoneLength = (NORTH - SOUTH) * phone.mile;

  const lines = (name: "west" | "east" | "phone", list: typeof labels, mile: number, total: number) => (
    <svg
      viewBox={`0 0 10 ${total}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`road-lines road-lines-${name}`}
    >
      {list.map((label, i) => {
        const [tape, text] = name === "west" ? [10, 0] : [0, 10];
        const bend = name === "west" ? 3 : 7;
        const [from, to] = [label.miles * mile, spots[name][i]];
        return (
          <path
            key={label.cities[0]}
            d={`M${tape} ${from}L${bend} ${to}H${text}`}
            className={here === label.area?.slug && here ? "road-here" : undefined}
          />
        );
      })}
    </svg>
  );

  return (
    <div
      className={`road ${compact ? "road-compact" : "road-full"}`}
      style={{ "--long": `${length}rem`, "--long-phone": `${phoneLength}rem` } as CSSProperties}
    >
      <div className="road-tape" aria-hidden="true">
        <div
          className="road-blade"
          style={{ "--mile-w": `${wide.mile}rem`, "--mile-p": `${phone.mile}rem` } as CSSProperties}
        >
          {Array.from({ length: 12 }, (_, i) => 260 - i * 10).map((mile) => (
            <b
              key={mile}
              className={marked.includes(mile) ? "stud" : undefined}
              style={{ "--at": NORTH - mile } as CSSProperties}
            >
              <span>{mile}</span>
            </b>
          ))}
          {marked.map((mile) => (
            <i key={mile} style={{ "--at": NORTH - mile } as CSSProperties} />
          ))}
        </div>
        <div className="road-case">
          <p>
            <span className="road-mile" />
          </p>
        </div>
      </div>
      {lines("west", west, wide.mile, length)}
      {lines("east", east, wide.mile, length)}
      {lines("phone", labels, phone.mile, phoneLength)}
      <ul>
        {labels.map((label, i) => {
          const spot = label.side === "west" ? spots.west[west.indexOf(label)] : spots.east[east.indexOf(label)];
          const { area } = label;
          return (
            <li
              key={label.cities[0]}
              className={`road-${label.side} ${area ? "road-big" : ""}`}
              style={{ "--y": `${spot}rem`, "--y-phone": `${spots.phone[i]}rem` } as CSSProperties}
            >
              {area && here === area.slug ? (
                <strong className="road-you">{area.city}</strong>
              ) : area && compact ? (
                <Link href={`/areas/${area.slug}/`}>{area.city}</Link>
              ) : area ? (
                <>
                  <h3>
                    <Link href={`/areas/${area.slug}/`}>{area.city}</Link>
                  </h3>
                  <p>{area.region}</p>
                  <p className="max-md:hidden">Also serving {area.nearby.slice(0, 3).join(", ")}</p>
                </>
              ) : (
                label.cities.join(", ")
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
