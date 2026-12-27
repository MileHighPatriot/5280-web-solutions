/**
 * What 5280 Web Solutions offers: eight services, all for contractors and the trades. Prices are in
 * data/pricing.ts.
 *
 * `status` is what the site tells people about each one:
 *   "now"      they can hire us for it today.
 *   "planned"  we plan to offer it. It says so wherever it's listed, and the buttons ask instead of order.
 * Change the word here and the menus, price lists, buttons, quote builder, contact form and FAQ follow.
 * Three lines are written by hand, so read those again too: the intro and the description in
 * app/services/page.tsx, and that page's share text in data/og.ts.
 */
export type Status = "now" | "planned";

export type ServiceId =
  | "websites"
  | "estimators"
  | "configurators"
  | "case-studies"
  | "marketing-packages"
  | "lumber-comparison"
  | "automation"
  | "custom-software";

export type Service = {
  /** Also what fills in the contact form: /contact/?plan=estimators */
  id: ServiceId;
  name: string;
  status: Status;
  /** One line, for lists and menus. */
  short: string;
  body: string;
  /** What the price covers, and what this isn't. */
  scope?: string;
  /** What to mention in the contact form's message box. */
  tellUs?: string;
  /** A product of ours that belongs to this service. */
  product?: { name: string; line: string };
};

export const services: Service[] = [
  {
    id: "websites",
    name: "Contractor websites and care",
    status: "now",
    short: "A custom website for your trade, then hosting, security, and edits on a monthly plan.",
    body: "A custom website that shows what you build, where you work, and how to reach you. Pay monthly and we look after it, or pay once for the build.",
  },
  {
    id: "estimators",
    name: "Interactive estimators",
    status: "planned",
    short: "A customer answers a few questions and sees a ballpark price, worked out from numbers you set.",
    body: "A customer answers a few questions and sees a ballpark price, worked out from numbers you set. We can set up one you buy from another company, run one of ours for you by the month, or build you a custom one. It stands on its own, so you can have one whether or not we built your website.",
    scope:
      "The custom price covers one tightly limited estimator. Private pricing systems, complex math, customer accounts, connections to other software, or owning it outright cost more. We agree on its questions, its math, and where it runs in writing first.",
  },
  {
    id: "configurators",
    name: "3D project configurators",
    status: "planned",
    short: "Customers turn a project around in 3D and, in a configurator, try set materials, colors, and sizes.",
    body: "A simple viewer puts a web-ready 3D model you already have on your website, so people can turn it around and zoom in. A limited configurator lets them try a set list of materials, colors, and sizes. Anything past that is fully custom, by quote.",
    scope:
      "Making the 3D model, hosting, upkeep, and features added later are separate unless we've put them in writing. It's for showing and choosing, not for engineering or permits.",
    product: {
      name: "Deck Studio",
      line: "Deck Studio is our product for decks. It's part of 5280 Web Solutions, not a separate company.",
    },
  },
  {
    id: "case-studies",
    name: "Project case studies",
    status: "now",
    short: "One finished job, written up with its photos as a page on your website.",
    body: "Pick a finished job you're proud of. We interview you about it, write its story, and put your photos in order. It becomes one page for your website: what the customer wanted, what you built, and how it came out. If we don't look after your site, we send you the words and photos, ready to post.",
    scope:
      "It covers one job. You give us photos we can use and accurate details, and you get the homeowner's OK before it goes up. Photography, filming, travel, ads, and big rewrites are separate. We agree in writing on what goes in it, and a finish date, before we start. If you don't have a website yet, we'd build that first.",
    tellUs: "The job, your website address if you have one, and what you'd like people to know about it.",
  },
  {
    id: "marketing-packages",
    name: "Project marketing packages",
    status: "planned",
    short: "One finished job, turned into a set of pieces you can post, print, or send.",
    body: "Take one finished job and use it more than once. It starts with everything in a project profile, put on your website. Then you get a branded PDF case study, a one-page sales sheet, five social media posts, and a description to reuse in your proposals.",
    scope:
      "It covers one job, with usable photos, accurate details, and the homeowner's OK from you. Photography, filming, travel, printing, ads, and big rewrites are separate.",
  },
  {
    id: "lumber-comparison",
    name: "Lumber bid comparison",
    status: "now",
    short: "The lumber quotes you've been given, lined up so you can see where they differ.",
    body: "Two suppliers can list the same job in different ways. The quick check is for one quote: we look it over and send you a short written note. The complete comparison goes line by line through two or three quotes for the same job: quantities, grades, lengths, specs, what's missing, and what each total comes to once that's added back. You get a spreadsheet, a short written summary, and a call to go over them.",
    scope:
      "We compare the quotes you send, up to three. If you have more, pick the three you want compared. Very large jobs, or quotes that don't match up, are priced separately. We agree on a finish date in writing before we start. We don't do takeoffs from plans, engineering, or the buying, and we don't promise a lower price.",
    tellUs: "What you're building, how many quotes you have, and when you need to decide.",
  },
  {
    id: "automation",
    name: "Business automation",
    status: "planned",
    short: "Repeated office tasks, set up so you don't do them by hand.",
    body: "Tell us the office task you're tired of doing by hand. We'll tell you whether it can run on its own, what it would take, and what it would cost.",
    scope:
      "The price covers the tasks we've agreed on in writing. Upkeep is up to you. If you want it, how much it covers and how fast we respond go in writing too. Software you pay another company for is separate.",
  },
  {
    id: "custom-software",
    name: "Custom contractor software",
    status: "planned",
    short: "A tool built around how your company works, when nothing on the market fits.",
    body: "For the job no other software does the way you need. We start with a conversation and tell you whether we're the right fit. Then a paid planning step puts what you need in writing, and we quote the build from that. You'll have the price of the planning step before it starts.",
    scope:
      "Maintenance after launch is monthly, and separate from the build. So is software you pay another company for.",
  },
];

