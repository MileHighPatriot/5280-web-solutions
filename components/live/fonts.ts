import {
  Big_Shoulders,
  Bowlby_One,
  Bricolage_Grotesque,
  Caprasimo,
  Fredoka,
  Gloock,
  Grandstander,
  Instrument_Serif,
  Josefin_Sans,
  Kanit,
  Knewave,
  Libre_Caslon_Display,
  Marcellus,
  Newsreader,
  Outfit,
  Titan_One,
  Ultra,
  Young_Serif,
} from "next/font/google";

/**
 * Each preview site has its own headline face, so no two look related. None are preloaded: the
 * browser fetches a font only when a site that uses it is on screen.
 */
const youngSerif = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const caprasimo = Caprasimo({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const newsreader = Newsreader({ subsets: ["latin"], weight: "500", variable: "--lv-font", preload: false });
const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const bowlby = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const fredoka = Fredoka({ subsets: ["latin"], weight: "600", variable: "--lv-font", preload: false });
// Kanit is italic only here. Safari skips an italic face unless the text asks for italic, so its
// theme also sets --lv-style (app/styles/live-more.css).
const kanit = Kanit({ subsets: ["latin"], weight: "700", style: "italic", variable: "--lv-font", preload: false });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "800",
  variable: "--lv-font",
  preload: false,
});
const outfit = Outfit({ subsets: ["latin"], weight: "700", variable: "--lv-font", preload: false });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const caslon = Libre_Caslon_Display({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const titan = Titan_One({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const grandstander = Grandstander({ subsets: ["latin"], weight: "800", variable: "--lv-font", preload: false });
const josefin = Josefin_Sans({ subsets: ["latin"], weight: "600", variable: "--lv-font", preload: false });
const shoulders = Big_Shoulders({ subsets: ["latin"], weight: "800", variable: "--lv-font", preload: false });
const ultra = Ultra({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });
const knewave = Knewave({ subsets: ["latin"], weight: "400", variable: "--lv-font", preload: false });

export const liveFonts: Record<string, string> = {
  contractors: youngSerif.variable,
  "home-builders": josefin.variable,
  "kitchens-baths": gloock.variable,
  framing: shoulders.variable,
  roofing: ultra.variable,
  siding: caslon.variable,
  decks: caprasimo.variable,
  landscaping: bricolage.variable,
  fencing: titan.variable,
  concrete: outfit.variable,
  excavation: bowlby.variable,
  masonry: marcellus.variable,
  hvac: fredoka.variable,
  plumbing: grandstander.variable,
  electrical: kanit.variable,
  painting: knewave.variable,
  flooring: instrument.variable,
  "windows-doors": newsreader.variable,
};
