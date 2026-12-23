export const site = {
  name: "5280 Web Solutions",
  shortName: "5280",
  url: "https://5280webs.com",
  domain: "5280webs.com",
  locale: "en_US",
  // The slogan. It is the homepage headline (live text over the hero photo, one entry per line)
  // and the line under the logo in the footer. Change it here and both follow.
  tagline: "Websites that elevate your business.",
  taglineLines: ["Websites that", "elevate", "your business."],
  description:
    "Professional websites for Front Range small businesses, designed, built, and looked after by a local developer. Monthly plans or a one-time build, from Fort Collins to Colorado Springs.",
  founder: "Kohlton Luper",
  founderTitle: "Founder & Web Developer",
  phone: "7202606089",
  phoneDisplay: "720-260-6089",
  phoneHref: "tel:+17202606089",
  smsHref: "sms:+17202606089",
  email: "kohlton@5280webs.com",
  emailHref: "mailto:kohlton@5280webs.com",
  // The footer shows the address capitalized; everything else still uses email/emailHref above.
  footerEmail: "Kohlton@5280webs.com",
  footerEmailHref: "mailto:Kohlton@5280webs.com",
  region: "Front Range, Colorado",
  // Google Business Profile (place ID ChIJG0IhN9wQpQ0RwsHmb3F-96M). The profile link is the schema
  // sameAs; the review link opens Google's "write a review" box. Empty = no Google links shown.
  googleProfileUrl: "https://www.google.com/maps?cid=11815051173103583682",
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJG0IhN9wQpQ0RwsHmb3F-96M",
  // Also set as openingHoursSpecification in components/JsonLd.tsx; change both together.
  hours: "Mon–Fri, 8am–6pm",
  replyTime: "one business day",
  // Web3Forms access key: delivers form submissions to the email above.
  // Public by design (it only allows sending to this inbox).
  web3formsKey: "46846766-3c9d-485e-8921-8f6765032b96",
  // TODO(Kohlton): Cal.com booking link for the intro call, e.g. "kohlton/intro-call". Empty = show "call or text" instead.
  calLink: "",
  // TODO(Kohlton): GoatCounter site code (the "code" in code.goatcounter.com). Empty = no analytics script at all.
  goatcounterCode: "",
  // Google Analytics 4 measurement ID (starts with "G-"). Public by design. Empty = no Google tag at all.
  gaMeasurementId: "G-YZGZZ7XY8Q",
  // Microsoft Clarity project ID (heatmaps and session recordings). Public by design. Empty = no Clarity script
  // and no Clarity paragraph in the privacy policy. Off since 2026-10-03: its third-party cookies held
  // Lighthouse "Best Practices" at 77, and the old project (yqk7iful74) was deleted.
  clarityProjectId: "",
  // North to south, so lists read like the drive down I-25.
  cities: [
    "Fort Collins",
    "Loveland",
    "Greeley",
    "Longmont",
    "Boulder",
    "Broomfield",
    "Westminster",
    "Arvada",
    "Denver",
    "Lakewood",
    "Golden",
    "Aurora",
    "Centennial",
    "Littleton",
    "Highlands Ranch",
    "Parker",
    "Castle Rock",
    "Monument",
    "Colorado Springs",
  ],
};

/**
 * Share-card fields every page keeps. A page that sets its own `openGraph` replaces the
 * layout's whole block (Next doesn't merge it), so it spreads these back in.
 */
export const openGraphBase = {
  locale: site.locale,
  type: "website" as const,
  siteName: site.name,
  images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: websites for Front Range small businesses` }],
};

/**
 * Homepage hero, 404 page and share image: a moonlit peak over a pine-ringed lake. Supplied by
 * Kohlton (1672 × 941). The headline is live text laid over it, never part of the picture.
 */
export const heroPhoto = {
  src: "/moonlit-peak.jpg",
  alt: "A snow-capped Colorado peak under a full moon, with pine forest running down to a still lake",
  // Desktop fills the hero. Phones show a band about 480px tall cropped from the 16:9 photo,
  // which is roughly 850 CSS px of picture, so ask for that rather than the screen width.
  sizes: "(min-width: 1024px) 100vw, 850px",
};
