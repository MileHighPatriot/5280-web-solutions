import type { ReactNode } from "react";
import {
  ChapelArt,
  ContourArt,
  CrateArt,
  HairArt,
  HouseArt,
  KettlebellArt,
  ShelfArt,
  TableArt,
  TruckArt,
} from "@/components/live/art";
import {
  BlocksArt,
  ContactArt,
  FlightArt,
  LampArt,
  LongDogArt,
  RaftArt,
  SpineArt,
  StreetArt,
  SudsArt,
  YardArt,
} from "@/components/live/moreArt";
import { liveFonts } from "@/components/live/fonts";
import { type BlueprintPreset, blueprintPresets } from "@/data/blueprint";
import { liveCopy } from "@/data/liveSites";
import { curly } from "@/lib/text";

export const presetFor = (type: string): BlueprintPreset =>
  blueprintPresets.find((preset) => preset.slug === type) ?? blueprintPresets[0];

export const siteDomain = (name: string) =>
  `${
    name
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "") || "yourbusiness"
  }.com`;

const fill = (copy: string, town = "") => curly(copy.replace("{town}", town));

export const liveArt: Record<string, ReactNode> = {
  contractors: <HouseArt />,
  restaurants: <TableArt />,
  churches: <ChapelArt />,
  "salons-barbers": <HairArt />,
  fitness: (
    <>
      <ContourArt />
      <KettlebellArt />
    </>
  ),
  nonprofits: <CrateArt />,
  "auto-shops": <TruckArt />,
  retail: <ShelfArt />,
  landscaping: <YardArt />,
  cleaning: <SudsArt />,
  "health-wellness": <SpineArt />,
  "professional-services": <LampArt />,
  "pet-services": <LongDogArt />,
  "childcare-education": <BlocksArt />,
  "real-estate": <StreetArt />,
  "photographers-events": <ContactArt />,
  "breweries-bars": <FlightArt />,
  "outdoor-recreation": <RaftArt />,
};

/**
 * A small, real website: live text, real CSS, and a layout that changes at tablet and desktop
 * widths because it's built that way, not because it's a picture of it. Everything inside is
 * sized in em, where 1em stands for 16px of the site, so setting font-size on the parent zooms
 * the whole site without touching its layout. Styles: app/styles/live.css.
 *
 * It's a demonstration, so it's hidden from screen readers; whoever shows it describes it. Put it
 * in an element with the class lv-screen, which is the browser window as far as it knows.
 */
export default function LiveSite({
  type,
  name,
  town = "Denver",
  art = true,
  children,
}: {
  type: string;
  name: string;
  town?: string;
  /** Leave the drawing out, and keep its place. */
  art?: boolean;
  /** Sections under the hero. */
  children?: ReactNode;
}) {
  const preset = presetFor(type);
  const title = name.trim() || preset.example;
  const [first, second] = preset.ctas.map((label) => fill(label));
  return (
    <div aria-hidden="true" inert className={`live ${liveFonts[preset.slug]}`} data-live={preset.slug}>
      <div className="lv-page">
        <div className="lv-nav">
          <span className="lv-logo">{title}</span>
          <span className="lv-links">
            {preset.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
          <span className="lv-btn lv-nav-btn">{first}</span>
          <span className="lv-burger" />
        </div>
        <div className="lv-hero">
          <div className="lv-art-box">{art ? liveArt[preset.slug] : null}</div>
          <div className="lv-copy">
            <p className="lv-h">{fill(preset.headline, town)}</p>
            <p className="lv-sub">{fill(liveCopy[preset.slug], town)}</p>
            <p className="lv-btns">
              <span className="lv-btn">{first}</span>
              <span className="lv-btn lv-btn-2">{second}</span>
            </p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
