/**
 * The website planner on /blueprint/: a visitor types their business name and picks a
 * trade, and we lay out the plan for their home page. It's a plan, not a design.
 * Each trade starts with the features its customers look for (from the must-haves
 * on its page), and the visitor can add, remove, and reorder sections.
 * `{town}` is filled in from the form. No pricing here on purpose.
 */

import { curly } from "@/lib/text";

export type BlockVariant =
  | "rows"
  | "cards"
  | "media"
  | "bars"
  | "chips"
  | "form"
  | "gallery"
  | "slots"
  | "map"
  | "quotes"
  | "faq"
  | "email"
  | "team"
  | "callout"
  | "products"
  | "social"
  | "stats"
  | "steps"
  | "logos"
  | "compare"
  | "chat"
  | "banner"
  | "calendar"
  | "split";

export type Block = {
  id: string;
  /** Short label on the plan. */
  tag: string;
  /** One line on what it does, in the customer's terms. */
  legend: string;
  variant: BlockVariant;
  rows?: [string, string][];
  items?: string[];
  button?: string;
  /** A page this feature adds to the sitemap. */
  page?: string;
  /** Where it sits in the "Add a feature" menu. A trade's own blocks leave this out. */
  group?: FeatureGroup;
};

export type BlueprintPreset = {
  slug: string;
  chip: string;
  /** "plumber", used in "a plumber website" and the like. */
  noun: string;
  /** What people type to find one, when "{noun} near me" isn't it. */
  search?: string;
  example: string;
  headline: string;
  ctas: [string, string];
  nav: string[];
  /** The trade's own sections: the defaults first, then extras for the tray. */
  blocks: Block[];
  defaults: string[];
  /** Common extras that this trade already covers another way. */
  skip?: string[];
  /** Pages every site of this kind has, besides Home and any a feature adds. */
  pages: string[];
};

/** How the "Add a feature" menu is sorted. A trade's own features come first, under "For a ___". */
export type FeatureGroup =
  | "industry"
  | "touch"
  | "trust"
  | "show"
  | "sell"
  | "return"
  | "info"
  | "extras";

export const featureGroups: { id: FeatureGroup; label: string }[] = [
  { id: "industry", label: "For {trade}" },
  { id: "touch", label: "Get in touch" },
  { id: "trust", label: "Build trust" },
  { id: "show", label: "Show your work" },
  { id: "sell", label: "Sell & book" },
  { id: "return", label: "Bring them back" },
  { id: "info", label: "Helpful info" },
  { id: "extras", label: "Page extras" },
];

