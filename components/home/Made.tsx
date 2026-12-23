import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import DeckStarter from "@/components/home/DeckStarter";
import { addOnPrice, addOns } from "@/data/pricing";
import { designServices } from "@/data/services";
import { curly } from "@/lib/text";

type Sample = {
  /** What the picture is. They're all made up to show the idea, so each one says so. */
  shown: string;
  tone?: "navy" | "stone" | "blue";
  art: ReactNode;
};

/** A sample picture. `size` says how much of the sheet it takes up, across or down. */
const Picture = ({ src, w, h, size }: { src: string; w: number; h: number; size: string }) => (
  <Image src={`/made/${src}`} alt="" width={w} height={h} sizes="(min-width: 54rem) 24rem, 50vw" className={size} />
);

const Whole = ({ src, className = "" }: { src: string; className?: string }) => (
  <Image
    src={`/made/${src}`}
    alt=""
    fill
    sizes="(min-width: 54rem) 38rem, 66vw"
    className={`object-cover ${className}`}
  />
);

/** Something like a voice: tall in the middle of each word, quiet between them. */
const wave = Array.from({ length: 27 }, (_, i) => {
  const x = 18 + i * 14;
  const loud = Math.abs(Math.sin(i * 0.62) * Math.sin(i * 0.23 + 0.5) * (0.55 + 0.45 * Math.sin(i * 1.9)));
  const tall = Math.round(8 + 62 * loud);
  return `M${x} ${80 - tall}V${80 + tall}`;
}).join("");

/** One for each of the design services in data/services.ts, by its id. */
const samples: Record<string, Sample> = {
  "logo-design": {
    shown: "concept logo for Lumbre",
    tone: "navy",
    art: <Picture src="logo.webp" w={760} h={622} size="w-[46%] h-auto" />,
  },
  "business-cards": {
    shown: "concept card for Morainex",
    art: <Picture src="card.jpg" w={1400} h={802} size="w-[78%] h-auto" />,
  },
  "brand-identity": {
    shown: "concept set for Lumbre",
    tone: "stone",
    art: <Picture src="brand-set.webp" w={1600} h={1820} size="h-[88%] w-auto" />,
  },
  "social-graphics": {
    shown: "concept post for Joe’s CarWash",
    art: <Picture src="social-post.jpg" w={1000} h={1000} size="h-[84%] w-auto" />,
  },
  "brochures-flyers": {
    shown: "concept flyer for Lumbre",
    tone: "stone",
    art: <Picture src="flyer.jpg" w={900} h={1320} size="h-[90%] w-auto" />,
  },
  "image-optimization": {
    shown: "a heavy photo, halfway through loading",
    art: (
      <>
        <Whole src="photo.jpg" />
        <Whole src="photo.jpg" className="made-rough" />
      </>
    ),
  },
  "promo-videos": {
    shown: "concept video frame for Joe’s CarWash",
    art: (
      <>
        <Whole src="video.jpg" />
        <svg viewBox="0 0 80 80" className="relative w-[21%]">
          <circle cx="40" cy="40" r="38" fill="rgb(15 16 19 / 0.45)" stroke="#fff" strokeWidth="3" />
          <path d="M33 26l22 14-22 14z" fill="#fff" />
        </svg>
      </>
    ),
  },
  "animated-logos": {
    shown: "concept logo for Joe’s CarWash",
    art: <Picture src="logo-3d.webp" w={760} h={655} size="made-sway w-[50%] h-auto" />,
  },
  podcasts: {
    shown: "a voice, drawn as a wave",
    tone: "blue",
    art: (
      <svg viewBox="0 0 400 160" className="w-[82%]" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
        <path d={wave} />
      </svg>
    ),
  },
  "3d-showcases": {
    shown: "concept mug for Lumbre",
    tone: "stone",
    art: <Picture src="mug.webp" w={720} h={641} size="h-[78%] w-auto" />,
  },
};

/** The design and media work, one at a time, with a sample of each on the stack beside it. */
export default function Made() {
  return (
    <section aria-labelledby="made" className="made">
      <div className="made-deck" aria-hidden="true">
        <div className="made-stack">
          {designServices.map(({ id }) => (
            <div key={id} className="made-card" data-tone={samples[id]?.tone}>
              {samples[id]?.art}
            </div>
          ))}
        </div>
      </div>
      <div className="made-list">
        <h2 id="made" className="type-1">
          What else do you need made?
        </h2>
        <p className="type-lede mt-5 text-quiet">
          Logos, social media graphics, brochures, business cards, promotional videos, podcasts, and 3D. Pick one to
          ask about it, and you&rsquo;ll get a price before any work starts.
        </p>
        <ul>
          {designServices.map((item) => {
            const addOn = addOns.find(({ id }) => id === item.addOn?.id);
            return (
              <li key={item.id}>
                <h3 className="type-3">
                  <Link
                    href={`/contact/?plan=${item.id}#request`}
                    className="inline-block py-1 decoration-blue decoration-3 underline-offset-6 hover:underline"
                  >
                    {item.name}
                  </Link>
                </h3>
                <p>{curly(item.body)}</p>
                {item.addOn && addOn ? (
                  <p className="font-semibold">
                    {item.addOn.label}: {addOnPrice(addOn)}
                  </p>
                ) : null}
                <p className="type-small text-quiet">Shown: {samples[item.id]?.shown}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <DeckStarter />
    </section>
  );
}
