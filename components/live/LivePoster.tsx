"use client";

import { liveArt } from "@/components/live/LiveSite";

/**
 * The artwork from one preview site on its own, in that site's colors: the bottom of its phone
 * layout, with room above for a name. The parent carries data-live for the colors and sets
 * font-size to 1/24.375 of the poster's width. Styles: app/styles/industries.css.
 *
 * A client component so the drawings live in the shared script the other previews already load,
 * rather than twice in each page.
 */
export default function LivePoster({ type }: { type: string }) {
  return (
    <div aria-hidden="true" className="poster">
      <div className="poster-screen lv-screen">
        <div className="live">
          <div className="lv-hero">
            <div className="lv-art-box">{liveArt[type]}</div>
          </div>
        </div>
      </div>
      <span className="poster-tape ticks" />
    </div>
  );
}
