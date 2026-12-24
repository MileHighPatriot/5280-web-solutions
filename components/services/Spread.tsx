import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import SpreadStarter from "@/components/services/SpreadStarter";
import Sides from "@/components/stage/Sides";
import Keep from "@/components/ui/Keep";
import { addOnPrice, addOns } from "@/data/pricing";
import { shown } from "@/data/samples";
import { designGroups, designServices } from "@/data/services";
import { STRIPS, canLight } from "@/lib/can";
import { joes } from "@/lib/joes";
import { curly } from "@/lib/text";

type Thing = {
  /** Where its middle is on the table, across and down, in hundredths of the stage. */
  at: [x: number, y: number];
  /** Across and down. */
  size: [w: number, h: number];
  /** How it's turned, in degrees. */
  turn: number;
  /** It stands on the table; the rest lie flat. */
  stands?: boolean;
  art: ReactNode;
};

const Picture = ({ src, className = "object-cover" }: { src: string; className?: string }) => (
  <Image src={`/made/${src}`} alt="" fill sizes="(min-width: 54rem) 24rem, 50vw" className={className} />
);

/** One for each of the design services in data/services.ts, by its id. */
const things: Record<string, Thing> = {
  "logo-design": {
    at: [0, 0],
    size: [40, 34],
    turn: -5,
    art: (
      <div className="thing-face bg-[#17305f] [--side:#0c1c3b]">
        <Sides />
        <Picture src="logo.webp" className="object-contain p-[18%]" />
      </div>
    ),
  },
  "business-cards": {
    at: [62, -6],
    size: [42, 24],
    turn: 9,
    art: (
      <>
        {[-13, 7, 0].map((turn, i) => (
          <div
            key={turn}
            className="thing-face [--deep:calc(var(--u)*0.7)] [--side:#6a6e79]"
            style={{ transform: `translateZ(calc(var(--u) * ${(i - 2) * 1.5})) rotateZ(${turn}deg)` }}
          >
            <Sides />
            <Picture src="card.jpg" />
          </div>
        ))}
      </>
    ),
  },
  "brand-identity": {
    at: [122, 2],
    size: [46, 52.3],
    turn: -4,
    art: (
      <div className="thing-face bg-[#d8d1c2] p-[5%] [--side:#a59d8c]">
        <Sides />
        <div className="relative h-full">
          <Picture src="brand-set.webp" className="object-contain" />
        </div>
      </div>
    ),
  },
  "social-graphics": {
    at: [126, 72],
    size: [38, 38],
    turn: 6,
    art: (
      <div className="thing-face [--side:#4b505c]">
        <Sides />
        <Picture src="social-post.jpg" />
      </div>
    ),
  },
  "brochures-flyers": {
    at: [66, 66],
    size: [35, 51.3],
    turn: -7,
    art: (
      <div className="thing-face [--deep:calc(var(--u)*0.5)] [--side:#8c7a68]">
        <Sides />
        <Picture src="flyer.jpg" />
      </div>
    ),
  },
  "image-optimization": {
    at: [4, 70],
    size: [50, 34],
    turn: 4,
    art: (
      <div className="thing-face [--deep:calc(var(--u)*0.5)] [--side:#e9e4d9]">
        <Sides />
        <Picture src="photo.jpg" />
        <Picture src="photo.jpg" className="thing-rough object-cover" />
      </div>
    ),
  },
  "promo-videos": {
    at: [-2, 134],
    size: [58, 33],
    turn: -4,
    art: (
      <div className="thing-face thing-video [--deep:calc(var(--u)*2)] [--side:#565b68]">
        <Sides />
        <Picture src="video.jpg" />
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="38" fill="rgb(15 16 19 / 0.45)" stroke="#fff" strokeWidth="3" />
          <path d="M33 26l22 14-22 14z" fill="#fff" />
        </svg>
        <i />
      </div>
    ),
  },
  "animated-logos": { at: [66, 134], size: [50, 40], turn: 0, stands: true, art: <DeepLogo /> },
  podcasts: { at: [128, 138], size: [52, 24], turn: 7, art: <Voice /> },
  "3d-showcases": { at: [134, 206], size: [30, 33], turn: 0, stands: true, art: <Can /> },
};

