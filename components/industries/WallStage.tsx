"use client";

import { useRouter } from "next/navigation";
import { type CSSProperties, type MouseEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import LiveSite from "@/components/live/LiveSite";
import ChipCheck from "@/components/stage/ChipCheck";
import { isPlain } from "@/lib/chip";
import imageLoader from "@/lib/image-loader";
import type { runWall } from "@/lib/wall/run";
import { useVisitor } from "@/lib/visitor";

type Wall = NonNullable<Awaited<ReturnType<typeof runWall>>>;

/** Milliseconds to go up to a screen someone pressed, before its page opens. */
const GOING = 620;

/** The same as [data-flat] in wall.css, for a browser with scripts turned off. */
const plain = `.wall{grid-template-rows:repeat(5,auto)}.wall .wall-stage{position:relative;grid-area:space}
.wall .wall-stage canvas,.wall .wall-close{display:none}.wall .wall-names{display:grid}
.wall .wall-names li{position:static;width:auto}.wall .wall-names span{white-space:normal}
.wall .wall-names a::before{background:var(--sites) calc(var(--column)*20%) calc(var(--row)*50%)/600%}`;

/**
 * The wall behind the search on the industries page: a live example site for every kind of business.
 * It's another way to the pages in the list below, for people who can see it, so the keyboard and
 * screen readers skip it. Without 3D it's the same 18 pictures, flat.
 */
export default function WallStage({
  items,
  found,
}: {
  items: { slug: string; label: string }[];
  /** Which ones match the search, or null when there's no search. */
  found: number[] | null;
}) {
  const visitor = useVisitor();
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const wall = useRef<Wall | null>(null);
  const wanted = useRef(found);
  const [pressed, setPressed] = useState<number | null>(null);
  const alone = pressed ?? (found?.length === 1 ? found[0] : -1);
  // The last one stays while the eye backs away from it.
  const [near, setNear] = useState(-1);
  if (alone >= 0 && alone !== near) setNear(alone);
  const key = pressed === null ? (found?.join() ?? "all") : `to ${pressed}`;

  useLayoutEffect(() => {
    const root = stage.current!.closest<HTMLElement>(".wall")!;
    if (isPlain(root)) return;
    let left = false;
    // Without a graphics chip it's a flat wall of pictures instead.
    const gone = () => {
      wall.current?.remove();
      wall.current = null;
      root.dataset.flat = "";
    };
    import("@/lib/wall/run").then(async ({ runWall }) => {
      if (left) return;
      const made = await runWall(root, gone);
      if (left || !made) return made?.remove();
      wall.current = made;
      made.go(wanted.current);
    });
    return () => {
      left = true;
      wall.current?.remove();
      wall.current = null;
      delete root.dataset.flat;
    };
  }, []);

  useEffect(() => {
    wanted.current = pressed === null ? found : [pressed];
    wall.current?.go(wanted.current);
    // `key` says what's in the list. The list itself is new every time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  /** Goes up to the screen first, then opens its page. */
  const press = (event: MouseEvent, i: number) => {
    if (!wall.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || alone === i) return;
    event.preventDefault();
    setPressed(i);
    setTimeout(() => router.push(`/industries/${items[i].slug}/`), GOING);
  };

  return (
    <div ref={stage} className="wall-stage" aria-hidden="true">
      <canvas />
      <ChipCheck root=".wall" />
      <ul
        className="wall-names"
        style={{ "--sites": `url(${imageLoader({ src: "/made/sites.jpg", width: 1920 })})` } as CSSProperties}
      >
        {items.map(({ slug, label }, i) => (
          <li
            key={slug}
            data-off={(found && !found.includes(i)) || undefined}
            style={{ "--column": i % 6, "--row": Math.floor(i / 6) } as CSSProperties}
          >
            <a
              href={`/industries/${slug}/`}
              tabIndex={-1}
              onClick={(event) => press(event, i)}
              onPointerEnter={(event) => event.pointerType === "mouse" && wall.current?.point(i)}
              onPointerLeave={() => wall.current?.point(-1)}
            >
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="wall-close">
        {near < 0 ? null : (
          <>
            <div className="lv-screen">
              <LiveSite type={items[near].slug} name={visitor.name} town={visitor.town} />
            </div>
            <p className="type-3">{items[near].label}</p>
          </>
        )}
      </div>
      <noscript>
        <style>{plain}</style>
      </noscript>
    </div>
  );
}
