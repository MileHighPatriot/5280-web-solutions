import type { TierId } from "@/data/pricing";

/** A building trade we make websites for. */
export type Trade = {
  slug: string;
  label: string;
  /** "contractors", used in "Websites for ___" */
  audience: string;
  intro: string;
};

/** A trade whose page is made from this file (app/industries/[slug]/page.tsx). */
export type Industry = Trade & {
  title: string;
  /** What this trade's customers are trying to do on the website. */
  customerNeeds: { title: string; body: string }[];
  /** Features built into the site for this trade. */
  mustHaves: string[];
  /** Common problems with existing sites in this trade. */
  problems: string[];
  /** Which monthly plan usually fits, and why. */
  fit: { tier: TierId; reason: string };
  /** {price} is the lowest monthly price. (This file is in the header's script on every page, so it doesn't load the price list.) */
  metaDescription: string;
};

/**
 * The trades with a page made from this file. Written for how each one actually gets customers,
 * not one page with the trade's name swapped.
 */
export const industries: Industry[] = [
  {
    slug: "contractors",
    metaDescription:
      "Websites for Front Range contractors and remodelers, built by a local guy who framed houses. Tap-to-call everywhere and a page for each service. From {price}.",
    label: "Contractors & remodelers",
    audience: "contractors & remodelers",
    title: "Websites that make a contractor easy to call.",
    intro:
      "Homeowners check your website before they call, usually on a phone, often from the job site next door. Your site should look as solid as your work and make asking for a quote easy.",
    customerNeeds: [
      {
        title: "Proof you do good work",
        body: "Photos of real projects, organized by the kind of work, so a homeowner can picture their job.",
      },
      {
        title: "Confidence you're legit",
        body: "Licensing, insurance, service area, and how long you've been at it, easy to find, not buried.",
      },
      {
        title: "A fast way to ask for a quote",
        body: "A short estimate form and a tap-to-call button that works from the driveway.",
      },
    ],
    mustHaves: [
      "Project gallery organized by service",
      "Estimate request form that emails you the details",
      "A page for each service you offer",
      "Service-area map and city list",
      "Licensing and insurance up front",
      "Tap-to-call on every page",
      "What you take care of, like permits, inspections, and cleanup",
      "Published price ranges, so callers know what to expect before you arrive",
    ],
    problems: [
      "A one-page site that doesn't say which towns you serve",
      "Great work, but only three blurry photos to show for it",
      "No way to ask for a quote except calling during work hours",
    ],
    fit: {
      tier: "growth",
      reason: "New project photos and seasonal services are worth adding as you go.",
    },
  },
  {
    slug: "home-builders",
    metaDescription:
      "Websites for Front Range home builders, built by a local guy who framed houses. Finished homes, floor plans, and how you build, step by step. From {price}.",
    label: "Home builders",
    audience: "home builders",
    title: "Home builder websites that show the whole house.",
    intro:
      "Building a house is about the biggest check most people ever write, so they read everything first. Your site should show finished homes, explain how you work, and make the first conversation easy to start.",
    customerNeeds: [
      {
        title: "Homes like the one they want",
        body: "Finished homes, inside and out, with the size, the style, and the town.",
      },
      {
        title: "How it works, start to finish",
        body: "Land, plans, permits, selections, and move-in, explained before they have to ask.",
      },
      {
        title: "What it could cost",
        body: "A price range, or at least what moves the price up and down, so nobody wastes a meeting.",
      },
    ],
    mustHaves: [
      "Gallery of finished homes, each on its own page",
      "Floor plans people can open and print",
      "How you build, step by step",
      "A form for people with land, plans, or just an idea",
      "Homes and lots available now, easy to update",
      "Your warranty, and what happens after move-in",
    ],
    problems: [
      "Renderings everywhere, and not one finished house",
      "The newest home on the site is four years old",
      "No word on whether you'll build on someone else's lot",
    ],
    fit: {
      tier: "growth",
      reason: "Homes finish, lots sell, and photos pile up. The bigger plan has room for all of it.",
    },
  },
  {
    slug: "kitchens-baths",
    metaDescription:
      "Websites for Front Range kitchen and bath remodelers, built by a local developer. Before-and-after photos, price ranges, and a clear schedule. From {price}.",
    label: "Kitchens & baths",
    audience: "kitchen & bath remodelers",
    title: "Websites for kitchen and bath remodelers.",
    intro:
      "People collect kitchen photos for months before they call anyone. Your site should give them yours to look at, tell them roughly what a kitchen costs, and say what living through it is like.",
    customerNeeds: [
      {
        title: "A room like theirs",
        body: "Before and after from the same spot, with the size of the room and what changed.",
      },
      {
        title: "A rough number",
        body: "A range for a kitchen and a range for a bath, so the first call isn't a surprise.",
      },
      {
        title: "How long they'll be without a sink",
        body: "Your schedule, how you keep the dust down, and who's in the house each day.",
      },
    ],
    mustHaves: [
      "Before-and-after photos, sorted by room",
      "Price ranges for kitchens and baths",
      "What happens each week of a typical remodel",
      "The cabinets, counters, tile, and fixtures you work with",
      "Estimate request form with photo upload",
      "Showroom hours and directions, if you have one",
    ],
    problems: [
      "Photos from the cabinet maker's catalog instead of your own jobs",
      "No hint of cost until after a two-hour visit",
      "The form asks for a budget and never says what's normal",
    ],
    fit: {
      tier: "growth",
      reason: "Every finished room is worth a few photos, and there's more time for edits each month.",
    },
  },
  {
    slug: "framing",
    metaDescription:
      "Websites for Front Range framing crews, built by a local guy who framed houses for years. Open-wall photos, crew details, and a form for plans. From {price}.",
    label: "Framing",
    audience: "framing crews",
    title: "Websites for framing crews.",
    intro:
      "Builders hire framers by reputation, and then they look you up. Your site should show the houses you've stood up, how big a crew you run, and how to get you a set of plans.",
    customerNeeds: [
      {
        title: "Can you handle a job this size?",
        body: "Crew size, the kind of work you take, and the biggest thing you've framed.",
      },
      {
        title: "Proof it's square",
        body: "Photos of open walls, roofs, and stairs, taken before the drywall hides them.",
      },
      {
        title: "Somewhere to send plans",
        body: "A form that takes the plans, the address, and the start date.",
      },
    ],
    mustHaves: [
      "Photos of open framing, sorted by type of job",
      "What you frame: homes, additions, garages, and decks",
      "Crew size, insurance, and the towns you work",
      "Bid request form with plan upload",
      "When your next opening is",
      "A hiring page for carpenters",
    ],
    problems: [
      "No website at all, because the work has always come by phone",
      "The best photos never leave somebody's phone",
      "A builder can't tell if you're insured without calling",
    ],
    fit: {
      tier: "basic",
      reason: "Your crew and the work you take don't change every week, so a few good pages usually do the job.",
    },
  },
  {
    slug: "siding",
    metaDescription:
      "Websites for Front Range siding and exterior crews, built by a local developer. Whole-house photos, materials compared, and an estimate form. From {price}.",
    label: "Siding & exteriors",
    audience: "siding & exterior crews",
    title: "Websites for siding and exterior crews.",
    intro:
      "Siding is the first thing anyone sees on a house, and one of the first things hail finds. Your site should show whole houses, compare the materials in plain words, and get you out there to measure.",
    customerNeeds: [
      {
        title: "What it'll look like",
        body: "The whole house, before and after, in the colors people around here pick.",
      },
      {
        title: "Which material to choose",
        body: "Fiber cement, engineered wood, vinyl, and stucco, compared without the sales pitch.",
      },
      {
        title: "What's under there",
        body: "What you do about rot, house wrap, and trim once the old boards come off.",
      },
    ],
    mustHaves: [
      "Before-and-after photos of whole houses",
      "Materials compared by cost, upkeep, and looks",
      "Color choices people can look through",
      "Estimate request form with photos of the house",
      "A page about hail and storm damage",
      "Soffit, fascia, gutters, and trim, if you do them",
    ],
    problems: [
      "Close-ups of boards, but never the finished house",
      "The manufacturer's brochure, copied word for word",
      "Nothing about what happens if you find rot",
    ],
    fit: {
      tier: "growth",
      reason: "Finished houses make your best pages, and you'll want room to keep adding them.",
    },
  },
  {
    slug: "decks",
    metaDescription:
      "Websites for Front Range deck and pavilion builders, built by a local developer. Sorted photos, materials compared, and an estimate form. From {price}.",
    label: "Decks & pavilions",
    audience: "deck & pavilion builders",
    title: "Websites for deck and pavilion builders.",
    intro:
      "A deck is the project people dream about in February and call about in May. Your site should show finished ones at the best time of day, sort out wood from composite, and ask about the yard.",
    customerNeeds: [
      {
        title: "A picture of their evening",
        body: "Finished decks and pavilions with the lights on and the chairs out, not just the framing.",
      },
      {
        title: "Wood or composite?",
        body: "What each one costs, how it ages, and what you'd put on your own house.",
      },
      {
        title: "Do I need a permit?",
        body: "Who pulls it, how long it takes, and what the city will ask.",
      },
    ],
    mustHaves: [
      "Gallery sorted by decks, pergolas, and pavilions",
      "Wood and composite, compared",
      "Price ranges by size and type",
      "Estimate request form with photos of the yard",
      "Railings, stairs, lights, and other extras",
      "Permits and inspections, explained",
    ],
    problems: [
      "Every photo was taken at noon with a wheelbarrow in it",
      "No sizes or prices anywhere",
      "The gallery mixes decks in with everything else you've ever built",
    ],
    fit: {
      tier: "growth",
      reason: "You'll finish new decks all summer, and there's more time for edits each month.",
    },
  },
  {
    slug: "landscaping",
    metaDescription:
      "Websites for Front Range landscapers and lawn crews, built by a local developer. Before-and-after photos, seasonal services, and a quote form. From {price}.",
    label: "Landscaping & lawn care",
    audience: "landscaping & lawn care",
    title: "Websites for landscapers and lawn care crews.",
    intro:
      "Colorado's season is short. When homeowners start searching in spring, your website has to show your work, list your services, and take quote requests while you're out on a mower.",
    customerNeeds: [
      {
        title: "Before-and-after photos",
        body: "Nothing sells a landscape project like seeing what you did for the neighbors.",
      },
      {
        title: "Do you service my area?",
        body: "A clear list of neighborhoods and towns, so they don't have to call to find out.",
      },
      {
        title: "An easy quote request",
        body: "A short form they can fill out at night that lands in your inbox by morning.",
      },
    ],
    mustHaves: [
      "Before-and-after project gallery",
      "Seasonal services, like spring cleanups, sprinklers, and snow removal",
      "Service-area list",
      "Quote request form with photo upload",
      "Recurring service sign-up",
      "Tap-to-call on every page",
    ],
    problems: [
      "The site still promotes last winter's snow removal in June",
      "No photos of finished yards",
      "Quote requests go to an email address nobody checks",
    ],
    fit: {
      tier: "growth",
      reason: "Seasonal services need swapping in and out through the year, and there's more time for edits each month.",
    },
  },
  {
    slug: "fencing",
    metaDescription:
      "Websites for Front Range fence companies, built by a local developer. A page for each style, price ranges by the foot, and a quick estimate form. From {price}.",
    label: "Fencing",
    audience: "fence companies",
    title: "Websites for fence companies.",
    intro:
      "Somebody just brought home a dog and needs a fence soon. Your site should show the styles you build, give a price by the foot, and take an address and a rough length.",
    customerNeeds: [
      {
        title: "Which fence?",
        body: "Privacy, picket, split rail, chain link, and ornamental, each with photos and what it's good for.",
      },
      {
        title: "About how much?",
        body: "A price range by the foot, with gates listed on their own.",
      },
      {
        title: "Where can it go?",
        body: "Property lines, HOA rules, and calling 811 before anyone digs.",
      },
    ],
    mustHaves: [
      "A page for each style of fence",
      "Price ranges by the foot",
      "Estimate form that asks for length, height, and gates",
      "Repairs and gate fixes, listed on their own",
      "Property line, permit, and HOA questions, answered",
      "Service-area map and city list",
    ],
    problems: [
      "Backyard fences and commercial jobs all in one pile",
      "No prices, so everyone calls just to ask",
      "Repairs aren't mentioned, even though you do them",
    ],
    fit: {
      tier: "basic",
      reason: "The styles you build don't change much, so a smaller site with light edits usually covers it.",
    },
  },
  {
    slug: "concrete",
    metaDescription:
      "Websites for Front Range concrete crews, built by a local developer. Finishes side by side, the timeline explained, and a quick quote form. From {price}.",
    label: "Concrete",
    audience: "concrete crews",
    title: "Websites for concrete crews.",
    intro:
      "People look at a cracked driveway for years, then decide in a weekend. Your site should show finished slabs, explain the tear-out, and ask how big the job is.",
    customerNeeds: [
      {
        title: "What can it look like?",
        body: "Broom finish, stamped, colored, and exposed aggregate, side by side.",
      },
      {
        title: "Will it crack?",
        body: "Thickness, rebar, joints, and cure time, explained straight.",
      },
      {
        title: "When can we drive on it?",
        body: "The whole timeline, from tear-out to parking.",
      },
    ],
    mustHaves: [
      "Photos sorted by driveways, patios, walks, and garage floors",
      "Finishes shown side by side",
      "Quote form that asks for rough size and photos",
      "Tear-out and haul-away, explained",
      "Weather and cure times, in plain words",
      "Service-area map and city list",
    ],
    problems: [
      "Plenty of wet concrete, and no finished patio",
      "Nothing about what happens to the old slab",
      "No answer to the first question everyone asks: will it crack?",
    ],
    fit: {
      tier: "basic",
      reason: "What you pour doesn't change much through the year, so a smaller site usually covers it.",
    },
  },
  {
    slug: "excavation",
    metaDescription:
      "Websites for Front Range excavation crews, built by a local developer. What you dig, the machines you run, and a bid form that takes plans. From {price}.",
    label: "Excavation & dirt work",
    audience: "excavation crews",
    title: "Websites for excavation and dirt work.",
    intro:
      "Some of your customers are builders who need a hole by Thursday. The rest are homeowners who have never hired an excavator. Your site has to make sense to both.",
    customerNeeds: [
      {
        title: "Do you have the right machine?",
        body: "Your equipment, what it can reach, and how narrow a gate it fits through.",
      },
      {
        title: "Who calls 811?",
        body: "Utility locates, permits, and hauling, spelled out so nothing gets missed.",
      },
      {
        title: "When can you be here?",
        body: "How to ask, what to send, and when they'll hear back.",
      },
    ],
    mustHaves: [
      "What you dig: foundations, trenches, grading, and demolition",
      "Equipment list with photos",
      "Bid form that takes plans and site photos",
      "Utility locates and permits, explained",
      "Separate pages for builders and homeowners",
      "Snow removal or hauling, if that's your winter",
    ],
    problems: [
      'The homepage says "excavation" and stops there',
      "No photo of a machine on a real job",
      "Homeowners can't tell if you take small jobs",
    ],
    fit: {
      tier: "basic",
      reason: "Your machines and services stay put most of the year, so light edits are plenty.",
    },
  },
  {
    slug: "masonry",
    metaDescription:
      "Websites for Front Range masons and stoneworkers, built by a local developer. Big, sharp photos, repairs explained, and a form for pictures. From {price}.",
    label: "Masonry & stone",
    audience: "masons & stoneworkers",
    title: "Websites for masons and stoneworkers.",
    intro:
      "Good masonry lasts so long that people forget who built it. Your site should show it up close, name what you work in, and make it easy to send a photo of a crumbling chimney.",
    customerNeeds: [
      {
        title: "The detail",
        body: "Close, sharp photos of joints, corners, and caps, because that's where the work shows.",
      },
      {
        title: "Can you match the old brick?",
        body: "Repairs shown next to the original, so they can see how close you get.",
      },
      {
        title: "Is it safe?",
        body: "What a leaning wall or a loose chimney cap means, and when to call.",
      },
    ],
    mustHaves: [
      "Large photos, sorted by brick, stone, block, and stucco",
      "A page each for chimneys, fireplaces, walls, and steps",
      "A form that takes photos of the problem",
      "Repairs and tuckpointing, explained",
      "Veneer and full stone, compared",
      "Service-area map and city list",
    ],
    problems: [
      "Tiny photos of very detailed work",
      "Repairs aren't mentioned, so people assume you only build new",
      "No way to send a picture of the crack",
    ],
    fit: {
      tier: "basic",
      reason: "A few great photos do most of the work here, and they stay good for years.",
    },
  },
  {
    slug: "plumbing",
    metaDescription:
      "Websites for Front Range plumbers, built by a local developer. A call button on every screen, after-hours info up top, a page per service. From {price}.",
    label: "Plumbing",
    audience: "plumbers",
    title: "Websites for plumbers.",
    intro:
      "Nobody shops for a plumber on a good day. They're standing in water, holding a phone. Your number has to be right there, and so does whether you're open.",
    customerNeeds: [
      {
        title: "A number to tap",
        body: "Big, at the top, on every page, with your after-hours line if you have one.",
      },
      {
        title: "Do you fix this?",
        body: "Water heaters, drains, leaks, and gas lines, each with its own page.",
      },
      {
        title: "What does it cost to show up?",
        body: "Your trip charge, and what it covers, said out loud.",
      },
    ],
    mustHaves: [
      "A call button that stays on the screen",
      "Emergency and after-hours info up top",
      "A page for each service, from drains to water heaters",
      "Your trip charge and common prices",
      "License number and insurance",
      "Online booking for jobs that can wait",
    ],
    problems: [
      "The phone number is part of a picture, so it can't be tapped",
      "Nobody can tell if you answer at night",
      "The license number is missing",
    ],
    fit: {
      tier: "growth",
      reason: "It comes with one site feature set up for you, and online booking can be the one.",
    },
  },
  {
    slug: "electrical",
    metaDescription:
      "Websites for Front Range electricians, built by a local developer. License up front, every job you take listed out, and an estimate form. From {price}.",
    label: "Electrical",
    audience: "electricians",
    title: "Websites for electricians.",
    intro:
      "People want an electrician who's licensed, shows up, and explains it. Your site should say all three before they ask, and list the jobs you take, from one dead outlet to a whole new panel.",
    customerNeeds: [
      {
        title: "Are you licensed?",
        body: "Your license number and insurance, on every page, without hunting for them.",
      },
      {
        title: "Do you take small jobs?",
        body: "One outlet, a ceiling fan, a hot tub, or a whole house, listed out.",
      },
      {
        title: "Is this dangerous?",
        body: "Warm outlets, flickering lights, and what to do until you get there.",
      },
    ],
    mustHaves: [
      "License number and insurance on every page",
      "The jobs you take, big and small",
      "Pages for panels, EV chargers, and generators",
      "Estimate form with a photo of the panel",
      "Safety questions, answered in plain words",
      "Tap-to-call on every page",
    ],
    problems: [
      '"Residential and commercial" is all it says',
      "EV chargers aren't mentioned anywhere",
      "The form doesn't take photos, so every job starts with a visit",
    ],
    fit: {
      tier: "basic",
      reason: "The list of jobs stays about the same all year, so light edits are plenty.",
    },
  },
  {
    slug: "painting",
    metaDescription:
      "Websites for Front Range painters, built by a local developer. Interior, exterior, and cabinet pages, what a quote covers, and photos by color. From {price}.",
    label: "Painting",
    audience: "painters",
    title: "Websites for painters.",
    intro:
      "Anyone can say they paint. Your site should show the lines, the prep, and the colors, then make it easy to ask for a walk-through.",
    customerNeeds: [
      {
        title: "Clean lines",
        body: "Close photos of trim, corners, and ceilings, where sloppy work shows.",
      },
      {
        title: "What's included",
        body: "Prep, patching, primer, how many coats, and who moves the couch.",
      },
      {
        title: "Which color?",
        body: "Rooms and houses you've done, sorted by color.",
      },
    ],
    mustHaves: [
      "Interior, exterior, and cabinet work on separate pages",
      "Photos sorted by room or by color",
      "What a quote covers: prep, coats, and cleanup",
      "Quote form with room count and photos",
      "Your exterior season, and what weather does to the schedule",
      "Color help, if you offer it",
    ],
    problems: [
      '"Interior and exterior painting" and a phone number',
      "No mention of prep, which is most of the job",
      "One house, photographed from four angles",
    ],
    fit: {
      tier: "growth",
      reason: "Exterior season comes and goes, and new rooms are worth adding, so you'll use the extra edits.",
    },
  },
  {
    slug: "flooring",
    metaDescription:
      "Websites for Front Range flooring and tile installers, built by a local developer. Floors compared, finished rooms, and a measure request form. From {price}.",
    label: "Flooring & tile",
    audience: "flooring & tile installers",
    title: "Websites for flooring and tile installers.",
    intro:
      "People shop for floors with their shoes off and a swatch in each hand. Your site should compare the choices, show finished rooms, and get you in to measure.",
    customerNeeds: [
      {
        title: "Which floor?",
        body: "Hardwood, vinyl plank, tile, and carpet, compared for dogs, kids, and wet boots.",
      },
      {
        title: "Can we stay in the house?",
        body: "How long it takes, what has to move, and when they can walk on it.",
      },
      {
        title: "The whole price",
        body: "Material, labor, tear-out, and trim as separate lines.",
      },
    ],
    mustHaves: [
      "Kinds of floor compared, with photos of each",
      "Finished rooms, sorted by material",
      "Measure request form",
      "What a quote covers, line by line",
      "Refinishing and repairs on their own page",
      "Showroom hours, or a way to ask for samples",
    ],
    problems: [
      "Stock photos of floors you've never installed",
      "A price per square foot that leaves out the labor",
      "Refinishing isn't mentioned at all",
    ],
    fit: {
      tier: "growth",
      reason: "Each kind of floor can have its own page, and there's room to keep adding finished ones.",
    },
  },
  {
    slug: "windows-doors",
    metaDescription:
      "Websites for Front Range window and door installers, built by a local developer. Installed price ranges, styles with photos, and a short form. From {price}.",
    label: "Windows & doors",
    audience: "window & door installers",
    title: "Websites for window and door installers.",
    intro:
      "Most people brace for a hard sell when they ask about windows. Real prices, real photos, and a short form come as a relief.",
    customerNeeds: [
      {
        title: "A price without the pitch",
        body: "What one window costs installed, and what changes the number.",
      },
      {
        title: "Will it stop the draft?",
        body: "Glass, frames, and ratings, in words a person can use.",
      },
      {
        title: "How it looks from the street",
        body: "The same house before and after, from the sidewalk.",
      },
    ],
    mustHaves: [
      "Styles of windows and doors, with photos",
      "Installed price ranges",
      "Estimate form that asks how many and what's wrong",
      "Glass and efficiency ratings, explained",
      "What happens on install day",
      "Both warranties: yours and the manufacturer's",
    ],
    problems: [
      '"Call for pricing" on every page',
      "The brand's photos instead of your own jobs",
      "No mention of doors, even though you hang them",
    ],
    fit: {
      tier: "growth",
      reason: "Windows and doors each need a few pages of their own, and seasonal offers are quick to swap in.",
    },
  },
];

