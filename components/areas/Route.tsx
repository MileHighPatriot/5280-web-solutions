import Link from "next/link";
import type { CSSProperties } from "react";
import { areas } from "@/data/areas";
import { NORTH, SOUTH, type Stop, stops } from "@/data/road";

/** Rem to the mile, and the room a name takes when its town has a page of its own and when it hasn't. */
const [MILE, BIG, SMALL] = [0.4, 2.5, 1.9];
const LENGTH = (NORTH - SOUTH) * MILE;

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

const areaFor = (stop: Stop) => areas.find((area) => area.city === stop.cities[0]);
const labels = stops.map((stop) => ({ ...stop, area: areaFor(stop), at: (NORTH - stop.mile) * MILE }));
const place = (list: typeof labels) => settle(list.map(({ at, area }) => ({ at, size: area ? BIG : SMALL })));

/** West on the left and east on the right, or all on one side on a phone. */
const west = labels.filter((label) => label.side === "west");
const east = labels.filter((label) => label.side === "east");
const spots = { west: place(west), east: place(east), phone: place(labels) };

// Several towns share an exit. The road gets one mark for it.
const exits = [...new Set(labels.map((label) => label.at))];
const featured = new Set(labels.flatMap((label) => (label.area ? label.at : [])));

/**
 * I-25 drawn to scale, north at the top, with every town we serve at its exit. `here` marks one of
 * them. Styles: app/styles/areas.css.
 */
export default function Route({ here }: { here?: string }) {
  const lines = (name: "west" | "east" | "phone", list: typeof labels) => (
    <svg
      viewBox={`0 0 10 ${LENGTH}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`road-lines road-lines-${name}`}
    >
      {list.map((label, i) => {
        const [road, bend, text] = name === "west" ? [10, 3, 0] : [0, 7, 10];
        return (
          <path
            key={label.cities[0]}
            d={`M${road} ${label.at}L${bend} ${spots[name][i]}H${text}`}
            className={here && here === label.area?.slug ? "road-here" : undefined}
          />
        );
      })}
    </svg>
  );

  return (
    <div className="road" style={{ "--length": `${LENGTH}rem` } as CSSProperties}>
      {lines("west", west)}
      {lines("east", east)}
      {lines("phone", labels)}
      <div className="road-track" aria-hidden="true">
        <span className="road-line" />
        {exits.map((at) => (
          <i
            key={at}
            className={featured.has(at) ? "road-stop" : undefined}
            style={{ "--at": `${at}rem` } as CSSProperties}
          />
        ))}
      </div>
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
              {!area ? (
                label.cities.join(", ")
              ) : here === area.slug ? (
                <strong className="road-you">{area.city}</strong>
              ) : (
                <Link href={`/areas/${area.slug}/`}>{area.city}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
