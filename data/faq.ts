import {
  addOnPrice,
  extraPagePrice,
  flatFee,
  foundingOffer,
  hourlyRate,
  monthlyTerms,
  money,
  tierById,
  tiers,
} from "@/data/pricing";

export type FaqItem = { question: string; answer: string };

const lowestSetup = Math.min(...tiers.map((tier) => tier.setupFee));
const highestSetup = Math.max(...tiers.map((tier) => tier.setupFee));
const basic = tierById("basic");
const growth = tierById("growth");
const { commitmentMonths, cancellationNoticeDays } = monthlyTerms;

export const pricingFaq: FaqItem[] = [
  {
    question: "What's the setup fee for?",
    answer: `The one-time setup fee (${money(lowestSetup)} on ${basic.name}, ${money(highestSetup)} on ${growth.name}) is due when you sign your agreement, before we start building. It covers the early design work and gets your project on the calendar. It's separate from your monthly price and never hidden inside it.`,
  },
  {
    question: "Is there a minimum term?",
    answer: `Yes. Monthly plans start with a ${commitmentMonths}-month initial commitment, because a monthly plan spreads the cost of designing and building your site over time instead of charging it all upfront. Monthly billing and the ${commitmentMonths} months start when your site launches. After that the plan continues month-to-month, and you can cancel with ${cancellationNoticeDays} days' notice. What happens if you need to end early is set out in your written agreement before any work begins.`,
  },
  ...(foundingOffer.enabled
    ? [
        {
          question: "What is the founding client offer?",
          answer: `Our first ${foundingOffer.clientLimit} eligible monthly-plan clients pay $0 setup. Only the setup fee is waived: the regular monthly rate and the ${commitmentMonths}-month initial commitment still apply, and it isn't available on custom builds. A spot is yours once your agreement is signed and your first payment is made, not when you send a message, so ask whether one is still open. I'll ask founding clients for honest feedback. A review or testimonial is always your choice and never a condition of the offer.`,
        },
      ]
    : []),
  {
    question: "Who owns the website on a monthly plan? Can I buy it outright?",
    answer:
      "Your domain, your logo and content, and your business accounts are yours from day one. Ownership of the website itself on a monthly plan, and the option to buy it out and take it with you, are set out in your written agreement before work begins. If you'd like a buyout price at any point, ask and I'll quote it in writing.",
  },
  {
    question: "Who owns my domain name?",
    answer:
      "You do, always. Your domain (like yourbusiness.com) is registered in your name. We manage the renewals and settings for you, but it's yours whatever plan you choose and whether or not you stay with us.",
  },
  {
    question: "What counts as a content edit?",
    answer: `A content edit is a change to what's already on your site: replacing text or photos you send, updating your hours, or changing a menu item or prices. ${basic.name} includes ${basic.editMinutes} minutes a month and ${growth.name} includes ${growth.editMinutes} minutes a month in total. The minutes are counted across the billing month, and unused minutes don't roll over or earn a credit. New pages, new layouts, custom features, and large rewrites are separate projects that we quote upfront. Work past your minutes is ${money(hourlyRate)} an hour, and you approve it before it starts. Routine hosting and security work never counts against your minutes.`,
  },
  {
    question: "What does the one standard feature on Growth cover?",
    answer: `It covers connecting one service you already use, like a booking app, a calendar, or a newsletter tool, so it works from your site. Building something from scratch, such as a custom booking system, an online store, customer logins, or a calculator, is a separate project with its own quote. Any fees those services charge are theirs, and I'll point them out before you commit. Extra pages start at ${addOnPrice(extraPagePrice)}.`,
  },
  {
    question: "How does the pay-once custom build work?",
    answer: `Custom builds start at ${money(flatFee.buildFrom)} and are scoped and quoted individually, so your price depends on what you need. Once the build is paid in full, the agreed deliverables transfer to you, subject to your signed agreement and any third-party licenses. You can host it wherever you like, or add optional hosting and maintenance from ${money(flatFee.careFrom)} a month. Edits are quoted and billed separately unless your maintenance agreement specifically includes them.`,
  },
  {
    question: "How do I pay?",
    answer:
      "The setup fee, or a custom build, is invoiced when you sign. Monthly plans are invoiced each month once your site launches. Your agreement lists the amounts and due dates before any work begins.",
  },
  {
    question: "Why aren't these prices higher (or lower) than other agencies'?",
    answer:
      "Most small businesses don't need a large agency project, and a do-it-yourself builder takes time most owners don't have. These plans sit in the middle: a custom, professional site built by a real person, at a price a small business can budget for. Common extras have starting prices on the add-on list, and anything bigger gets a custom quote upfront.",
  },
];

export const generalFaq: FaqItem[] = [
  {
    question: "How long does it take to build my site?",
    answer:
      "It depends on the size of your site and how quickly we get your photos, logo, and info. We'll tell you exactly what we need upfront and walk you through the timeline on our kickoff call.",
  },
  {
    question: "I'm not a tech person. Is that a problem?",
    answer:
      "Not at all. That's who we build for. We explain everything in plain English, handle the technical side, and you never have to log into anything unless you want to.",
  },
  {
    question: "Do I need to have photos and text ready?",
    answer:
      "It helps, but it's not required. We can write your page copy from a short conversation, and we'll point you to good stock photos or tips for taking your own on a phone.",
  },
  {
    question: "Will my site show up on Google?",
    answer:
      "Every site is built with the SEO basics Google looks for. Your Google Business Profile, which often puts a local business on the map, is set up for you on the Growth plan, or as a one-time add-on, as long as your business is eligible and you can verify it with Google. No honest developer can guarantee a ranking, but we'll give you a strong, clean foundation.",
  },
  {
    question:
      "Will my business show up in AI answers, like ChatGPT or Google's AI Overviews?",
    answer:
      "No one can promise that, so be wary of anyone who does. Those tools lean on the same foundation we build into every site: clear pages that say what you do and where, business details marked up in a format machines can read, a complete Google Business Profile, and the same name, address, and phone everywhere you're listed. That's the groundwork, and it's no guarantee of a recommendation.",
  },
  {
    question: "What kinds of businesses do you work with?",
    answer:
      "Almost any local business or organization: contractors and trades, restaurants, shops, salons, gyms, practices, pet care, daycares, real estate, photographers, and more. We also build for churches, ministries, and nonprofits, with online giving, sermon and livestream pages, events calendars, and volunteer sign-ups connected to the tools you already use.",
  },
  {
    question: "Can you redo my existing website?",
    answer:
      "Yes. Redesigns are a big part of what we do. We'll keep your domain, plan around the pages and search signals that already work for you, and rebuild the rest so it's faster, clearer, and works on phones. Search rankings can shift after any redesign, and we don't guarantee them.",
  },
  {
    question: "Do you only work in Denver?",
    answer:
      "We work with businesses up and down the Front Range, from Fort Collins and Greeley down to Castle Rock and Colorado Springs. We're happy to meet in person, and we also work fully remote if that's easier.",
  },
  {
    question: "How many changes do I get?",
    answer:
      `You get two rounds of changes before launch: one on the design and one on the full site. Anything past that is quoted at ${money(hourlyRate)} an hour, and you approve it before I do it.`,
  },
];