/** These two have pages of their own, in app/industries/hvac and app/industries/roofing. */
const ownPages: Trade[] = [
  {
    slug: "roofing",
    label: "Roofing",
    audience: "roofers",
    intro: "After a storm, people search for a roofer in their own town. Your site should say which towns those are.",
  },
  {
    slug: "hvac",
    label: "Heating & cooling",
    audience: "heating & cooling companies",
    intro: "When the furnace quits, people grab their phone. Your number should be one tap away.",
  },
];

/** The trades grouped for the index page, so a long list stays easy to scan. */
export const industryGroups: { title: string; slugs: string[] }[] = [
  { title: "Builders & remodelers", slugs: ["contractors", "home-builders", "kitchens-baths"] },
  { title: "Frame, roof & siding", slugs: ["framing", "roofing", "siding"] },
  { title: "Outdoors", slugs: ["decks", "landscaping", "fencing"] },
  { title: "Dirt, concrete & stone", slugs: ["concrete", "excavation", "masonry"] },
  { title: "Heat, water & power", slugs: ["hvac", "plumbing", "electrical"] },
  { title: "Finish work", slugs: ["painting", "flooring", "windows-doors"] },
];

export const tradeBySlug = (slug: string) => [...industries, ...ownPages].find((trade) => trade.slug === slug)!;

/** All 18, group by group. */
export const trades: Trade[] = industryGroups.flatMap((group) => group.slugs.map(tradeBySlug));

/** Names that would be too long to fit under a screen. */
const shorter: Record<string, string> = {
  contractors: "Contractors",
  excavation: "Excavation",
  flooring: "Flooring",
  landscaping: "Landscaping",
  masonry: "Masonry",
  siding: "Siding",
};

/**
 * The wall of example sites on /industries/, left to right and then down: one group above another.
 * public/made/sites.jpg has a picture of each (components/live/LiveSite.tsx at 1280 by 800) in this order.
 */
export const wallIndustries = [0, 1, 2].flatMap((row) =>
  [5, 0, 1, 2, 3, 4].map((group) => {
    const { slug, label } = tradeBySlug(industryGroups[group].slugs[row]);
    return { slug, label: shorter[slug] ?? label };
  }),
);

/** The short list shown in the header menus. Every trade is on /industries/. */
export const menuIndustries = [
  "contractors",
  "home-builders",
  "kitchens-baths",
  "framing",
  "roofing",
  "decks",
  "concrete",
  "plumbing",
].map(tradeBySlug);
