/**
 * The one-minute self-check on /free-website-check/. Each line is something a business owner can
 * see for themselves on their own phone, with the first thing to try when the answer is no.
 */
export const selfChecks: { id: string; statement: string; fix: string }[] = [
  {
    id: "fast",
    statement: "It opens in about three seconds on your phone, with Wi-Fi off.",
    fix: "Oversized photos are the usual cause. Shrink those before anything else.",
  },
  {
    id: "found",
    statement: "Searching for what you do plus your town brings you up.",
    fix: "Claim your free Google Business Profile and fill in every field.",
  },
  {
    id: "clear",
    statement: "The first screen says what you do and where you work.",
    fix: "Put both in the headline. Google reads it, and so do customers.",
  },
  {
    id: "readable",
    statement: "You can read every page on your phone without zooming in.",
    fix: "Set the text to at least 16 pixels. Older templates often go smaller.",
  },
  {
    id: "thumbs",
    statement: "Buttons and menus are easy to hit with your thumb.",
    fix: "Give each one its own space, at least the size of a fingertip.",
  },
  {
    id: "tap-to-call",
    statement: "Tapping your phone number starts a call.",
    fix: "Make the number a real link, not part of a picture.",
  },
  {
    id: "photos",
    statement: "It shows real photos of your work, your place, or your people.",
    fix: "A few phone photos from last week beat any stock photo.",
  },
  {
    id: "reviews",
    statement: "Someone new can find reviews from your customers on it.",
    fix: "Link to your Google reviews, or quote a couple with permission.",
  },
];
