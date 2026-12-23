/**
 * The blueprint builder on /blueprint/: a visitor types their business name and picks an
 * industry, and we draw the plan for their home page as a blueprint, not a design.
 * Each industry starts with the features its customers look for (from the must-haves
 * on its industry page), and the visitor can add, remove, and reorder sections.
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
  /** Short label drawn on the blueprint. */
  tag: string;
  /** One line on what it does, in the customer's terms. */
  legend: string;
  variant: BlockVariant;
  rows?: [string, string][];
  items?: string[];
  button?: string;
  /** A page this feature adds to the sitemap. */
  page?: string;
  /** Where it sits in the "Add a feature" menu. An industry's own blocks leave this out. */
  group?: FeatureGroup;
};

export type BlueprintPreset = {
  slug: string;
  chip: string;
  /** "church", used in "See a church concept we built" and the status line. */
  noun: string;
  /** What people type to find one, when "{noun} near me" isn't it. */
  search?: string;
  example: string;
  headline: string;
  ctas: [string, string];
  nav: string[];
  /** Industry-specific sections: the defaults first, then extras for the tray. */
  blocks: Block[];
  defaults: string[];
  /** Common extras that this industry already covers another way. */
  skip?: string[];
  /** Pages every site of this kind has, besides Home and any a feature adds. */
  pages: string[];
  /** Closest concept project, for "See a ___ concept we built". */
  project?: string;
};