/** Extras any business can add. */
export const commonBlocks: Block[] = [
  // Get in touch
  {
    id: "contact",
    tag: "Contact form",
    legend: "A contact form that sends messages to your inbox",
    variant: "form",
    items: ["Name", "Email"],
    button: "Send",
    group: "touch",
  },
  {
    id: "callbar",
    tag: "Tap to call",
    legend: "A call button that stays on screen on phones",
    variant: "callout",
    button: "Tap to call",
    group: "touch",
  },
  {
    id: "chat",
    tag: "Live chat",
    legend: "A chat bubble so visitors can ask a quick question",
    variant: "chat",
    group: "touch",
  },
  {
    id: "text",
    tag: "Text us",
    legend: "Customers can text you right from the site",
    variant: "callout",
    button: "Text us",
    group: "touch",
  },
  {
    id: "quote",
    tag: "Quote request",
    legend: "A quick quote form, with room for photos",
    variant: "form",
    items: ["Details", "Photos"],
    button: "Get quote",
    group: "touch",
  },
  {
    id: "hours",
    tag: "Hours",
    legend: "Your hours, with holiday closures that update themselves",
    variant: "rows",
    rows: [
      ["Mon–Fri", "8–6"],
      ["Saturday", "9–2"],
    ],
    group: "touch",
  },
  {
    id: "map",
    tag: "Directions",
    legend: "Map, directions, and parking notes",
    variant: "map",
    group: "touch",
  },

  // Build trust
  {
    id: "reviews",
    tag: "Reviews",
    legend: "Your Google reviews, shown right on your site",
    variant: "quotes",
    group: "trust",
  },
  {
    id: "rating",
    tag: "Star rating",
    legend: "Your star rating and review count, near the top",
    variant: "stats",
    rows: [
      ["4.9", "Stars"],
      ["212", "Reviews"],
    ],
    group: "trust",
  },
  {
    id: "stats",
    tag: "By the numbers",
    legend: "Years in business, jobs done, happy customers",
    variant: "stats",
    rows: [
      ["15", "Years"],
      ["1,200", "Customers"],
      ["98%", "Would return"],
    ],
    group: "trust",
  },
  {
    id: "why",
    tag: "Why choose us",
    legend: "Three reasons to pick you, in plain words",
    variant: "cards",
    items: ["Local", "On time", "Fair"],
    group: "trust",
  },
  {
    id: "awards",
    tag: "Awards & badges",
    legend: "Awards, memberships, and certifications",
    variant: "logos",
    items: ["Award", "BBB", "Certified"],
    group: "trust",
  },
  {
    id: "press",
    tag: "As seen in",
    legend: "Logos of the news, magazines, and podcasts that covered you",
    variant: "logos",
    items: ["News", "Magazine", "Podcast"],
    group: "trust",
  },
  {
    id: "guarantee",
    tag: "Our guarantee",
    legend: "Your promise, in one sentence, where people can see it",
    variant: "callout",
    button: "100% satisfaction guarantee",
    group: "trust",
  },
  {
    id: "story",
    tag: "Our story",
    legend: "How you started, told as a short timeline",
    variant: "steps",
    items: ["2009", "2016", "Today"],
    page: "About",
    group: "trust",
  },
  {
    id: "team",
    tag: "Team",
    legend: "Team profiles with photos and short bios",
    variant: "team",
    page: "Team",
    group: "trust",
  },
  {
    id: "videoreviews",
    tag: "Video reviews",
    legend: "Short videos of real customers",
    variant: "media",
    button: "▶ Customer video",
    group: "trust",
  },
  {
    id: "stories",
    tag: "Customer stories",
    legend: "Real customers: the problem, what you did, the result",
    variant: "bars",
    page: "Stories",
    group: "trust",
  },

  // Show your work
  {
    id: "gallery",
    tag: "Photo gallery",
    legend: "Photos of your work, your space, and your people",
    variant: "gallery",
    page: "Gallery",
    group: "show",
  },
  {
    id: "beforeafter",
    tag: "Before & after",
    legend: "A slider that shows the before and the after",
    variant: "compare",
    group: "show",
  },
  {
    id: "videotour",
    tag: "Video tour",
    legend: "A short video walk-through of your place",
    variant: "media",
    button: "▶ Video tour",
    group: "show",
  },
  {
    id: "tour360",
    tag: "360° tour",
    legend: "A virtual tour people can look around in",
    variant: "media",
    button: "⟲ 360° tour",
    group: "show",
  },
  {
    id: "featured",
    tag: "Featured project",
    legend: "One standout job, with a photo and the story behind it",
    variant: "split",
    group: "show",
  },
  {
    id: "social",
    tag: "Instagram",
    legend: "Your latest Instagram posts",
    variant: "social",
    group: "show",
  },

  // Sell & book
  {
    id: "booking",
    tag: "Online booking",
    legend: "Customers pick a time and book themselves",
    variant: "slots",
    items: ["9:00", "10:30", "1:00", "3:30"],
    group: "sell",
  },
  {
    id: "store",
    tag: "Online store",
    legend: "A small online store with Square or Shopify",
    variant: "products",
    page: "Shop",
    group: "sell",
  },
  {
    id: "giftcards",
    tag: "Gift cards",
    legend: "Gift cards people can buy and send online",
    variant: "callout",
    button: "Buy a gift card",
    group: "sell",
  },
  {
    id: "specials",
    tag: "Specials & coupons",
    legend: "This month's deals, easy for you to change",
    variant: "chips",
    items: ["10% off", "Free", "2 for 1"],
    group: "sell",
  },
  {
    id: "memberships",
    tag: "Memberships",
    legend: "Membership plans people can join online",
    variant: "cards",
    items: ["Basic", "Plus", "VIP"],
    page: "Membership",
    group: "sell",
  },
  {
    id: "pricing",
    tag: "Price list",
    legend: "A simple price list, so people know what to expect",
    variant: "rows",
    rows: [
      ["Basic", "$"],
      ["Premium", "$$"],
    ],
    page: "Pricing",
    group: "sell",
  },
  {
    id: "pay",
    tag: "Pay online",
    legend: "Customers pay an invoice or a deposit online",
    variant: "form",
    items: ["Invoice #", "Amount"],
    button: "Pay",
    group: "sell",
  },
  {
    id: "financing",
    tag: "Financing",
    legend: "Payment plans for bigger purchases",
    variant: "callout",
    button: "Check your options",
    group: "sell",
  },

  // Bring them back
  {
    id: "newsletter",
    tag: "Email sign-up",
    legend: "Newsletter sign-up so customers hear from you",
    variant: "email",
    group: "return",
  },
  {
    id: "calendar",
    tag: "Events calendar",
    legend: "A calendar of what's coming up",
    variant: "calendar",
    page: "Events",
    group: "return",
  },
  {
    id: "blog",
    tag: "Blog",
    legend: "Tips, answers, and stories from the job",
    variant: "bars",
    page: "Blog",
    group: "return",
  },
  {
    id: "news",
    tag: "News & updates",
    legend: "A news page that's easy to post to",
    variant: "bars",
    page: "News",
    group: "return",
  },
  {
    id: "rewards",
    tag: "Rewards program",
    legend: "Points or punch cards that bring people back",
    variant: "callout",
    button: "Join rewards",
    group: "return",
  },
  {
    id: "referral",
    tag: "Refer a friend",
    legend: "Customers send a friend your way",
    variant: "form",
    items: ["Friend's email"],
    button: "Send",
    group: "return",
  },
  {
    id: "youtube",
    tag: "YouTube channel",
    legend: "Your latest videos, pulled in automatically",
    variant: "media",
    button: "▶ Latest video",
    group: "return",
  },
  {
    id: "facebook",
    tag: "Facebook feed",
    legend: "Your latest Facebook posts",
    variant: "social",
    group: "return",
  },

  // Helpful info
  {
    id: "faq",
    tag: "FAQ",
    legend: "Answers to the questions customers ask most",
    variant: "faq",
    page: "FAQ",
    group: "info",
  },
  {
    id: "how",
    tag: "How it works",
    legend: "What happens first, next, and last, in three steps",
    variant: "steps",
    items: ["Call", "Plan", "Done"],
    group: "info",
  },
  {
    id: "area",
    tag: "Service area",
    legend: "A map and list of the towns you serve",
    variant: "map",
    page: "Service areas",
    group: "info",
  },
  {
    id: "downloads",
    tag: "Forms & downloads",
    legend: "Forms and PDFs people can grab before they come in",
    variant: "rows",
    rows: [
      ["New customer form", "PDF"],
      ["Brochure", "PDF"],
    ],
    group: "info",
  },
  {
    id: "policies",
    tag: "Policies",
    legend: "Cancellations, payments, and the fine print, in plain words",
    variant: "rows",
    rows: [
      ["Cancellations", "24 hr"],
      ["Payment", "All cards"],
    ],
    group: "info",
  },
  {
    id: "spanish",
    tag: "En español",
    legend: "Your site in English and Spanish",
    variant: "chips",
    items: ["English", "Español"],
    group: "info",
  },
  {
    id: "careers",
    tag: "Now hiring",
    legend: "Open jobs and an easy way to apply",
    variant: "callout",
    button: "See open jobs",
    page: "Careers",
    group: "info",
  },

  // Page extras
  {
    id: "announce",
    tag: "Announcement bar",
    legend: "A slim bar for news, closures, or a sale",
    variant: "banner",
    button: "Closed Monday for the holiday",
    group: "extras",
  },
  {
    id: "cta",
    tag: "Call-to-action banner",
    legend: "A bold banner that asks for the next step",
    variant: "callout",
    button: "Get started today",
    group: "extras",
  },
  {
    id: "split",
    tag: "Image & text",
    legend: "A big photo beside a few lines about you",
    variant: "split",
    group: "extras",
  },
  {
    id: "logos",
    tag: "Partner logos",
    legend: "A strip of the brands and partners you work with",
    variant: "logos",
    items: ["Partner", "Partner", "Partner"],
    group: "extras",
  },
  {
    id: "bigquote",
    tag: "Big quote",
    legend: "One standout line from a customer, big and bold",
    variant: "quotes",
    group: "extras",
  },
  {
    id: "countdown",
    tag: "Countdown",
    legend: "A countdown to your big event, sale, or opening",
    variant: "chips",
    items: ["12 d", "04 h", "33 m"],
    group: "extras",
  },
  {
    id: "videobanner",
    tag: "Video banner",
    legend: "A full-width video that plays quietly in the background",
    variant: "media",
    button: "▶ Background video",
    group: "extras",
  },
];

