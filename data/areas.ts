export type Area = {
  slug: string;
  city: string;
  region: string;
  nearby: string[];
  intro: string;
  local: string;
  /** Trades to show examples for, by slug (data/industries.ts). */
  trades: string[];
};

/**
 * Service-area pages. Each city gets its own copy so the pages are genuinely
 * useful to locals, not the same page with the name swapped.
 */
export const areas: Area[] = [
  {
    slug: "denver",
    city: "Denver",
    region: "Denver metro",
    nearby: ["Englewood", "Glendale", "Wheat Ridge", "Commerce City", "Edgewater"],
    intro:
      "Denver has no shortage of contractors, and people compare you to the next one on the list in about ten seconds on their phone. Your website needs to win those ten seconds.",
    local:
      "From bungalow remodels near Tennyson to new roofs across the metro, Denver homeowners look you up before they call. We build sites that load fast, look sharp on a phone, and make it obvious how to call or ask for an estimate. We're local and can meet in person anywhere in the city.",
    trades: ["contractors", "kitchens-baths", "roofing", "painting"],
  },
  {
    slug: "aurora",
    city: "Aurora",
    region: "East metro",
    nearby: ["Centennial", "Parker", "Commerce City", "Southlands"],
    intro:
      "Aurora is one of the biggest and most diverse cities in Colorado, with older neighborhoods that need work and new ones still going up.",
    local:
      "Whether you fix up ranches off East Colfax, build fences near Southlands, or run a crew in the new subdivisions out east, a clean, professional website helps new neighbors find and trust you. We keep what you do, where you work, and how to reach you front and center.",
    trades: ["home-builders", "fencing", "concrete", "hvac"],
  },
  {
    slug: "lakewood",
    city: "Lakewood",
    region: "West metro",
    nearby: ["Golden", "Wheat Ridge", "Morrison", "Littleton"],
    intro:
      "Lakewood sits right between downtown Denver and the foothills, with plenty of established neighborhoods where somebody always needs a roof, a deck, or a new kitchen.",
    local:
      "Lakewood's landscapers, deck builders, and remodelers rely on local word of mouth. A good website backs that up when someone searches your name after a referral. We focus on clear services, real photos, and a Google Business Profile that matches your site.",
    trades: ["landscaping", "decks", "contractors", "siding"],
  },
  {
    slug: "boulder",
    city: "Boulder",
    region: "Boulder County",
    nearby: ["Louisville", "Lafayette", "Superior", "Longmont"],
    intro:
      "Boulder customers expect polish. They're used to well-designed brands, and a dated website can make great work look like an afterthought.",
    local:
      "From additions near Pearl Street to decks up against the foothills, Boulder contractors need sites that match the quality of what they build. We build fast, clean, modern sites around photos of your own jobs.",
    trades: ["windows-doors", "decks", "masonry", "flooring"],
  },
  {
    slug: "fort-collins",
    city: "Fort Collins",
    region: "Northern Colorado",
    nearby: ["Loveland", "Windsor", "Greeley", "Timnath", "Wellington"],
    intro:
      "Fort Collins has a strong buy-local culture. People want to hire someone from around here, and they need to find you online first.",
    local:
      "Builders, trades, and home service companies across Northern Colorado all compete for the same local searches. We make sure your site and Google profile say exactly what you do and where you do it, so the buy-local crowd knows you're here.",
    trades: ["home-builders", "plumbing", "electrical", "landscaping"],
  },
  {
    slug: "colorado-springs",
    city: "Colorado Springs",
    region: "Pikes Peak region",
    nearby: ["Monument", "Fountain", "Manitou Springs", "Falcon", "Castle Rock"],
    intro:
      "Colorado Springs is growing fast, and new residents look for every trade (plumbers, roofers, fence builders) on their phones first.",
    local:
      "From Old Colorado City to the new neighborhoods on the east side, Springs contractors need to be easy to find and easy to contact. We build sites that load fast, say where you work, and make calling you the obvious next step.",
    trades: ["roofing", "excavation", "framing", "plumbing"],
  },
];