export const serviceById = (id: ServiceId) => services.find((service) => service.id === id)!;

/** Everything besides websites, by who it's for. The services page, the contact form and the quote builder use these groups. */
export const serviceGroups: { title: string; items: Service[] }[] = [
  { title: "For your customers", items: (["estimators", "configurators"] as const).map(serviceById) },
  { title: "From your finished jobs", items: (["case-studies", "marketing-packages"] as const).map(serviceById) },
  {
    title: "For your office",
    items: (["lumber-comparison", "automation", "custom-software"] as const).map(serviceById),
  },
];

export const otherServices = serviceGroups.flatMap((group) => group.items);

/** Goes wherever a list has planned services in it. Empty once they're all open. */
const noteFor = (list: Service[]) => {
  const planned = list.filter((service) => service.status === "planned").length;
  if (!planned) return "";
  const which =
    planned === list.length ? "These are planned and not open yet." : "The ones marked planned aren't open yet.";
  return `${which} Ask about one, and we'll tell you where it stands.`;
};

/** For the list without websites, and for all eight. */
export const plannedNote = noteFor(otherServices);
export const plannedNoteForAll = noteFor(services);

/** The website work, a part at a time. The services page builds these four on its stage, in this order (lib/tour.ts). */
export type WebsitePart = {
  id: string;
  title: string;
  short: string;
  body: string;
  /** Ticked off beside it. */
  points: string[];
};

export const websiteParts: WebsitePart[] = [
  {
    id: "new-websites",
    title: "New websites",
    short: "No site yet, or starting over? We design and build one around how people find and hire a contractor.",
    body: "People look you up on their phone before they call. A new site gives them what they need: what you build, where you work, what your customers say, and a big button to call or ask for an estimate.",
    points: [
      "Custom design, not a stock template",
      "Built for phones first",
      "Buttons to call, text, or ask for an estimate",
      "Room for the kinds of work you want more of",
    ],
  },
  {
    id: "redesigns",
    title: "Website redesigns",
    short: "Already have a site that looks dated, loads slowly, or breaks on phones? We rebuild it.",
    body: "A slow site that's hard to use on a phone gives people a reason to leave. We keep what's working, like your domain, your words, and your photos, and fix what isn't.",
    points: [
      "Keep your domain",
      "Rewrite unclear copy in plain English",
      "Replace slow page builders with a fast, modern build",
      "Send old links to the right new page",
    ],
  },
  {
    id: "hosting-care",
    title: "Hosting & care",
    short: "We keep your site online, secure, and up to date, so it's one less thing on your plate.",
    body: "Websites need upkeep: security updates, renewals, and small changes. On a monthly plan we handle it, and when something needs changing, you email a real person, not a help desk.",
    points: [
      "Hosting with SSL included",
      "Domain renewals handled",
      "Uptime monitoring",
      "Content edits every month, on both plans",
    ],
  },
  {
    id: "get-found",
    title: "Set up for Google",
    short: "The basics that tell Google, Google Maps, and AI tools what you do and where you work.",
    body: "For a local contractor, Google Maps and your Business Profile can matter as much as the website. We set up the basics so search engines and AI tools can tell what you do and where. Nobody can promise you a ranking, and we don't.",
    points: [
      "Google Business Profile setup (included on Growth)",
      "Titles, descriptions, and service areas on your pages",
      "The same business info everywhere you're listed",
      "Business details marked up in the format Google and AI tools read",
      "Google Search Console connected",
    ],
  },
];

export const steps = [
  {
    step: "01",
    title: "Free full website report",
    body: "Send us your current site, or tell us about your business if you don't have one. You'll get a written report with honest, plain-English notes, free.",
  },
  {
    step: "02",
    title: "A quick call",
    body: "A quick 15-20 minute call about your business, your customers, and which plan fits. No pressure and no tech jargon.",
  },
  {
    step: "03",
    title: "Design & build",
    body: "We design and build your site. You review it, request changes, and approve it before anything goes live.",
  },
  {
    step: "04",
    title: "Launch & care",
    body: "Your site goes live. On a monthly plan we keep it running and updated. If you paid once, it's yours outright.",
  },
];
