import type { ReactNode } from "react";
import Backdrop, { type BackdropVariant } from "@/components/ui/Backdrop";
import Blueprint from "@/components/ui/Blueprint";
import HeaderArt, { hasHeaderArt } from "@/components/ui/HeaderArt";
import { Mist, Moon, Range, Stars, Treeline } from "@/components/ui/Scenery";
import { Eyebrow } from "@/components/ui/Section";

/**
 * Page intro under the site header. With a `route` that has a photo in data/pageArt.ts, that
 * landscape is the background. Otherwise it is the drawn scene: a night sky with the range along the bottom and a row of
 * pines where the page begins. "navy" is the quiet version; "bold" is the big one (display type
 * and a visual on the right) used by the main pages.
 */
export default function PageHeader({
  eyebrow,
  title,
  lede,
  actions,
  backdrop,
  seed,
  tone = "navy",
  visual,
  long = false,
  route,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Faint art for the empty right side of the quiet header. */
  backdrop?: BackdropVariant;
  seed?: number;
  tone?: "navy" | "bold";
  /** Right-hand visual for the bold header (stacks under the text on small screens). */
  visual?: ReactNode;
  /** A smaller bold headline for titles longer than a few words. */
  long?: boolean;
  /** This page's path, e.g. "/pricing/". If data/pageArt.ts has a photo for it, the photo replaces the drawn scene. */
  route?: string;
}) {
  const photo = hasHeaderArt(route);
  if (tone === "bold") {
    return (
      <header className="sky relative isolate overflow-hidden text-cream">
        {photo ? <HeaderArt route={route!} /> : <Scene moon="top-10 right-[7%] text-[5.5rem] max-lg:hidden" />}
        <div className="container-x relative grid items-center gap-12 pt-14 pb-36 sm:pt-20 sm:pb-48 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <p className="t-mono fade-up flex items-center gap-3 text-mist">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-moon" />
              {eyebrow}
            </p>
            <h1
              className={`t-display fade-up mt-6 text-balance ${photo ? "over-photo " : ""}${
                long
                  ? "max-w-[16ch] text-[clamp(2.3rem,5.2vw,4.25rem)]"
                  : "max-w-[12ch] text-[clamp(2.6rem,7vw,5.5rem)]"
              }`}
              style={{ animationDelay: "60ms" }}
            >
              {title}
            </h1>
            {lede ? (
              <p className="t-lede fade-up mt-7 max-w-xl text-pretty text-cream/85" style={{ animationDelay: "120ms" }}>
                {lede}
              </p>
            ) : null}
            {actions ? (
              <div className="fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
                {actions}
              </div>
            ) : null}
          </div>
          {visual ? (
            <div className="fade-up min-w-0 lg:col-span-5" style={{ animationDelay: "160ms" }}>
              {visual}
            </div>
          ) : null}
        </div>
      </header>
    );
  }

  return (
    <header data-glow className="sky relative isolate overflow-hidden text-cream">
      {photo ? (
        <HeaderArt route={route!} />
      ) : (
        <>
          <Scene moon="top-9 right-[11%] text-[4.25rem] max-md:hidden" />
          <Blueprint className="opacity-50" />
          {backdrop ? <Backdrop variant={backdrop} seed={seed} dark animate="load" /> : null}
        </>
      )}
      <div className="container-x relative z-10 pt-14 pb-40 sm:pt-20 sm:pb-44">
        <Eyebrow className="fade-up text-mist">{eyebrow}</Eyebrow>
        <h1
          className={`t-h1 fade-up mt-5 max-w-[18ch] text-balance ${photo ? "over-photo" : ""}`}
          style={{ animationDelay: "60ms" }}
        >
          {title}
        </h1>
        {lede ? (
          <p className="t-lede fade-up mt-6 max-w-2xl text-pretty text-cream/85" style={{ animationDelay: "120ms" }}>
            {lede}
          </p>
        ) : null}
        {actions ? (
          <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
            {actions}
          </div>
        ) : null}
      </div>
    </header>
  );
}

/** Sky, moon, range, mist and the pine edge. The pines are the page colour, so the header runs into it. */
function Scene({ moon }: { moon: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Stars className="h-[70%]" />
      <Moon className={moon} />
      <Range className="opacity-90" />
      <Mist className="bottom-6 h-28 sm:h-36" />
      <Treeline far className="h-12 bg-navy sm:h-[4.5rem]" />
    </div>
  );
}