/** How the "Add a feature" menu is sorted. An industry's own features come first, under "For your ___". */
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
  { id: "industry", label: "For your {noun}" },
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
    legend: "Tips and stories that help you show up on Google",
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
    example: "Front Range Remodeling",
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
        legend: "A page for each service, so you show up for specific searches",
        variant: "cards",
        items: ["Remodels", "Decks", "Repairs"],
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
        items: ["Decking", "Siding", "Windows"],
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
    project: "helix-frame-siding",
  },
  {
    slug: "restaurants",
    chip: "Restaurant",
    noun: "restaurant",
    example: "Blue Spruce Kitchen",
    headline: "Made from scratch in {town}.",
    ctas: ["See the menu", "Order pickup"],
    nav: ["Menu", "Hours", "Events"],
    blocks: [
      {
        id: "hours",
        tag: "Hours",
        legend: "Hours and holiday closures up front",
        variant: "rows",
        rows: [
          ["Today", "11am–9pm"],
          ["Happy hour", "3–6pm"],
        ],
      },
      {
        id: "menu",
        tag: "Menu",
        legend: "A phone-friendly menu page that's easy to update",
        variant: "rows",
        rows: [
          ["Green chile burger", "$16"],
          ["Street tacos", "$13"],
        ],
        page: "Menu",
      },
      {
        id: "order",
        tag: "Order & reserve",
        legend: "Links to your ordering, delivery, and reservation services",
        variant: "callout",
        button: "Order pickup · Reserve",
      },
      {
        id: "photos",
        tag: "Food photos",
        legend: "Photos that make people hungry",
        variant: "gallery",
      },
      {
        id: "directions",
        tag: "Directions",
        legend: "Directions and parking notes",
        variant: "map",
      },
      {
        id: "private",
        tag: "Private events",
        legend: "Catering or private event inquiry form",
        variant: "form",
        items: ["Date", "Guests"],
        button: "Inquire",
        page: "Private events",
      },
      {
        id: "events",
        tag: "Events",
        legend: "Live music, trivia, and specials",
        variant: "bars",
        page: "Events",
      },
      {
        id: "specials",
        tag: "Weekly specials",
        legend: "Taco Tuesday, Friday fish fry, and whatever's next",
        variant: "rows",
        rows: [
          ["Tuesday", "Taco night"],
          ["Friday", "Fish fry"],
        ],
      },
      {
        id: "catering",
        tag: "Catering",
        legend: "Catering menus for offices, weddings, and parties",
        variant: "cards",
        items: ["Office", "Wedding", "Party"],
        page: "Catering",
      },
      {
        id: "chef",
        tag: "Meet the chef",
        legend: "The people behind the food",
        variant: "team",
      },
      {
        id: "dietary",
        tag: "Dietary icons",
        legend: "Gluten-free, vegan, and dairy-free marked on the menu",
        variant: "chips",
        items: ["GF", "Vegan", "DF"],
      },
      {
        id: "waitlist",
        tag: "Join the waitlist",
        legend: "Guests join the waitlist from their phone",
        variant: "callout",
        button: "Join the waitlist",
      },
    ],
    defaults: ["hours", "menu", "order", "photos", "directions"],
    skip: ["gallery", "map", "calendar", "pricing", "booking"],
    pages: ["About", "Contact"],
    project: "ditch-rider-brewing",
  },
  {
    slug: "churches",
    chip: "Church",
    noun: "church",
    example: "Pine Ridge Church",
    headline: "You're welcome here.",
    ctas: ["Plan your visit", "Watch live"],
    nav: ["Visit", "Sermons", "Give"],
    blocks: [
      {
        id: "sunday",
        tag: "This Sunday",
        legend:
          "Plan-your-visit info: service times, parking, and kids' check-in",
        variant: "rows",
        rows: [
          ["Services", "9:00 · 11:00"],
          ["Kids check-in", "8:45"],
        ],
        page: "Plan a visit",
      },
      {
        id: "sermons",
        tag: "Latest sermon",
        legend:
          "A sermon page that shows your latest YouTube videos automatically",
        variant: "media",
        page: "Sermons",
      },
      {
        id: "events",
        tag: "Events",
        legend: "Events calendar for services, small groups, and youth nights",
        variant: "bars",
        page: "Events",
      },
      {
        id: "give",
        tag: "Give online",
        legend: "Online giving through Tithe.ly, Pushpay, or Planning Center",
        variant: "chips",
        items: ["$25", "$50", "$100"],
        page: "Give",
      },
      {
        id: "prayer",
        tag: "Prayer & connect",
        legend: "Prayer request and connect-card forms",
        variant: "form",
        items: ["Name", "Request"],
        button: "Send",
      },
      {
        id: "live",
        tag: "Livestream",
        legend: "A livestream link that's easy to find on Sunday morning",
        variant: "callout",
        button: "▶ Watch live",
      },
      {
        id: "ministries",
        tag: "Ministries",
        legend: "Ministry pages for kids, students, groups, and outreach",
        variant: "cards",
        items: ["Kids", "Students", "Groups"],
        page: "Ministries",
      },
      {
        id: "staff",
        tag: "Staff",
        legend: "Staff and leadership bios, with a way to reach each of them",
        variant: "team",
        page: "Staff",
      },
      {
        id: "new",
        tag: "New here?",
        legend: "A friendly first step for first-time guests",
        variant: "callout",
        button: "I'm new",
      },
      {
        id: "beliefs",
        tag: "What we believe",
        legend: "Your statement of faith, in plain words",
        variant: "bars",
        page: "Beliefs",
      },
      {
        id: "groups",
        tag: "Small groups",
        legend: "Small groups people can find and join",
        variant: "cards",
        items: ["Men", "Women", "Couples"],
        page: "Groups",
      },
      {
        id: "serve",
        tag: "Serve",
        legend: "Volunteer teams and a way to sign up",
        variant: "form",
        items: ["Name", "Team"],
        button: "Join",
      },
      {
        id: "reading",
        tag: "Reading plan",
        legend: "A Bible reading plan to follow along with the teaching",
        variant: "chips",
        items: ["Day 1", "Day 2", "Day 3"],
      },
    ],
    defaults: ["sunday", "sermons", "events", "give", "prayer"],
    skip: [
      "team",
      "calendar",
      "store",
      "pricing",
      "memberships",
      "financing",
      "specials",
    ],
    pages: ["About", "Contact"],
    project: "lamplight-bible-church",
  },
  {
    slug: "salons-barbers",
    chip: "Salon",
    noun: "salon",
    example: "Juniper Hair Studio",
    headline: "Look like you, only better.",
    ctas: ["Book now", "See our work"],
    nav: ["Services", "Team", "Gallery"],
    blocks: [
      {
        id: "book",
        tag: "Book now",
        legend: "A Book Now button connected to your booking app",
        variant: "slots",
        items: ["9:30", "11:00", "1:15", "3:45"],
      },
      {
        id: "services",
        tag: "Services & prices",
        legend: "Your services and price list",
        variant: "rows",
        rows: [
          ["Cut & style", "$"],
          ["Color", "$$"],
        ],
        page: "Services",
      },
      {
        id: "work",
        tag: "Our work",
        legend: "A gallery of your work",
        variant: "gallery",
        page: "Gallery",
      },
      {
        id: "stylists",
        tag: "Stylists",
        legend: "Stylist or barber profiles",
        variant: "team",
        page: "Team",
      },
      {
        id: "visit",
        tag: "Hours & location",
        legend: "Hours, location, and parking",
        variant: "map",
      },
      {
        id: "insta",
        tag: "Instagram",
        legend: "Links to your Instagram, with your latest posts",
        variant: "social",
      },
      {
        id: "newclient",
        tag: "New client offer",
        legend: "A first-visit offer that gets people in the chair",
        variant: "callout",
        button: "20% off your first visit",
      },
      {
        id: "products",
        tag: "Products we use",
        legend: "The product lines you use and sell",
        variant: "products",
      },
      {
        id: "bridal",
        tag: "Bridal & events",
        legend: "Wedding and event bookings for the whole party",
        variant: "form",
        items: ["Date", "Party size"],
        button: "Inquire",
        page: "Bridal",
      },
    ],
    defaults: ["book", "services", "work", "stylists", "visit"],
    skip: ["gallery", "team", "map", "social", "booking", "pricing", "hours"],
    pages: ["About", "Contact"],
  },
  {
    slug: "fitness",
    chip: "Gym",
    noun: "gym",
    example: "Elevation Strength",
    headline: "Your first class is on us.",
    ctas: ["Book a free class", "See the schedule"],
    nav: ["Classes", "Coaches", "Membership"],
    blocks: [
      {
        id: "schedule",
        tag: "Class schedule",
        legend:
          "Class schedule connected to Mindbody, Glofox, Wodify, or your booking app",
        variant: "rows",
        rows: [
          ["Strength", "6:00 am"],
          ["HIIT", "12:15 pm"],
        ],
        page: "Schedule",
      },
      {
        id: "intro",
        tag: "Free class",
        legend: "An intro offer or free-class sign-up",
        variant: "callout",
        button: "Claim your free class",
      },
      {
        id: "membership",
        tag: "Memberships",
        legend: "A membership and pricing page",
        variant: "cards",
        items: ["Drop-in", "Monthly", "Annual"],
        page: "Membership",
      },
      {
        id: "coaches",
        tag: "Coaches",
        legend: "Coach and instructor profiles",
        variant: "team",
        page: "Coaches",
      },
      {
        id: "space",
        tag: "The space",
        legend: "Photos and video of your space and classes",
        variant: "gallery",
      },
      {
        id: "stories",
        tag: "Member stories",
        legend: "Member stories and results",
        variant: "quotes",
      },
      {
        id: "challenge",
        tag: "Challenges",
        legend: "A six-week challenge people can sign up for",
        variant: "callout",
        button: "Join the 6-week challenge",
      },
      {
        id: "transformations",
        tag: "Transformations",
        legend: "Member before-and-afters, with their permission",
        variant: "compare",
      },
      {
        id: "kids",
        tag: "Kids & teen classes",
        legend: "Classes for younger members",
        variant: "cards",
        items: ["Kids", "Teens", "Family"],
      },
      {
        id: "nutrition",
        tag: "Nutrition",
        legend: "Nutrition coaching and meal-plan tips",
        variant: "bars",
        page: "Nutrition",
      },
    ],
    defaults: ["schedule", "intro", "membership", "coaches", "space"],
    skip: [
      "team",
      "gallery",
      "reviews",
      "memberships",
      "booking",
      "beforeafter",
    ],
    pages: ["About", "Contact"],
  },
  {
    slug: "nonprofits",
    chip: "Nonprofit",
    noun: "nonprofit",
    example: "Front Range Food Share",
    headline: "Neighbors helping neighbors.",
    ctas: ["Donate", "Volunteer"],
    nav: ["Programs", "Events", "About"],
    blocks: [
      {
        id: "donate",
        tag: "Donate",
        legend:
          "A donate button on every page, connected to Givebutter, Donorbox, PayPal, or Stripe",
        variant: "chips",
        items: ["$25", "$50", "$100"],
        page: "Donate",
      },
      {
        id: "volunteer",
        tag: "Volunteer",
        legend: "A volunteer sign-up form",
        variant: "form",
        items: ["Name", "Email"],
        button: "Sign up",
        page: "Volunteer",
      },
      {
        id: "events",
        tag: "Events",
        legend: "An events and fundraiser calendar",
        variant: "bars",
        page: "Events",
      },
      {
        id: "impact",
        tag: "Our impact",
        legend: "Impact numbers and stories from the people you serve",
        variant: "cards",
        items: ["Families", "Meals", "Volunteers"],
      },
      {
        id: "help",
        tag: "Get help",
        legend: "A Get Help page for the people you serve, in plain language",
        variant: "callout",
        button: "Get help",
        page: "Get help",
      },
      {
        id: "board",
        tag: "Board & staff",
        legend: "Board, staff, and 501(c)(3) details for donors who check",
        variant: "team",
      },
      {
        id: "updates",
        tag: "Email sign-up",
        legend: "Newsletter sign-up so supporters hear from you",
        variant: "email",
      },
      {
        id: "monthly",
        tag: "Monthly giving",
        legend: "Recurring gifts that keep the lights on",
        variant: "chips",
        items: ["$10/mo", "$25/mo", "$50/mo"],
      },
      {
        id: "sponsors",
        tag: "Sponsors",
        legend: "Thank your sponsors with their logos",
        variant: "logos",
        items: ["Sponsor", "Sponsor", "Sponsor"],
      },
      {
        id: "wishlist",
        tag: "Wish list",
        legend: "What you need donated right now",
        variant: "rows",
        rows: [
          ["Canned goods", "Needed"],
          ["Winter coats", "Needed"],
        ],
      },
      {
        id: "report",
        tag: "Annual report",
        legend: "Your annual report and financials, one click away",
        variant: "callout",
        button: "Read our annual report",
      },
    ],
    defaults: ["donate", "volunteer", "events", "impact", "help"],
    skip: [
      "team",
      "newsletter",
      "calendar",
      "store",
      "pricing",
      "memberships",
      "financing",
      "specials",
    ],
    pages: ["About", "Contact"],
  },
  {
    slug: "auto-shops",
    chip: "Auto shop",
    noun: "auto shop",
    example: "Summit Auto Care",
    headline: "Honest repairs, done today.",
    ctas: ["Book service", "Call now"],
    nav: ["Services", "About", "Contact"],
    blocks: [
      {
        id: "hours",
        tag: "Hours & location",
        legend: "Hours and location at the top of the page",
        variant: "rows",
        rows: [
          ["Today", "7am–6pm"],
          ["Saturday", "8am–2pm"],
        ],
      },
      {
        id: "menu",
        tag: "Service menu",
        legend: "A service menu with your prices",
        variant: "rows",
        rows: [
          ["Oil change", "$"],
          ["Brakes", "$$"],
        ],
        page: "Services",
      },
      {
        id: "request",
        tag: "Appointment request",
        legend: "An appointment or quote request form for repairs",
        variant: "form",
        items: ["Vehicle", "Service"],
        button: "Request",
      },
      {
        id: "directions",
        tag: "Call & directions",
        legend: "One-tap directions and call buttons",
        variant: "callout",
        button: "Call · Directions",
      },
      {
        id: "proof",
        tag: "Reviews & certifications",
        legend: "Reviews and certifications",
        variant: "quotes",
      },
      {
        id: "fleet",
        tag: "Fleet sign-up",
        legend: "Membership or fleet sign-up",
        variant: "form",
        items: ["Company", "Vehicles"],
        button: "Sign up",
        page: "Fleet",
      },
      {
        id: "warranty",
        tag: "Warranty",
        legend: "Your parts and labor warranty, up front",
        variant: "callout",
        button: "24-month / 24k warranty",
      },
      {
        id: "shuttle",
        tag: "Shuttle & loaners",
        legend: "How customers get around while you work",
        variant: "rows",
        rows: [
          ["Shuttle", "Free"],
          ["Loaner", "By request"],
        ],
      },
      {
        id: "makes",
        tag: "Makes we service",
        legend: "The makes and models you work on",
        variant: "logos",
        items: ["Domestic", "Asian", "European"],
      },
      {
        id: "status",
        tag: "Repair status",
        legend: "Customers check on their car without calling",
        variant: "form",
        items: ["Phone number"],
        button: "Check",
      },
    ],
    defaults: ["hours", "menu", "request", "directions", "proof"],
    skip: ["reviews", "map", "quote", "pricing", "hours"],
    pages: ["About", "Contact"],
  },
  {
    slug: "retail",
    chip: "Shop",
    noun: "shop",
    example: "Aspen & Oak Goods",
    headline: "Local finds, made in Colorado.",
    ctas: ["Shop online", "Visit the store"],
    nav: ["Shop", "Events", "Visit"],
    blocks: [
      {
        id: "featured",
        tag: "Featured products",
        legend: "Featured products and brands",
        variant: "products",
        page: "Shop",
      },
      {
        id: "visit",
        tag: "Visit us",
        legend: "Hours, holiday hours, directions, and parking",
        variant: "rows",
        rows: [
          ["Today", "10am–6pm"],
          ["Parking", "Out back"],
        ],
      },
      {
        id: "sales",
        tag: "Sales & events",
        legend: "A sales and events section that's easy to update",
        variant: "bars",
        page: "Events",
      },
      {
        id: "giftcards",
        tag: "Gift cards",
        legend: "Gift cards, or a small online store with Square or Shopify",
        variant: "callout",
        button: "Buy a gift card",
      },
      {
        id: "updates",
        tag: "Email sign-up",
        legend: "Newsletter sign-up for sales and new arrivals",
        variant: "email",
      },
      {
        id: "social",
        tag: "Instagram",
        legend: "Links to your Instagram and Facebook",
        variant: "social",
      },
      {
        id: "arrivals",
        tag: "New arrivals",
        legend: "What just came in, updated each week",
        variant: "products",
      },
      {
        id: "categories",
        tag: "Shop by category",
        legend: "Big, simple buttons for each part of the store",
        variant: "cards",
        items: ["Home", "Gifts", "Kids"],
      },
      {
        id: "makers",
        tag: "Meet the makers",
        legend: "The local makers and artists you carry",
        variant: "team",
      },
      {
        id: "pickup",
        tag: "Curbside pickup",
        legend: "Order online and pick up at the curb",
        variant: "callout",
        button: "Order for pickup",
      },
    ],
    defaults: ["featured", "visit", "sales", "giftcards", "updates"],
    skip: ["newsletter", "map", "store", "hours"],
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
    slug: "cleaning",
    chip: "Cleaning",
    noun: "cleaning service",
    example: "Bright House Cleaning",
    headline: "Come home to clean.",
    ctas: ["Get a price", "Book a clean"],
    nav: ["Services", "Prices", "About"],
    blocks: [
      {
        id: "cleans",
        tag: "Services",
        legend: "A service list for homes, offices, and move-outs",
        variant: "cards",
        items: ["Homes", "Offices", "Move-outs"],
        page: "Services",
      },
      {
        id: "estimate",
        tag: "Instant estimate",
        legend: "Starting prices or an estimate form",
        variant: "form",
        items: ["Bedrooms", "Bathrooms"],
        button: "See my price",
      },
      {
        id: "checklist",
        tag: "What's included",
        legend: "What's-included checklists",
        variant: "rows",
        rows: [
          ["Kitchen", "✓"],
          ["Bathrooms", "✓"],
          ["Inside the oven", "Ask us"],
        ],
      },
      {
        id: "insured",
        tag: "Insured & bonded",
        legend: "Insurance and bonding details",
        variant: "rows",
        rows: [
          ["Insured", "✓"],
          ["Bonded", "✓"],
          ["Background-checked", "✓"],
        ],
      },
      {
        id: "recurring",
        tag: "Regular cleaning",
        legend: "Recurring cleaning sign-up",
        variant: "chips",
        items: ["Weekly", "Every 2 weeks", "Monthly"],
      },
      {
        id: "area",
        tag: "Service area",
        legend: "A list of the towns you serve",
        variant: "map",
        page: "Service areas",
      },
    ],
    defaults: ["cleans", "estimate", "checklist", "insured", "recurring"],
    skip: ["quote", "map", "pricing"],
    pages: ["About", "Contact"],
  },
  {
    slug: "health-wellness",
    chip: "Health & wellness",
    noun: "health practice",
    search: "physical therapy near me",
    example: "Foothill Physical Therapy",
    headline: "Feel like yourself again.",
    ctas: ["Book a visit", "New patients"],
    nav: ["Care", "Insurance", "About"],
    blocks: [
      {
        id: "conditions",
        tag: "What we treat",
        legend: "Service and condition pages that help you show up in local searches",
        variant: "cards",
        items: ["Back pain", "Sports injuries", "Headaches"],
        page: "Conditions",
      },
      {
        id: "visitbook",
        tag: "Book now",
        legend: "A Book Now button connected to Jane, SimplePractice, or your scheduling system",
        variant: "slots",
        items: ["8:00", "9:30", "1:00", "4:15"],
      },
      {
        id: "insurance",
        tag: "Insurance & prices",
        legend: "Insurance accepted and self-pay prices",
        variant: "rows",
        rows: [
          ["Most major plans", "Accepted"],
          ["Paying yourself", "$"],
        ],
        page: "Insurance",
      },
      {
        id: "providers",
        tag: "Providers",
        legend: "Provider bios with credentials",
        variant: "team",
        page: "Providers",
      },
      {
        id: "newpatient",
        tag: "New patients",
        legend: "A new-patient page: what to bring and what to expect",
        variant: "steps",
        items: ["Book", "Meet", "Move"],
        page: "New patients",
      },
      {
        id: "portal",
        tag: "Patient portal",
        legend: "Links to your secure patient portal, so private details never go through a web form",
        variant: "callout",
        button: "Open the patient portal",
      },
    ],
    defaults: ["conditions", "visitbook", "insurance", "providers", "newpatient"],
    skip: ["team", "booking", "pricing", "how"],
    pages: ["About", "Contact"],
  },
  {
    slug: "professional-services",
    chip: "Law & tax",
    noun: "firm",
    search: "tax help near me",
    example: "Ridgeline Tax & Law",
    headline: "Straight answers, on time.",
    ctas: ["Book a consultation", "What we handle"],
    nav: ["Services", "People", "Articles"],
    blocks: [
      {
        id: "practice",
        tag: "Practice areas",
        legend: "A page for each service or practice area",
        variant: "cards",
        items: ["Taxes", "Wills", "Small business"],
        page: "Services",
      },
      {
        id: "people",
        tag: "People",
        legend: "Team bios with credentials and licenses",
        variant: "team",
        page: "People",
      },
      {
        id: "consult",
        tag: "Consultation request",
        legend: "A consultation booking or request form",
        variant: "form",
        items: ["Name", "What's going on"],
        button: "Request a time",
      },
      {
        id: "portal",
        tag: "Client portal",
        legend: "Links to your secure client portal for documents",
        variant: "callout",
        button: "Open the client portal",
      },
      {
        id: "articles",
        tag: "Articles & deadlines",
        legend: "Articles and deadline reminders, like tax season dates",
        variant: "bars",
        page: "Articles",
      },
      {
        id: "licenses",
        tag: "Licenses & disclosures",
        legend: "Required disclaimers and licensing details",
        variant: "rows",
        rows: [
          ["Licensed in", "Colorado"],
          ["Bar and CPA numbers", "Listed"],
        ],
      },
    ],
    defaults: ["practice", "people", "articles", "portal", "consult"],
    skip: ["team", "blog", "quote"],
    pages: ["About", "Contact"],
  },
  {
    slug: "pet-services",
    chip: "Pet care",
    noun: "groomer",
    example: "Good Dog Grooming",
    headline: "Clean dogs. Happy people.",
    ctas: ["Book a groom", "See prices"],
    nav: ["Services", "Prices", "Gallery"],
    blocks: [
      {
        id: "sizes",
        tag: "Prices by size",
        legend: "A service menu with prices by size or breed",
        variant: "rows",
        rows: [
          ["Small", "$"],
          ["Medium", "$$"],
          ["Very long", "$$$"],
        ],
        page: "Prices",
      },
      {
        id: "clients",
        tag: "Happy clients",
        legend: "A photo gallery of happy clients",
        variant: "gallery",
        page: "Gallery",
      },
      {
        id: "groombook",
        tag: "Book online",
        legend: "Online booking or a request form",
        variant: "slots",
        items: ["8:00", "10:00", "12:30", "3:00"],
      },
      {
        id: "rules",
        tag: "Before you come in",
        legend: "Vaccination and new-client requirements",
        variant: "rows",
        rows: [
          ["Rabies vaccine", "Needed"],
          ["First visit", "Meet and greet"],
        ],
      },
      {
        id: "boarding",
        tag: "Boarding",
        legend: "Boarding and holiday availability notes",
        variant: "rows",
        rows: [
          ["Thanksgiving week", "Full"],
          ["Winter break", "3 spots"],
        ],
      },
      {
        id: "area",
        tag: "Service area",
        legend: "A service-area list for mobile services",
        variant: "map",
      },
    ],
    defaults: ["sizes", "clients", "groombook", "rules", "boarding"],
    skip: ["gallery", "map", "booking", "pricing"],
    pages: ["About", "Contact"],
  },
  {
    slug: "childcare-education",
    chip: "Childcare",
    noun: "preschool",
    example: "Little Pines Preschool",
    headline: "A good place to be little.",
    ctas: ["Book a tour", "See our programs"],
    nav: ["Programs", "Tuition", "Parents"],
    blocks: [
      {
        id: "programs",
        tag: "Programs",
        legend: "Programs by age, with daily schedules",
        variant: "cards",
        items: ["Toddlers", "Preschool", "Pre-K"],
        page: "Programs",
      },
      {
        id: "day",
        tag: "A day here",
        legend: "The daily schedule, from drop-off to pickup",
        variant: "rows",
        rows: [
          ["9:00", "Circle time"],
          ["10:30", "Outside"],
          ["12:00", "Lunch, then a nap"],
        ],
      },
      {
        id: "licensed",
        tag: "Licensed & safe",
        legend: "Colorado licensing and staff credentials",
        variant: "rows",
        rows: [
          ["Colorado licensed", "✓"],
          ["Background-checked", "✓"],
          ["CPR certified", "✓"],
        ],
      },
      {
        id: "classrooms",
        tag: "Classrooms",
        legend: "A photo gallery of classrooms and outdoor space",
        variant: "gallery",
      },
      {
        id: "tour",
        tag: "Tour & waitlist",
        legend: "Tour booking and an enrollment or waitlist form",
        variant: "form",
        items: ["Child's age", "Best day"],
        button: "Book a tour",
      },
      {
        id: "tuition",
        tag: "Tuition",
        legend: "Tuition and enrollment details",
        variant: "rows",
        rows: [
          ["Full week", "$$"],
          ["Three days", "$"],
        ],
        page: "Tuition",
      },
      {
        id: "closures",
        tag: "Closures",
        legend: "Snow-day closures, the handbook, and the calendar, in one place for parents",
        variant: "bars",
        page: "Parents",
      },
    ],
    defaults: ["programs", "day", "licensed", "classrooms", "tour"],
    skip: ["gallery", "contact", "quote", "booking", "pricing", "news", "store", "specials"],
    pages: ["About", "Contact"],
  },
  {
    slug: "real-estate",
    chip: "Real estate",
    noun: "real estate",
    search: "realtor near me",
    example: "Homestead & Main",
    headline: "Find your street.",
    ctas: ["Search homes", "What's mine worth?"],
    nav: ["Neighborhoods", "Sold", "About"],
    blocks: [
      {
        id: "hoods",
        tag: "Neighborhood guides",
        legend: "Neighborhood and community pages",
        variant: "cards",
        items: ["Berkeley", "Park Hill", "Golden"],
        page: "Neighborhoods",
      },
      {
        id: "worth",
        tag: "Home value",
        legend: "A \"What's my home worth?\" request form",
        variant: "form",
        items: ["Your address", "Email"],
        button: "Find out",
      },
      {
        id: "sold",
        tag: "Recent sales",
        legend: "Recent sales and client reviews",
        variant: "rows",
        rows: [
          ["Brick bungalow", "Sold"],
          ["Downtown condo", "Sold"],
          ["Ranch with a view", "Sold"],
        ],
        page: "Sold",
      },
      {
        id: "listings",
        tag: "Listing search",
        legend: "Links to your brokerage's listing search",
        variant: "callout",
        button: "Search every home for sale",
      },
      {
        id: "market",
        tag: "Market updates",
        legend: "Market updates for the areas you work, so you show up when people search them",
        variant: "bars",
        page: "Market updates",
      },
      {
        id: "rentals",
        tag: "Rentals",
        legend: "For property managers: available rentals, applications, and maintenance requests",
        variant: "rows",
        rows: [
          ["Two-bedroom duplex", "Open June 1"],
          ["Studio by the park", "Open now"],
        ],
        page: "Rentals",
      },
      {
        id: "disclosures",
        tag: "Disclosures",
        legend: "Brokerage details and required disclosures",
        variant: "rows",
        rows: [
          ["Brokerage", "Listed"],
          ["Equal housing", "✓"],
        ],
      },
    ],
    defaults: ["hoods", "worth", "sold", "market", "listings"],
    skip: ["blog", "quote", "pricing", "store"],
    pages: ["About", "Contact"],
  },
  {
    slug: "photographers-events",
    chip: "Photo & events",
    noun: "photographer",
    example: "Long Exposure Studio",
    headline: "The day, the way it felt.",
    ctas: ["Check my date", "See galleries"],
    nav: ["Galleries", "Pricing", "Venues"],
    blocks: [
      {
        id: "portfolio",
        tag: "Galleries",
        legend: "Fast-loading portfolio galleries",
        variant: "gallery",
        page: "Galleries",
      },
      {
        id: "packages",
        tag: "Packages",
        legend: "Packages and starting prices",
        variant: "cards",
        items: ["Two hours", "Half day", "Full day"],
        page: "Pricing",
      },
      {
        id: "kindwords",
        tag: "Reviews",
        legend: "Reviews from past clients",
        variant: "quotes",
      },
      {
        id: "date",
        tag: "Check my date",
        legend: "An inquiry form with date, location, and details",
        variant: "form",
        items: ["Date", "Place"],
        button: "Check my date",
      },
      {
        id: "venue",
        tag: "Venue walk-through",
        legend: "For venues: capacity, floor plans, and a virtual walk-through",
        variant: "media",
        button: "⟲ Walk through",
        page: "Venues",
      },
      {
        id: "vendors",
        tag: "Vendors we like",
        legend: "A preferred vendor page",
        variant: "logos",
        items: ["Florist", "Baker", "Band"],
      },
    ],
    defaults: ["portfolio", "packages", "kindwords", "venue", "date"],
    skip: ["gallery", "reviews", "contact", "quote", "booking", "pricing", "tour360"],
    pages: ["About", "Contact"],
  },
  {
    slug: "breweries-bars",
    chip: "Brewery or bar",
    noun: "taproom",
    example: "Cottonwood Taproom",
    headline: "Pull up a stool.",
    ctas: ["What's on tap", "Book a party"],
    nav: ["Taps", "Events", "Visit"],
    blocks: [
      {
        id: "taps",
        tag: "On tap",
        legend: "A tap list or menu that's easy to update, or synced from Untappd",
        variant: "rows",
        rows: [
          ["Pale ale", "5.2%"],
          ["Red ale", "5.8%"],
          ["Oatmeal stout", "6.1%"],
        ],
        page: "Taps",
      },
      {
        id: "tonight",
        tag: "Events & food trucks",
        legend: "An events and food truck calendar",
        variant: "bars",
        page: "Events",
      },
      {
        id: "patio",
        tag: "Hours & patio",
        legend: "Hours, directions, parking, and patio details",
        variant: "rows",
        rows: [
          ["Today", "Noon to ten"],
          ["Dogs on the patio", "Always"],
        ],
      },
      {
        id: "party",
        tag: "Private parties",
        legend: "A private event and group booking form",
        variant: "form",
        items: ["Date", "How many"],
        button: "Book the back room",
        page: "Private events",
      },
      {
        id: "merch",
        tag: "Merch & to-go",
        legend: "An online store for merch, gift cards, or crowler and bottle pre-orders",
        variant: "products",
        page: "Shop",
      },
      {
        id: "age",
        tag: "Age check",
        legend: "An age check where it's needed",
        variant: "chips",
        items: ["Under 21", "21 or over"],
      },
    ],
    defaults: ["taps", "tonight", "patio", "merch", "party"],
    skip: ["hours", "map", "calendar", "store", "pricing", "booking"],
    pages: ["About", "Contact"],
    project: "ditch-rider-brewing",
  },
  {
    slug: "outdoor-recreation",
    chip: "Outfitter",
    noun: "outfitter",
    search: "rafting near me",
    example: "Big Eddy River Trips",
    headline: "Get on the river.",
    ctas: ["Book a trip", "See the trips"],
    nav: ["Trips", "What to bring", "Find us"],
    blocks: [
      {
        id: "trips",
        tag: "Trips",
        legend: "Trips, tours, or rentals with prices and skill levels",
        variant: "cards",
        items: ["Mellow half day", "Big water", "Overnight"],
        page: "Trips",
      },
      {
        id: "tripbook",
        tag: "Book online",
        legend: "Online booking connected to FareHarbor, Peek, or your booking system",
        variant: "calendar",
      },
      {
        id: "bring",
        tag: "What to bring",
        legend: "What to bring, waivers, and cancellation policies",
        variant: "rows",
        rows: [
          ["Shoes that can get wet", "You"],
          ["Wetsuit and helmet", "Us"],
          ["Sense of humor", "Both"],
        ],
        page: "What to bring",
      },
      {
        id: "conditions",
        tag: "Conditions",
        legend: "Seasonal hours and conditions updates",
        variant: "stats",
        rows: [
          ["48°", "Water today"],
          ["Good", "River level"],
        ],
      },
      {
        id: "photos",
        tag: "Trip photos",
        legend: "Photo and video galleries",
        variant: "gallery",
      },
      {
        id: "meet",
        tag: "Meeting spot",
        legend: "Directions and meeting-spot details for out-of-towners",
        variant: "map",
        page: "Find us",
      },
    ],
    defaults: ["trips", "conditions", "tripbook", "bring", "meet"],
    skip: ["gallery", "map", "booking", "calendar", "pricing"],
    pages: ["About", "Contact"],
  },
];

/** "a gym", "an auto shop". */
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
