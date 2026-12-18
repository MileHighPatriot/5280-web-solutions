import Image from "next/image";
import { pageArt } from "@/data/pageArt";

/**
 * The landscape photo behind a page header, looked up by route in data/pageArt.ts. Returns
 * nothing for a route without a photo, so callers can fall back to the drawn scene.
 *
 * The photo is decoration (empty alt, hidden from screen readers); everything a visitor needs is
 * in the live text above it. A scrim (.header-scrim in globals.css) darkens the side the text
 * sits on and fades the bottom edge into the page, so the copy keeps its contrast whichever
 * photo is behind it. Place inside a `relative isolate overflow-hidden` parent.
 *
 * `band` is for pages whose first section is much taller than a header (the blueprint builder):
 * the photo covers only the top of it and fades out.
 */
export function hasHeaderArt(route?: string) {
  return Boolean(route && pageArt[route]);
}

export default function HeaderArt({ route, band = false }: { route: string; band?: boolean }) {
  const art = pageArt[route];
  if (!art) return null;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden ${band ? "h-[36rem]" : "h-full"}`}
    >
      <Image
        src={art.src}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: art.focus }}
      />
      <div className="header-scrim absolute inset-0" />
    </div>
  );
}
