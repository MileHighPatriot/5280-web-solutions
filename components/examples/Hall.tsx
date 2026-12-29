import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import LookAround from "@/components/examples/LookAround";
import { examples } from "@/data/examples";

/**
 * The top of the examples page: a dark hallway with every example hung on its walls. Scroll and you
 * walk down it, and out through a lit doorway onto the page, where the same examples are listed in
 * words. The pictures here are a second way in, so they're left out for screen readers and the
 * keyboard. It moves with CSS alone. Without scroll animations, or for someone who wants less motion,
 * it's one still screen. Either way, you can look around. Styles: app/styles/scenes.css.
 */
export default function Hall({ title, lede, children }: { title: ReactNode; lede: ReactNode; children: ReactNode }) {
  return (
    <div className="hall under-bar" style={{ "--pairs": Math.ceil(examples.length / 2) } as CSSProperties}>
      {/* The bar along the top is dark while this is under it. It stops where the doorway opens. */}
      <div className="hall-dark night" />
      <div className="hall-pin">
        <div className="hall-view" aria-hidden="true">
          <i className="hall-door" />
          {examples.map((example, i) => (
            <Link
              key={example.slug}
              href={`/examples/${example.slug}/`}
              tabIndex={-1}
              className="hall-frame"
              data-portal={`hall/${example.slug}`}
              data-side={i % 2 ? "right" : "left"}
              style={{ "--pair": i / 2, zIndex: examples.length - i } as CSSProperties}
            >
              <Image
                src={`/examples/cards/${example.slug}.webp`}
                alt=""
                width={1280}
                height={800}
                sizes="(min-width: 64rem) 46vw, 80vw"
                loading={i < 2 ? "eager" : "lazy"}
              />
            </Link>
          ))}
        </div>
        <header className="hall-head night">
          <h1 className="type-hero">{title}</h1>
          <p className="type-lede text-quiet low:text-[clamp(0.875rem,1.9vw,1rem)] low:leading-[1.4]">{lede}</p>
          <div>{children}</div>
        </header>
        <LookAround />
      </div>
    </div>
  );
}
