"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { addMover, clamp, wake } from "@/lib/motion";
import { createTurn } from "@/lib/turn";

type Post = { src: string; alt: string; words: string };

/** How far this one is from the front, going round whichever way is shorter. */
const away = (from: number, count: number) => ((((from + count / 2) % count) + count) % count) - count / 2;

/**
 * Posts standing in a fan. Drag or flick to the next, or press one to bring it to the front. The words
 * that go with the one in front are under it. Styles: app/styles/samples.css.
 */
export default function PostFan({ posts }: { posts: Post[] }) {
  const [front, setFront] = useState(0);
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const bring = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const row = root.current!.querySelector<HTMLElement>("ul")!;
    const items = [...row.children] as HTMLElement[];
    const count = items.length;
    /** Where it's resting, counting on and on. */
    let home = 0;
    const hold = createTurn(row, {
      root: root.current!,
      every: 100,
      rests(n) {
        home = n;
        const i = ((n % count) + count) % count;
        setFront(i);
        setSaid(`${posts[i].alt} ${posts[i].words}`);
      },
    });
    const measure = () => {
      hold.pull = -100 / (items[0].offsetWidth * 0.74);
      wake();
    };
    bring.current = (i) => {
      const steps = Math.round(away(i - home, count));
      if (steps) hold.go((home + steps) * 100);
    };
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      items.forEach((item, i) => {
        const at = away(i - hold.x / 100, count);
        item.style.setProperty("--o", at.toFixed(3));
        // One leaves at the back as it comes round to the other side.
        item.style.opacity = clamp((count / 2 - Math.abs(at)) * 3).toFixed(2);
      });
      return more;
    });
    const resized = new ResizeObserver(measure);
    resized.observe(row);
    measure();
    return () => {
      resized.disconnect();
      stop();
      hold.remove();
    };
  }, [posts]);

  return (
    <div ref={root} className="fan">
      <ul>
        {posts.map(({ src, alt, words }, i) => (
          <li
            key={src}
            data-front={i === front ? "" : undefined}
            style={{ "--o": away(i, posts.length) } as React.CSSProperties}
            onClick={() => bring.current(i)}
          >
            <Image src={src} alt={alt} width={1080} height={1350} sizes="(min-width: 48rem) 21rem, 66vw" draggable={false} />
            <p>{words}</p>
          </li>
        ))}
      </ul>
      <TurnButtons what="Go through the posts" hint="Flick through" labels={["The post before", "The next post"]} />
      <p role="status" className="sr-only">
        {said}
      </p>
    </div>
  );
}