export const blueprintPresets: BlueprintPreset[] = [
  {
    slug: "contractors",
    chip: "Contractor",
    noun: "contractor",
    example: "Twelve Penny Remodeling",
    headline: "Built right the first time.",
    ctas: ["Get an estimate", "Call now"],
    nav: ["Services", "Projects", "About"],
    blocks: [
      {
        id: "estimate",
        tag: "Estimate request",
        legend: "Estimate request form that emails you the details",
        variant: "form",
        items: ["Project", "Town"],
        button: "Request",
      },
      {
        id: "trust",
        tag: "Licensed & insured",
        legend: "Licensing and insurance up front",
        variant: "rows",
        rows: [
          ["Licensed", "✓"],
          ["Insured", "✓"],
        ],
      },
      {
        id: "services",
        tag: "Services",
        legend: "A page for each service you offer",
        variant: "cards",
        items: ["Remodels", "Additions", "Repairs"],
        page: "Services",
      },
      {
        id: "projects",
        tag: "Project gallery",
        legend: "Project gallery organized by service",
        variant: "gallery",
        page: "Projects",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "prices",
        tag: "Price ranges",
        legend: "Published price ranges, so callers know what to expect",
        variant: "rows",
        rows: [
          ["Repairs", "$"],
          ["Remodels", "$$"],
        ],
      },
      {
        id: "emergency",
        tag: "Emergency line",
        legend: "An emergency call button and after-hours booking",
        variant: "callout",
        button: "24/7 emergency call",
      },
      {
        id: "warranty",
        tag: "Warranty",
        legend: "Your workmanship warranty, spelled out",
        variant: "callout",
        button: "5-year workmanship warranty",
      },
      {
        id: "materials",
        tag: "Materials we use",
        legend: "The products and materials you trust",
        variant: "logos",
        items: ["Lumber", "Siding", "Windows"],
      },
      {
        id: "process",
        tag: "Our process",
        legend: "From first call to final walk-through, step by step",
        variant: "steps",
        items: ["Estimate", "Build", "Walk-through"],
      },
      {
        id: "permits",
        tag: "Permits handled",
        legend: "What you handle for them: permits, inspections, cleanup",
        variant: "rows",
        rows: [
          ["Permits", "We pull them"],
          ["Cleanup", "Daily"],
        ],
      },
    ],
    defaults: ["estimate", "trust", "services", "projects", "area"],
    skip: ["gallery", "map", "contact", "quote", "pricing", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "home-builders",
    chip: "Home builder",
    noun: "home builder",
    example: "Mudroom Homes",
    headline: "Your street. Your house.",
    ctas: ["Talk to a builder", "See our homes"],
    nav: ["Homes", "Plans", "About"],
    blocks: [
      {
        id: "homes",
        tag: "Finished homes",
        legend: "Finished homes, each on its own page",
        variant: "gallery",
        page: "Homes",
      },
      {
        id: "plans",
        tag: "Floor plans",
        legend: "Floor plans people can open and print",
        variant: "cards",
        items: ["Ranch", "Two story", "Duplex"],
        page: "Floor plans",
      },
      {
        id: "build",
        tag: "How we build",
        legend: "How you build, from the first talk to move-in",
        variant: "steps",
        items: ["Plan", "Build", "Move in"],
      },
      {
        id: "lot",
        tag: "Got land?",
        legend: "A form for people with land, plans, or just an idea",
        variant: "form",
        items: ["Town", "What you have so far"],
        button: "Talk to a builder",
      },
      {
        id: "available",
        tag: "Available now",
        legend: "Homes and lots available now, easy to update",
        variant: "rows",
        rows: [
          ["Three-bedroom ranch", "Ready"],
          ["Corner lot", "Open"],
        ],
        page: "Available homes",
      },
      {
        id: "selections",
        tag: "Pick your finishes",
        legend: "The finishes buyers choose from, with photos",
        variant: "cards",
        items: ["Cabinets", "Floors", "Tile"],
      },
      {
        id: "ranges",
        tag: "Price ranges",
        legend: "What moves the price of a house up and down",
        variant: "rows",
        rows: [
          ["Ranch", "$$"],
          ["Two story", "$$$"],
        ],
      },
      {
        id: "after",
        tag: "After move-in",
        legend: "Your warranty, and what happens after move-in",
        variant: "rows",
        rows: [
          ["First year", "We walk it with you"],
          ["After that", "Call us"],
        ],
      },
    ],
    defaults: ["homes", "plans", "build", "lot", "available"],
    skip: ["gallery", "contact", "quote", "pricing", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "kitchens-baths",
    chip: "Kitchens & baths",
    noun: "kitchen and bath remodeler",
    search: "kitchen remodel near me",
    example: "Breadboard Kitchen & Bath",
    headline: "The room you live in.",
    ctas: ["Get an estimate", "See kitchens"],
    nav: ["Kitchens", "Baths", "About"],
    blocks: [
      {
        id: "rooms",
        tag: "Before & after",
        legend: "Before-and-after photos, sorted by room",
        variant: "compare",
        page: "Projects",
      },
      {
        id: "ranges",
        tag: "What it costs",
        legend: "Price ranges for kitchens and baths",
        variant: "rows",
        rows: [
          ["Bathroom", "$$"],
          ["Kitchen", "$$$"],
        ],
        page: "Pricing",
      },
      {
        id: "weeks",
        tag: "Week by week",
        legend: "What happens each week of a typical remodel",
        variant: "steps",
        items: ["Tear out", "Build back", "Cook dinner"],
      },
      {
        id: "finishes",
        tag: "Cabinets & counters",
        legend: "The cabinets, counters, and tile you work with",
        variant: "cards",
        items: ["Cabinets", "Counters", "Tile"],
      },
      {
        id: "measure",
        tag: "Estimate request",
        legend: "An estimate request form with photo upload",
        variant: "form",
        items: ["Which room", "Photos"],
        button: "Get an estimate",
      },
      {
        id: "showroom",
        tag: "Showroom",
        legend: "Showroom hours and directions",
        variant: "rows",
        rows: [
          ["Mon–Fri", "9–5"],
          ["Saturday", "By appointment"],
        ],
      },
      {
        id: "living",
        tag: "Living through it",
        legend: "How you keep the house livable while you work",
        variant: "rows",
        rows: [
          ["Dust walls", "Up the first day"],
          ["Cleanup", "Every night"],
        ],
      },
    ],
    defaults: ["rooms", "ranges", "weeks", "finishes", "measure"],
    skip: ["beforeafter", "pricing", "quote", "contact", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "framing",
    chip: "Framer",
    noun: "framing crew",
    search: "framing contractors near me",
    example: "Squared Away Framing",
    headline: "Plumb, level, square.",
    ctas: ["Send us plans", "Call now"],
    nav: ["Work", "Crew", "Hiring"],
    blocks: [
      {
        id: "walls",
        tag: "Open framing",
        legend: "Photos of open framing, sorted by type of job",
        variant: "gallery",
        page: "Work",
      },
      {
        id: "frame",
        tag: "What we frame",
        legend: "The jobs you take, with a photo of each",
        variant: "cards",
        items: ["Homes", "Additions", "Garages"],
      },
      {
        id: "crew",
        tag: "The crew",
        legend: "Crew size, insurance, and the biggest thing you've framed",
        variant: "stats",
        rows: [
          ["8", "Carpenters"],
          ["2", "Crews"],
        ],
      },
      {
        id: "bid",
        tag: "Bid request",
        legend: "A bid request form with plan upload",
        variant: "form",
        items: ["Address", "Plans"],
        button: "Send us plans",
      },
      {
        id: "opening",
        tag: "Next opening",
        legend: "When you can start, easy for you to change",
        variant: "rows",
        rows: [
          ["Next opening", "March"],
          ["Bids back", "Within a week"],
        ],
      },
      {
        id: "area",
        tag: "Where we frame",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
    ],
    defaults: ["walls", "frame", "crew", "bid", "area"],
    skip: ["gallery", "stats", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "roofing",
    chip: "Roofer",
    noun: "roofer",
    example: "Tall Ladder Roofing",
    headline: "Let it hail.",
    ctas: ["Get a roof check", "Call now"],
    nav: ["Repairs", "New roofs", "Towns"],
    blocks: [
      {
        id: "check",
        tag: "Roof check",
        legend: "A short form to ask for a roof check, day or night",
        variant: "form",
        items: ["Address", "What happened"],
        button: "Get a roof check",
      },
      {
        id: "storm",
        tag: "After a storm",
        legend: "What to do after hail, step by step",
        variant: "steps",
        items: ["Photos", "Estimate", "Repair"],
        page: "Storm damage",
      },
      {
        id: "roofs",
        tag: "Repairs & new roofs",
        legend: "A page for each kind of roof you work on",
        variant: "cards",
        items: ["Shingle", "Metal", "Flat"],
        page: "Services",
      },
      {
        id: "towns",
        tag: "Town pages",
        legend: "A page for every town you work",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "warranty",
        tag: "Warranty",
        legend: "Your workmanship warranty, spelled out",
        variant: "rows",
        rows: [
          ["Our work", "In writing"],
          ["The shingles", "From the maker"],
        ],
      },
      {
        id: "claims",
        tag: "Insurance claims",
        legend: "What you can and can't do on an insurance claim",
        variant: "rows",
        rows: [
          ["Photos & estimate", "We do it"],
          ["Filing the claim", "You do it"],
        ],
      },
    ],
    defaults: ["check", "storm", "roofs", "towns", "warranty"],
    skip: ["contact", "quote", "area", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "siding",
    chip: "Siding",
    noun: "siding company",
    example: "Lapline Siding",
    headline: "A new face for the old house.",
    ctas: ["Get an estimate", "See houses"],
    nav: ["Siding", "Houses", "About"],
    blocks: [
      {
        id: "houses",
        tag: "Before & after",
        legend: "Before-and-after photos of whole houses",
        variant: "compare",
        page: "Houses",
      },
      {
        id: "materials",
        tag: "Materials compared",
        legend: "Materials compared by cost, upkeep, and looks",
        variant: "rows",
        rows: [
          ["Vinyl", "$"],
          ["Engineered wood", "$$"],
          ["Fiber cement", "$$"],
        ],
        page: "Materials",
      },
      {
        id: "colors",
        tag: "Colors",
        legend: "Color choices people can look through",
        variant: "chips",
        items: ["Sage", "Barn red", "Slate"],
      },
      {
        id: "estimate",
        tag: "Estimate request",
        legend: "An estimate request form with photos of the house",
        variant: "form",
        items: ["Address", "Photos of the house"],
        button: "Get an estimate",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "hail",
        tag: "Hail damage",
        legend: "What to look for after a storm, and who to call",
        variant: "callout",
        button: "Ask for a hail check",
        page: "Hail damage",
      },
      {
        id: "trim",
        tag: "Trim & gutters",
        legend: "The other outside work you do",
        variant: "cards",
        items: ["Soffit", "Fascia", "Gutters"],
      },
    ],
    defaults: ["houses", "materials", "colors", "estimate", "area"],
    skip: ["beforeafter", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "decks",
    chip: "Decks & pavilions",
    noun: "deck builder",
    example: "Fourpost Decks & Pavilions",
    headline: "Stay out later.",
    ctas: ["Get an estimate", "See our decks"],
    nav: ["Decks", "Pavilions", "About"],
    blocks: [
      {
        id: "finished",
        tag: "Finished decks",
        legend: "A gallery sorted by decks, pergolas, and pavilions",
        variant: "gallery",
        page: "Projects",
      },
      {
        id: "boards",
        tag: "Wood or composite",
        legend: "Wood and composite, compared",
        variant: "rows",
        rows: [
          ["Cedar", "$$"],
          ["Composite", "$$$"],
        ],
        page: "Materials",
      },
      {
        id: "extras",
        tag: "Extras",
        legend: "Railings, stairs, lights, and other extras",
        variant: "cards",
        items: ["Railings", "Lights", "Stairs"],
      },
      {
        id: "yard",
        tag: "Estimate request",
        legend: "An estimate request form with photos of the yard",
        variant: "form",
        items: ["Size you have in mind", "Photos of the yard"],
        button: "Get an estimate",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "sizes",
        tag: "Price ranges",
        legend: "Price ranges by size and type",
        variant: "rows",
        rows: [
          ["12 by 16 deck", "$$"],
          ["Pavilion", "$$$"],
        ],
      },
      {
        id: "permits",
        tag: "Permits",
        legend: "Permits and inspections, explained",
        variant: "rows",
        rows: [
          ["Permit", "We pull it"],
          ["Inspection", "We're there for it"],
        ],
      },
    ],
    defaults: ["finished", "boards", "extras", "yard", "area"],
    skip: ["gallery", "pricing", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "landscaping",
    chip: "Landscaper",
    noun: "landscaper",
    example: "Bluestem Lawn & Garden",
    headline: "The best yard on the block.",
    ctas: ["Get a quote", "See our yards"],
    nav: ["Services", "Yards", "About"],
    blocks: [
      {
        id: "yards",
        tag: "Before & after",
        legend: "A before-and-after project gallery",
        variant: "compare",
        page: "Yards",
      },
      {
        id: "season",
        tag: "Seasonal services",
        legend: "Seasonal services you can swap in and out through the year",
        variant: "cards",
        items: ["Cleanups", "Sprinklers", "Snow"],
        page: "Services",
      },
      {
        id: "mowing",
        tag: "Weekly mowing",
        legend: "Recurring service sign-up",
        variant: "chips",
        items: ["Weekly", "Every 2 weeks", "Monthly"],
      },
      {
        id: "yardquote",
        tag: "Quote request",
        legend: "A quote request form with photo upload",
        variant: "form",
        items: ["What you need", "Photos"],
        button: "Get a quote",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "A list of the neighborhoods and towns you serve",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "plants",
        tag: "Plants we like",
        legend: "What grows well here, and what doesn't need much water",
        variant: "cards",
        items: ["Shade", "Sun", "Low water"],
      },
    ],
    defaults: ["yards", "season", "mowing", "yardquote", "area"],
    skip: ["beforeafter", "quote", "map", "contact"],
    pages: ["About", "Contact"],
  },
  {
    slug: "fencing",
    chip: "Fencing",
    noun: "fence company",
    example: "Stay Put Fence Co.",
    headline: "Good fences. Good dogs.",
    ctas: ["Get a price", "See our fences"],
    nav: ["Fences", "Gates", "Repairs"],
    blocks: [
      {
        id: "styles",
        tag: "Fence styles",
        legend: "A page for each style of fence",
        variant: "cards",
        items: ["Privacy", "Picket", "Split rail"],
        page: "Fences",
      },
      {
        id: "foot",
        tag: "Price by the foot",
        legend: "Price ranges by the foot",
        variant: "rows",
        rows: [
          ["Split rail", "$ a foot"],
          ["Cedar privacy", "$$ a foot"],
        ],
      },
      {
        id: "length",
        tag: "Estimate request",
        legend: "An estimate form that asks for length, height, and gates",
        variant: "form",
        items: ["Address", "About how many feet"],
        button: "Get a price",
      },
      {
        id: "gates",
        tag: "Gates & repairs",
        legend: "Repairs and gate fixes, listed on their own",
        variant: "chips",
        items: ["New gate", "Sagging gate", "Broken post"],
        page: "Repairs",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "lines",
        tag: "Before we dig",
        legend: "Property line, permit, and HOA questions, answered",
        variant: "rows",
        rows: [
          ["Property line", "You show us"],
          ["Calling 811", "We do it"],
        ],
      },
    ],
    defaults: ["styles", "foot", "gates", "length", "area"],
    skip: ["pricing", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "concrete",
    chip: "Concrete",
    noun: "concrete crew",
    search: "concrete contractors near me",
    example: "Broom & Float Concrete",
    headline: "Drive on it next week.",
    ctas: ["Get a quote", "See finishes"],
    nav: ["Driveways", "Patios", "Finishes"],
    blocks: [
      {
        id: "finishes",
        tag: "Finishes",
        legend: "Finishes shown side by side",
        variant: "cards",
        items: ["Broom", "Stamped", "Exposed"],
        page: "Finishes",
      },
      {
        id: "slabs",
        tag: "Finished slabs",
        legend: "Photos sorted by driveways, patios, walks, and garage floors",
        variant: "gallery",
        page: "Projects",
      },
      {
        id: "cure",
        tag: "When you can use it",
        legend: "Weather and cure times, in plain words",
        variant: "rows",
        rows: [
          ["Walk on it", "In a day or two"],
          ["Drive on it", "In about a week"],
        ],
      },
      {
        id: "size",
        tag: "Quote request",
        legend: "A quote form that asks for rough size and photos",
        variant: "form",
        items: ["Rough size", "Photos"],
        button: "Get a quote",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "tearout",
        tag: "Tear-out",
        legend: "What happens to the old slab",
        variant: "steps",
        items: ["Break it up", "Haul it off", "Pour new"],
      },
    ],
    defaults: ["finishes", "slabs", "cure", "size", "area"],
    skip: ["gallery", "contact", "quote", "map", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "excavation",
    chip: "Excavation",
    noun: "excavation crew",
    search: "excavation contractors near me",
    example: "Deep End Excavating",
    headline: "Big holes, neatly dug.",
    ctas: ["Get a bid", "See the machines"],
    nav: ["Services", "Machines", "About"],
    blocks: [
      {
        id: "digs",
        tag: "What we dig",
        legend: "What you dig, from foundations to one small trench",
        variant: "cards",
        items: ["Foundations", "Trenches", "Grading"],
        page: "Services",
      },
      {
        id: "machines",
        tag: "Machines",
        legend: "An equipment list with photos",
        variant: "rows",
        rows: [
          ["Mini excavator", "Fits a side gate"],
          ["Track loader", "Grading & hauling"],
        ],
        page: "Equipment",
      },
      {
        id: "locates",
        tag: "Before we dig",
        legend: "Utility locates and permits, explained",
        variant: "steps",
        items: ["811 marks lines", "We dig", "We haul"],
      },
      {
        id: "sitebid",
        tag: "Bid request",
        legend: "A bid form that takes plans and site photos",
        variant: "form",
        items: ["Address", "Plans or photos"],
        button: "Get a bid",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "small",
        tag: "Small jobs too",
        legend: "A page for homeowners who have never hired an excavator",
        variant: "chips",
        items: ["Stumps", "Drainage", "Post holes"],
        page: "For homeowners",
      },
      {
        id: "winter",
        tag: "Winter work",
        legend: "Snow removal or hauling, if that's your winter",
        variant: "rows",
        rows: [
          ["Snow removal", "By the season"],
          ["Hauling", "By the load"],
        ],
      },
    ],
    defaults: ["digs", "machines", "locates", "sitebid", "area"],
    skip: ["contact", "quote", "map", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "masonry",
    chip: "Masonry",
    noun: "mason",
    example: "Butter & Brick Masonry",
    headline: "Stacked to stay.",
    ctas: ["Send a photo", "See our work"],
    nav: ["Brick", "Stone", "Repairs"],
    blocks: [
      {
        id: "closeup",
        tag: "Up close",
        legend: "Large photos, sorted by brick, stone, block, and stucco",
        variant: "gallery",
        page: "Work",
      },
      {
        id: "builds",
        tag: "What we build",
        legend: "A page each for chimneys, fireplaces, walls, and steps",
        variant: "cards",
        items: ["Chimneys", "Walls", "Steps"],
        page: "Services",
      },
      {
        id: "match",
        tag: "Matching old brick",
        legend: "Repairs shown next to the original brick",
        variant: "compare",
        page: "Repairs",
      },
      {
        id: "crack",
        tag: "Send a photo",
        legend: "A form that takes photos of the problem",
        variant: "form",
        items: ["What's wrong", "Photos"],
        button: "Send a photo",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "stone",
        tag: "Veneer or full stone",
        legend: "Veneer and full stone, compared",
        variant: "rows",
        rows: [
          ["Veneer", "$$"],
          ["Full stone", "$$$"],
        ],
      },
    ],
    defaults: ["closeup", "builds", "match", "crack", "area"],
    skip: ["gallery", "beforeafter", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "hvac",
    chip: "Heating & cooling",
    noun: "heating and cooling company",
    search: "furnace repair near me",
    example: "Sixty-Eight Heating & Air",
    headline: "Sixty-eight and holding.",
    ctas: ["Call now", "Book a visit"],
    nav: ["Heating", "Cooling", "Tune-ups"],
    blocks: [
      {
        id: "noheat",
        tag: "Emergency line",
        legend: "Emergency and after-hours calls, up top",
        variant: "callout",
        button: "Call the emergency line",
      },
      {
        id: "heatcool",
        tag: "Heating & cooling",
        legend: "A page for each service, from furnaces to thermostats",
        variant: "cards",
        items: ["Furnaces", "AC", "Thermostats"],
        page: "Services",
      },
      {
        id: "tuneups",
        tag: "Tune-up plans",
        legend: "Your maintenance plans, with what each visit covers",
        variant: "rows",
        rows: [
          ["Fall", "Furnace check"],
          ["Spring", "AC check"],
        ],
        page: "Maintenance plans",
      },
      {
        id: "visit",
        tag: "Book a visit",
        legend: "Online booking for calls that can wait",
        variant: "slots",
        items: ["8–10", "10–12", "1–3", "3–5"],
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "replace",
        tag: "Repair or replace?",
        legend: "Help deciding between a repair and a new system",
        variant: "chips",
        items: ["Repair it", "Replace it", "Not sure"],
      },
    ],
    defaults: ["noheat", "heatcool", "tuneups", "visit", "area"],
    skip: ["booking", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "plumbing",
    chip: "Plumber",
    noun: "plumber",
    example: "Quarter Turn Plumbing",
    headline: "Drip, drip, done.",
    ctas: ["Call now", "Book a visit"],
    nav: ["Services", "Prices", "About"],
    blocks: [
      {
        id: "leak",
        tag: "Emergency line",
        legend: "Emergency and after-hours info up top",
        variant: "callout",
        button: "Call the after-hours line",
      },
      {
        id: "fixes",
        tag: "What we fix",
        legend: "A page for each service, from drains to water heaters",
        variant: "cards",
        items: ["Drains", "Leaks", "Water heaters"],
        page: "Services",
      },
      {
        id: "trip",
        tag: "Common prices",
        legend: "Your trip charge and common prices",
        variant: "rows",
        rows: [
          ["Trip charge", "$"],
          ["Water heater", "$$$"],
        ],
        page: "Prices",
      },
      {
        id: "visit",
        tag: "Book a visit",
        legend: "Online booking for jobs that can wait",
        variant: "slots",
        items: ["8–10", "10–12", "1–3", "3–5"],
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "license",
        tag: "License & insurance",
        legend: "License number and insurance, easy to find",
        variant: "rows",
        rows: [
          ["Licensed", "✓"],
          ["Insured", "✓"],
        ],
      },
      {
        id: "shutoff",
        tag: "Shut off the water",
        legend: "What to do until you get there",
        variant: "steps",
        items: ["Find the valve", "Quarter turn", "Call us"],
      },
    ],
    defaults: ["leak", "fixes", "trip", "visit", "area"],
    skip: ["booking", "pricing", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "electrical",
    chip: "Electrician",
    noun: "electrician",
    example: "Three Wire Electric",
    headline: "Flip it on.",
    ctas: ["Get an estimate", "Call now"],
    nav: ["Services", "Safety", "About"],
    blocks: [
      {
        id: "license",
        tag: "License & insurance",
        legend: "License number and insurance on every page",
        variant: "rows",
        rows: [
          ["Licensed", "✓"],
          ["Insured", "✓"],
        ],
      },
      {
        id: "jobs",
        tag: "What we do",
        legend: "Pages for panels, EV chargers, and lighting",
        variant: "cards",
        items: ["Panels", "EV chargers", "Lighting"],
        page: "Services",
      },
      {
        id: "small",
        tag: "Small jobs too",
        legend: "The jobs you take, big and small",
        variant: "chips",
        items: ["One outlet", "Ceiling fan", "Hot tub"],
      },
      {
        id: "panel",
        tag: "Estimate request",
        legend: "An estimate form with a photo of the panel",
        variant: "form",
        items: ["What you need", "Photo of the panel"],
        button: "Get an estimate",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "safety",
        tag: "Is it safe?",
        legend: "Safety questions, answered in plain words",
        variant: "rows",
        rows: [
          ["Warm outlet", "Stop using it"],
          ["Flickering lights", "Call us"],
        ],
        page: "Safety",
      },
    ],
    defaults: ["license", "jobs", "small", "panel", "area"],
    skip: ["contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "painting",
    chip: "Painter",
    noun: "painter",
    search: "house painters near me",
    example: "Wet Edge Painting",
    headline: "Good color. Clean lines.",
    ctas: ["Get a quote", "See colors"],
    nav: ["Interior", "Exterior", "Cabinets"],
    blocks: [
      {
        id: "kinds",
        tag: "What we paint",
        legend: "Interior, exterior, and cabinet work on separate pages",
        variant: "cards",
        items: ["Interior", "Exterior", "Cabinets"],
        page: "Services",
      },
      {
        id: "rooms",
        tag: "Rooms & houses",
        legend: "Photos sorted by room or by color",
        variant: "gallery",
        page: "Gallery",
      },
      {
        id: "covers",
        tag: "What's included",
        legend: "What a quote covers: prep, coats, and cleanup",
        variant: "rows",
        rows: [
          ["Prep & patching", "Included"],
          ["Coats", "Two"],
        ],
      },
      {
        id: "roomquote",
        tag: "Quote request",
        legend: "A quote form with room count and photos",
        variant: "form",
        items: ["How many rooms", "Photos"],
        button: "Get a quote",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "season",
        tag: "When we paint",
        legend: "Your exterior season, and what weather does to it",
        variant: "rows",
        rows: [
          ["Exteriors", "May to October"],
          ["Interiors", "All year"],
        ],
      },
      {
        id: "color",
        tag: "Color help",
        legend: "Help picking a color, if you offer it",
        variant: "chips",
        items: ["Warm", "Cool", "Bold"],
      },
    ],
    defaults: ["kinds", "rooms", "covers", "roomquote", "area"],
    skip: ["gallery", "contact", "quote", "map"],
    pages: ["About", "Contact"],
  },
  {
    slug: "flooring",
    chip: "Flooring",
    noun: "flooring company",
    example: "Sock Feet Floors",
    headline: "Slide across it.",
    ctas: ["Book a measure", "See floors"],
    nav: ["Floors", "Tile", "Refinishing"],
    blocks: [
      {
        id: "floors",
        tag: "Floors compared",
        legend: "Kinds of floor compared, with photos of each",
        variant: "cards",
        items: ["Hardwood", "Vinyl plank", "Tile"],
        page: "Floors",
      },
      {
        id: "rooms",
        tag: "Finished rooms",
        legend: "Finished rooms, sorted by material",
        variant: "gallery",
        page: "Rooms",
      },
      {
        id: "lines",
        tag: "What a quote covers",
        legend: "What a quote covers, line by line",
        variant: "rows",
        rows: [
          ["Material", "$$"],
          ["Labor", "$$"],
          ["Tear-out", "$"],
        ],
      },
      {
        id: "measure",
        tag: "Measure request",
        legend: "A form to ask for a measure",
        variant: "form",
        items: ["Which rooms", "Rough size"],
        button: "Book a measure",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "refinish",
        tag: "Refinishing",
        legend: "Refinishing and repairs on their own page",
        variant: "compare",
        page: "Refinishing",
      },
      {
        id: "days",
        tag: "How long it takes",
        legend: "How long it takes, and when they can walk on it",
        variant: "steps",
        items: ["Move it out", "Lay it down", "Walk on it"],
      },
    ],
    defaults: ["floors", "rooms", "lines", "measure", "area"],
    skip: ["gallery", "beforeafter", "pricing", "contact", "quote", "map", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "windows-doors",
    chip: "Windows & doors",
    noun: "window and door company",
    search: "window replacement near me",
    example: "Swing & Sash",
    headline: "Open up. Close tight.",
    ctas: ["Get an estimate", "See styles"],
    nav: ["Windows", "Doors", "About"],
    blocks: [
      {
        id: "styles",
        tag: "Styles",
        legend: "Styles of windows and doors, with photos",
        variant: "cards",
        items: ["Double-hung", "Casement", "Front doors"],
        page: "Styles",
      },
      {
        id: "installed",
        tag: "Installed prices",
        legend: "Installed price ranges",
        variant: "rows",
        rows: [
          ["One window", "$"],
          ["Front door", "$$"],
        ],
        page: "Pricing",
      },
      {
        id: "street",
        tag: "From the street",
        legend: "The same house, before and after",
        variant: "compare",
      },
      {
        id: "count",
        tag: "Estimate request",
        legend: "An estimate form that asks how many and what's wrong",
        variant: "form",
        items: ["How many", "What's wrong"],
        button: "Get an estimate",
      },
      {
        id: "area",
        tag: "Service area",
        legend: "Service-area map and city list",
        variant: "map",
        page: "Service areas",
      },
      {
        id: "ratings",
        tag: "Ratings explained",
        legend: "Glass and efficiency ratings, in plain words",
        variant: "rows",
        rows: [
          ["U-factor", "Lower holds more heat in"],
          ["SHGC", "Lower lets less sun in"],
        ],
      },
      {
        id: "day",
        tag: "Install day",
        legend: "What happens on install day",
        variant: "steps",
        items: ["Old one out", "New one in", "Cleaned up"],
      },
    ],
    defaults: ["styles", "installed", "street", "count", "area"],
    skip: ["beforeafter", "pricing", "contact", "quote", "map", "how"],
    pages: ["About", "Contact"],
  },
];

/** "a plumber", "an electrician". */
export const aNoun = (preset: BlueprintPreset) => `${/^[aeiou]/.test(preset.noun) ? "an" : "a"} ${preset.noun}`;

/** A block with its quotes made curly, ready to print. */
const typeset = (block: Block): Block => ({
  ...block,
  tag: curly(block.tag),
  legend: curly(block.legend),
  items: block.items?.map(curly),
  rows: block.rows?.map(([label, value]) => [curly(label), curly(value)]),
});

/** Every block a visitor can use for this preset: its own, then the common extras it doesn't already cover. */
export function blocksFor(preset: BlueprintPreset): Block[] {
  const own = preset.blocks.map((block) => ({
    ...block,
    group: "industry" as const,
  }));
  const ids = new Set(own.map((block) => block.id));
  const tags = new Set(own.map((block) => block.tag.toLowerCase()));
  return [
    ...own,
    ...commonBlocks.filter(
      (block) =>
        !ids.has(block.id) &&
        !tags.has(block.tag.toLowerCase()) &&
        !preset.skip?.includes(block.id),
    ),
  ].map(typeset);
}
