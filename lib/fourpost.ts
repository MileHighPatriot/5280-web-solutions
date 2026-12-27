import { Familjen_Grotesk } from "next/font/google";

/** The typeface of Fourpost, the made-up company in the before and after. It's below the fold, so it isn't preloaded. */
export const fourpost = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-fourpost",
  display: "swap",
  preload: false,
});
