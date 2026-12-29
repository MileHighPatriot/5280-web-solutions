import { trades } from "@/data/industries";
import { fromPrice, money, startingMonthly } from "@/data/pricing";

/**
 * Per-page share-card copy (og:title / og:description, mirrored to twitter:title / twitter:description),
 * keyed by path with a trailing slash. Some differ from the page's <title> or meta description on purpose.
 * A path with no entry keeps the layout's shared card.
 *
 * The first version was the Marketing Manager's (FIX-16). Contact, the free report, HVAC, roofing,
 * privacy and terms still use it word for word. The rest was reworded for the contractor services and
 * is waiting for a review.
 */
export const ogCopy: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Websites for Denver and Front Range Contractors",
    description:
      "Phone-first websites built and looked after by a local developer who framed houses around Denver. Monthly plans or a one-time build you own.",
  },
  "/about/": {
    title: "About Kohlton | 5280 Web Solutions",
    description:
      "Meet Kohlton Luper, a former Denver framer who now builds websites for Front Range contractors. Plain English, one local guy, no agency runaround.",
  },
  "/services/": {
    title: "Services for Contractors | 5280 Web Solutions",
    description:
      "Websites and care, estimators, 3D, project marketing, lumber bid comparison, and automation for Front Range contractors.",
  },
  "/examples/": {
    title: "Examples | 5280 Web Solutions",
    description:
      "Try a fence estimator, a 3D pavilion, a lumber comparison and more, each for a made-up contractor. Examples, not client work.",
  },
  "/pricing/": {
    title: "Pricing for Contractors | 5280 Web Solutions",
    description: `Website plans from ${money(startingMonthly)}/month with a small setup fee, or a one-time custom build you own outright. Clear prices for Front Range contractors.`,
  },
  "/work/": {
    title: "Our Work | 5280 Web Solutions",
    description: `New projects will go here. Until then, see example websites for ${trades.length} building trades, or plan your own.`,
  },
  "/contact/": {
    title: "Contact Kohlton | 5280 Web Solutions",
    description:
      "Call or text 720-260-6089, email kohlton@5280webs.com, or send a message. Replies within one business day.",
  },
  "/free-website-check/": {
    title: "Free Full Website Report | 5280 Web Solutions",
    description:
      "Your site graded A to F on speed, Google basics, phones, and trust, then a quick 15-20 minute call to go over it. Free.",
  },
  "/faq/": {
    title: "FAQ for Contractors | 5280 Web Solutions",
    description:
      "Straight answers on pricing, setup fees, what's open now, who owns the site, and showing up on Google, for Front Range contractors.",
  },
  "/blueprint/": {
    title: "Website Planner | 5280 Web Solutions",
    description: "Pick your trade and see the pages and features your site should have. Free, no sign-up.",
  },
  "/areas/": {
    title: "Front Range Service Areas | 5280 Web Solutions",
    description:
      "Contractor websites from Fort Collins to Colorado Springs, including Boulder, Denver, Aurora, Lakewood, and Castle Rock.",
  },
  "/areas/denver/": {
    title: "Contractor Websites in Denver, CO | 5280 Web Solutions",
    description: `Websites for Denver contractors, built and hosted by a local developer. Plans from ${fromPrice} or a one-time build.`,
  },
  "/areas/fort-collins/": {
    title: "Contractor Websites in Fort Collins, CO | 5280 Web Solutions",
    description: `Websites for Fort Collins contractors, built and hosted by a local Front Range developer. Plans from ${fromPrice} or a one-time build.`,
  },
  "/areas/aurora/": {
    title: "Contractor Websites in Aurora, CO | 5280 Web Solutions",
    description: `Websites for Aurora contractors, built and hosted by a local Front Range developer. Plans from ${fromPrice} or a one-time build.`,
  },
  "/areas/lakewood/": {
    title: "Contractor Websites in Lakewood, CO | 5280 Web Solutions",
    description: `Websites for Lakewood contractors, built and hosted by a local Front Range developer. Plans from ${fromPrice} or a one-time build.`,
  },
  "/areas/boulder/": {
    title: "Contractor Websites in Boulder, CO | 5280 Web Solutions",
    description: `Websites for Boulder contractors, built and hosted by a local Front Range developer. Plans from ${fromPrice} or a one-time build.`,
  },
  "/areas/colorado-springs/": {
    title: "Contractor Websites in Colorado Springs, CO | 5280 Web Solutions",
    description: `Websites for Colorado Springs contractors, built and hosted by a local Front Range developer. Plans from ${fromPrice} or a one-time build.`,
  },
  "/industries/": {
    title: "Websites by Trade | 5280 Web Solutions",
    description:
      "Websites built around how each trade gets hired: framing, decks, roofing, concrete, plumbing, electrical, and a dozen more.",
  },
  "/industries/contractors/": {
    title: "Websites for Contractors and Remodelers | 5280 Web Solutions",
    description: `Built by a local guy who framed houses. Tap-to-call on every screen and a page for each service you do. From ${fromPrice}.`,
  },
  "/industries/home-builders/": {
    title: "Websites for Home Builders | 5280 Web Solutions",
    description: `Finished homes, floor plans, and how you build, step by step. Front Range home builder websites from ${fromPrice}.`,
  },
  "/industries/kitchens-baths/": {
    title: "Websites for Kitchen and Bath Remodelers | 5280 Web Solutions",
    description: `Before-and-after photos, price ranges, and a clear schedule. Kitchen and bath websites for the Front Range from ${fromPrice}.`,
  },
  "/industries/framing/": {
    title: "Websites for Framing Crews | 5280 Web Solutions",
    description: `Built by a local guy who framed houses for years. Open-wall photos, crew details, and a form for plans. From ${fromPrice}.`,
  },
  "/industries/hvac/": {
    title: "HVAC Websites With Tap-to-Call | 5280 Web Solutions",
    description:
      "A call button on every screen and emergency service up top. HVAC websites for the Front Range. Start with a free full website report.",
  },
  "/industries/roofing/": {
    title: "Roofing Websites for Front Range Towns | 5280 Web Solutions",
    description:
      "A page for every town you roof, Fort Collins to Colorado Springs, so Google can find you. Start with a free full website report.",
  },
  "/industries/siding/": {
    title: "Websites for Siding and Exterior Crews | 5280 Web Solutions",
    description: `Whole-house photos, materials compared, and an estimate form. Siding websites for the Front Range from ${fromPrice}.`,
  },
  "/industries/decks/": {
    title: "Websites for Deck and Pavilion Builders | 5280 Web Solutions",
    description: `Photos sorted by what you built, materials compared, and an estimate form. Front Range deck builder websites from ${fromPrice}.`,
  },
  "/industries/landscaping/": {
    title: "Websites for Landscaping and Lawn Care | 5280 Web Solutions",
    description: `Show your work, list your seasonal services, and take quote requests while you're out on a mower. Front Range sites from ${fromPrice}.`,
  },
  "/industries/fencing/": {
    title: "Websites for Fence Companies | 5280 Web Solutions",
    description: `A page for each style, price ranges by the foot, and a quick estimate form. Fence company websites from ${fromPrice}.`,
  },
  "/industries/concrete/": {
    title: "Websites for Concrete Crews | 5280 Web Solutions",
    description: `Finishes side by side, the timeline explained, and a quick quote form. Concrete websites for the Front Range from ${fromPrice}.`,
  },
  "/industries/excavation/": {
    title: "Websites for Excavation and Dirt Work | 5280 Web Solutions",
    description: `What you dig, the machines you run, and a bid form that takes plans. Excavation websites for the Front Range from ${fromPrice}.`,
  },
  "/industries/masonry/": {
    title: "Websites for Masons and Stoneworkers | 5280 Web Solutions",
    description: `Big, sharp photos, repairs explained, and a form that takes pictures. Masonry websites for the Front Range from ${fromPrice}.`,
  },
  "/industries/plumbing/": {
    title: "Websites for Plumbers | 5280 Web Solutions",
    description: `A call button on every screen, after-hours info up top, and a page for each service. Plumbing websites from ${fromPrice}.`,
  },
  "/industries/electrical/": {
    title: "Websites for Electricians | 5280 Web Solutions",
    description: `Your license up front, every job you take listed out, and an estimate form. Electrician websites from ${fromPrice}.`,
  },
  "/industries/painting/": {
    title: "Websites for Painters | 5280 Web Solutions",
    description: `Interior, exterior, and cabinet pages, what a quote covers, and photos by color. Painter websites from ${fromPrice}.`,
  },
  "/industries/flooring/": {
    title: "Websites for Flooring and Tile Installers | 5280 Web Solutions",
    description: `Floors compared, finished rooms, and a form to ask for a measure. Flooring and tile websites from ${fromPrice}.`,
  },
  "/industries/windows-doors/": {
    title: "Websites for Window and Door Installers | 5280 Web Solutions",
    description: `Installed price ranges, styles with photos, and a short form. Window and door websites for the Front Range from ${fromPrice}.`,
  },
  "/privacy/": {
    title: "Privacy Policy | 5280 Web Solutions",
    description: "How 5280 Web Solutions handles the information you share through this website.",
  },
  "/terms/": {
    title: "Terms of Use | 5280 Web Solutions",
    description: "Terms for using the 5280 Web Solutions website.",
  },
};