/**
 * Logos, graphics and video: ten kinds of work in a list, and a table with a sample of each. The view
 * moves over the table as you read down, and whatever you're reading about lifts up to face you.
 * Movement: lib/spread.ts. Styles: app/styles/spread.css.
 */
export default function Spread({ children, after }: { children: ReactNode; after: ReactNode }) {
  return (
    <div className="spread">
      <div className="spread-stage" aria-hidden="true">
        <div className="spread-table">
          {designServices.map(({ id }) => {
            const { at, size, turn, stands, art } = things[id];
            return (
              <div
                key={id}
                className="thing"
                data-stands={stands}
                style={
                  {
                    "--x": at[0],
                    "--y": at[1],
                    "--w": size[0],
                    "--h": size[1],
                    "--turn": `${turn}deg`,
                  } as CSSProperties
                }
              >
                <div className="thing-shadow" />
                <div className="thing-body">{art}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="spread-list">
        {children}
        {designGroups.map((group) => (
          <section key={group.title} aria-labelledby={`${group.items[0].id}-group`}>
            <h3 id={`${group.items[0].id}-group`} className="type-lede text-quiet">
              {group.title}
            </h3>
            <ul>
              {group.items.map((item) => {
                const addOn = addOns.find(({ id }) => id === item.addOn?.id);
                return (
                  <li key={item.id}>
                    <h4 className="type-2">{item.name}</h4>
                    <p className="type-body mt-4">{curly(item.body)}</p>
                    {item.addOn && addOn ? (
                      <p className="type-body mt-2 font-semibold">
                        {item.addOn.label}: <Keep>{addOnPrice(addOn)}</Keep>
                      </p>
                    ) : null}
                    <p className="mt-5">
                      <Link href={`/contact/?plan=${item.id}#request`} className="link type-body font-semibold">
                        Ask about it<span className="sr-only">: {item.name}</span>
                      </Link>
                    </p>
                    <p className="type-small mt-3 text-quiet">
                      Shown:{" "}
                      {item.id === "3d-showcases" ? "concept can for Lumbre. Drag it to turn it" : shown[item.id]}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {after}
      </div>
      <SpreadStarter />
    </div>
  );
}

/** Joe's logo, cut out of something thick: the same shapes again and again, each a little further back. */
function DeepLogo() {
  return (
    <div className={`deep-logo ${joes.variable}`}>
      <div className="deep-logo-sway">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="deep-logo-layer" style={{ "--i": 11 - i } as CSSProperties}>
            <svg viewBox="0 0 40 40">
              <path d="M20 3c6 8 12 13.5 12 21a12 12 0 0 1-24 0c0-7.5 6-13 12-21Z" />
              {i === 11 ? (
                <path d="M14 25a6 6 0 0 0 6 6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
              ) : null}
            </svg>
            <b>Joe&rsquo;s</b>
            <b>CarWash</b>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Something like a voice: tall in the middle of each word, quiet between them. */
function Voice() {
  return (
    <div className="thing-face thing-voice [--deep:calc(var(--u)*2)] [--side:#16309a]">
      <Sides />
      {Array.from({ length: 27 }, (_, i) => {
        const loud = Math.abs(Math.sin(i * 0.62) * Math.sin(i * 0.23 + 0.5) * (0.55 + 0.45 * Math.sin(i * 1.9)));
        return <i key={i} style={{ "--loud": `${Math.round(9 + 74 * loud)}%`, "--i": i } as CSSProperties} />;
      })}
    </div>
  );
}

/** A real can, not a picture of one, so it can be turned all the way around. The light stays put while it turns. */
function Can() {
  return (
    <div className="can" style={{ "--strips": STRIPS } as CSSProperties}>
      <div className="can-lid" />
      <div className="can-label">
        {Array.from({ length: STRIPS }, (_, i) => (
          <i key={i} style={{ "--i": i, ...canLight((((i * 360) / STRIPS + 90) % 360) - 180) } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
