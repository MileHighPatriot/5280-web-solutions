export type Service = {
  id: string;
  title: string;
  short: string;
  body: string;
  /** Ticked off beside it. The design block has its own list instead: `designGroups`, below. */
  points?: string[];
};

export const services: Service[] = [
  {
    id: "new-websites",
    title: "New websites",
    short: "No site yet, or starting from scratch? We design and build one around how your customers actually find and hire you.",
    body: "Most customers look you up on their phone before they call. A new site gives them what they need: what you do, where you work, what people say about you, and a big button to call or get a quote.",
    points: [
      "Custom design, not a stock template",
      "Built phone-first, because that's where your customers are",
      "Clear calls to action: call, text, book, or request a quote",
      "Fast loading, even on a weak signal up in the mountains",
    ],
  },
  {
    id: "redesigns",
    title: "Website redesigns",
    short: "Already have a site that looks dated, loads slowly, or breaks on phones? We rebuild it so it works as hard as you do.",
    body: "A dated website quietly costs you jobs. People bounce when a page is slow or hard to use on a phone. We keep what's working (your domain, your content, your Google ranking) and fix what isn't.",
    points: [
      "Keep your domain and existing Google rankings",
      "Rewrite unclear copy in plain English",
      "Replace slow page builders with a fast, modern build",
      "Redirect old links so nothing breaks",
    ],
  },
  {
    id: "hosting-care",
    title: "Hosting & care",
    short: "We keep your site online, secure, and up to date, so it's one less thing on your plate.",
    body: "Websites need upkeep: security patches, renewals, backups, and small updates. On a monthly plan we handle all of it, and when something needs changing, you email a real person, not a help desk.",
    points: [
      "Fast, secure hosting with SSL included",
      "Domain renewals handled so it never lapses",
      "Uptime monitoring: if the site goes down, we know first",
      "Content edits included every month, on both plans",
    ],
  },
  {
    id: "get-found",
    title: "Get found on Google",
    short: "Show up when locals search for what you do, on Google Maps and in AI answers. We set up the basics that put you on the map.",
    body: "For a local business, Google Maps and your Business Profile often matter as much as the website. More people now ask Google's AI answers or ChatGPT for a recommendation, too. We set everything up so search engines and AI tools can tell exactly what you do and where, and send calls your way.",
    points: [
      "Google Business Profile setup (included on Growth)",
      "Local SEO basics: titles, descriptions, and service areas",
      "Business info that matches everywhere it's listed",
      "Business details marked up in the format Google and AI tools read",
      "Connect Google Search Console so you can see what's working",
    ],
  },
  {
    id: "design",
    title: "Logos, graphics & video",
    short: "Need more than a website? Ask us about logos, social media graphics, brochures, business cards, promotional videos, podcasts, and 3D.",
    body: "Pick anything below and the contact form opens with it filled in. We'll go over what you need, tell you whether we're the right fit, and give you a price before any work starts.",
  },
];

/** One kind of design or media work. It has no price of its own: people ask, and get one for their project. */
export type DesignService = {
  /** Also what fills in the contact form: /contact/?plan=logo-design */
  id: string;
  name: string;
  body: string;
  /** The add-on in data/pricing.ts that already sets a price for it, and the words that go before that price. */
  addOn?: { id: string; label: string };
};

/**
 * Everything under "Logos, graphics & video". The services page, the contact form, and the business
 * details Google reads all follow this list. A few sentences elsewhere name some of these by hand, like
 * the FAQ answer, so search for the name before taking one out.
 *
 * Say what the work is. Leave out examples, results, and clients unless they're real.
 */
export const designGroups: { title: string; items: DesignService[] }[] = [
  {
    title: "Logo & brand",
    items: [
      {
        id: "logo-design",
        name: "Logo design",
        body: "A straightforward logo that's easy to read on a truck, a shirt, or a phone. Already have one? We can clean it up.",
        addOn: { id: "logo", label: "With a website" },
      },
      {
        id: "business-cards",
        name: "Business card design",
        body: "Cards that match your website. The print shop has to approve the file before anything is printed.",
        addOn: { id: "print-design", label: "With a website" },
      },
      {
        id: "brand-identity",
        name: "Brand identity packages",
        body: "One look for the whole business, so everything with your name on it belongs together. What's included depends on what you already have.",
      },
    ],
  },
  {
    title: "Graphics & photos",
    items: [
      {
        id: "social-graphics",
        name: "Social media graphics",
        body: "Posts, cover images, and announcements that match your website, so people know it's you.",
      },
      {
        id: "brochures-flyers",
        name: "Digital brochures and flyers",
        body: "Something good-looking to email, text, or post: a menu, a price sheet, an event flyer.",
        addOn: { id: "print-design", label: "Flyers with a website" },
      },
      {
        id: "image-optimization",
        name: "Website image optimization",
        body: "Have a site you like, but it's slow? Oversized photos are often the reason. We resize and compress them so there's less to load.",
      },
    ],
  },
  {
    title: "Video, audio & 3D",
    items: [
      {
        id: "promo-videos",
        name: "Promotional videos",
        body: "A short video about your business, an offer, or an event, for your website and your social pages.",
      },
      {
        id: "animated-logos",
        name: "Animated logos",
        body: "Your logo in motion, for the start of a video, a social post, or your website.",
      },
      {
        id: "podcasts",
        name: "Podcast production",
        body: "Thinking about a podcast for your business, church, or cause? Tell us the idea and we'll go over what it would take.",
      },
      {
        id: "3d-showcases",
        name: "Interactive 3D product showcases",
        body: "A product people can turn around and look at from every side, right on your website. It's for showing and selling, not for engineering or manufacturing.",
      },
    ],
  },
];

export const designServices = designGroups.flatMap((group) => group.items);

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
    body: "Your site goes live. On a monthly plan we keep it running and updated. On a custom build you own it outright.",
  },
];
