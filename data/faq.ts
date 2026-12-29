import {
  bookingSetup,
  buyoutFrom,
  customBuild,
  customForm,
  extraPageFrom,
  hourlyRate,
  money,
  monthlyTerms,
  tierById,
} from "@/data/pricing";
import { serviceById, services, type Status } from "@/data/services";
import { inWords, sentence } from "@/lib/text";

export type FaqItem = {
  question: string;
  answer: string;
  /** Turns one phrase of the answer into a link. The phrase has to be in there exactly once. */
  link?: { text: string; href: string };
  /** What else people call this, for the search on /faq/. Never shown. */
  words?: string;
};

const basic = tierById("basic");
const growth = tierById("growth");
const pro = tierById("contractor-pro");
const hourly = `${money(hourlyRate)} an hour`;
const commitment = inWords(monthlyTerms.commitmentMonths);
/** "interactive estimators, 3D project configurators, and custom contractor software" */
const names = (status: Status) =>
  services
    .filter((service) => service.status === status)
    .map(({ name }) => (name.startsWith("3D") ? name : name.charAt(0).toLowerCase() + name.slice(1)))
    .join(", ")
    .replace(/, ([^,]*)$/, ", and $1");
const planned = names("planned");
const deckStudioIsPlanned = serviceById("configurators").status === "planned";

export const pricingFaq: FaqItem[] = [
  {
    question: "What's the setup fee for?",
    answer: `The one-time setup fee (${money(basic.setupFee)} on ${basic.name}, ${money(growth.setupFee)} on ${growth.name}, ${money(pro.setupFee)} on ${pro.name}) is paid upfront, before we start building. It covers the early design work and gets your project on the calendar. It's separate from your monthly price and never hidden inside it.`,
    words: "how much cost deposit upfront charge",
  },
  {
    question: "Is there a minimum term?",
    answer: `On a website plan, yes: ${commitment} months, starting when your site launches. That's because a monthly plan spreads the cost of designing and building it over time instead of charging it all upfront. After those ${commitment} months you're month-to-month, and you can cancel with ${monthlyTerms.noticeDays} days' notice. For anything else you pay for by the month, your written agreement says how long it runs.`,
    words: "contract contracts commitment lock locked quit stop end cancel",
  },
  {
    question: "What does a one-time price cover?",
    answer: `The build, or the work itself, once. Hosting, monthly care, and anything another company charges are separate. On a one-time website, hosting and care are optional, from ${money(customBuild.careFrom)} a month. You'll see all of it in writing before you agree.`,
    words: "flat fee once estimator configurator 3d profile marketing lumber automation include included",
  },
  {
    question: "Can I add online booking or a custom form?",
    answer: `Yes, to any website we build. Online booking is ${money(bookingSetup)} to set up, and a custom form is ${money(customForm)}. ${growth.name} and ${pro.name} each include one of them. If the booking app or form service charges a fee, that's separate. For any other feature, we'll give you a price before we start.`,
    words:
      "feature features add on addon extra extras store shop intake application schedule scheduling appointment appointments calendly square upload photos plans",
  },
  {
    question: "What would I pay other companies?",
    answer:
      "That depends on what your project uses. A booking app, an estimator you buy elsewhere, software an automation connects to, printing, and ads are all sold by someone else, so they're never part of our price. We'll list each one, and what it costs, before you agree to anything.",
    words: "third party fees software subscription extra hidden cost costs",
  },
  {
    question: "Can I buy my site outright later?",
    answer: `Yes. On a monthly plan, the site is licensed to you for as long as you subscribe. You can buy it outright at any time, and we'll hand over the files and help you move it wherever you like. The price starts at ${money(buyoutFrom)}, minus the setup fee you've already paid. If you're still in your first ${commitment} months, the monthly price for the months left is added. Ask, and we'll give you the exact price in writing.`,
    words: "how much cost own ownership owner keep leave transfer purchase buyout license licensed rent",
  },
  {
    question: "Who owns my domain name?",
    answer:
      "You do, always. Your domain (like yourbusiness.com) is registered in your name. We manage the renewals and settings for you, but it's yours whatever plan you choose and whether or not you stay with us.",
    words: "own ownership owner url address",
  },
  {
    question: "What counts as a content edit?",
    answer: `A content edit is something like updating hours, swapping photos, adding a finished job, or posting a seasonal offer. ${basic.name} includes ${basic.editMinutes} minutes of them a month, ${growth.name} includes ${growth.editMinutes}, and ${pro.name} includes ${pro.editMinutes}. Past that it's ${hourly}, and we'll quote it before we start. Building a brand-new section or page is a separate project, and we'll quote it upfront. Extra pages start at ${money(extraPageFrom)} each.`,
    words: "small edits minutes update updates maintenance extra",
  },
  {
    question: "What if I need changes on a one-time website?",
    answer: `A one-time website doesn't include edits after launch, and hosting and care don't either. Changes are ${hourly}, and we'll quote them before we start. If you find yourself needing regular changes, you can switch to a monthly plan any time.`,
    link: { text: "switch to a monthly plan", href: "/pricing/#monthly" },
    words: "update updates flat fee custom build",
  },
  {
    question: "How do I pay?",
    answer: `A website's setup fee or one-time price is invoiced before we start. So are case studies, lumber checks, and lumber comparisons. On a monthly plan, we email you an invoice each month, starting when your site launches, and it's due in ${inWords(monthlyTerms.invoiceDueDays)} days. For anything else, your written agreement says what's due and when.`,
    words: "payment payments credit debit card bank billing autopay automatic automatically",
  },
  {
    question: "Are these the final prices?",
    answer:
      "They're starting rates. Before any work begins you get a written agreement with your price, what it covers, and what it doesn't.",
    words: "how much cost quote estimate expensive cheap",
  },
];

export const generalFaq: FaqItem[] = [
  {
    question: "Which services can I order today?",
    answer: `${sentence(names("now"))}.${planned && ` We also plan to offer ${planned}. Those aren't open yet, so ask, and we'll tell you where each one stands.`}`,
    link: { text: serviceById("websites").name, href: "/services/" },
    words: "offer available planned ready when launch estimating estimate calculator crm app",
  },
  {
    question: "Do I need a website from you to use the other services?",
    answer:
      "No. Each one is a job of its own, with its own price. A project case study goes on the website you already have. If you don't have one yet, we'd build that first. A lumber comparison doesn't need a website at all. You can ask about anything else on the list too.",
    link: { text: "on the list", href: "/services/#tools" },
    words: "standalone separate only alone existing",
  },
  {
    question: "How does a case study get onto my website?",
    answer:
      "If we look after your site, we add it for you. If we don't, we send you the words and photos, ready to post. If you don't have a website yet, start with one of our website plans, and the case study goes on it. In every case, you get the homeowner's OK first, because it shows their home online.",
    link: { text: "one of our website plans", href: "/pricing/" },
    words:
      "project profile portfolio finished job photos permission privacy customer add post upload login wordpress wix squarespace",
  },
  {
    question: "What is Deck Studio?",
    answer: `It's our product for decks, and it's one of our 3D project configurators. It's part of 5280 Web Solutions, not a separate company.${deckStudioIsPlanned ? " It's planned and not open yet, so ask, and we'll tell you where it stands." : ""}`,
    link: { text: "3D project configurators", href: "/services/#tools" },
    words: "deck decks builder 3d design tool product",
  },
  {
    question: "Will a lumber comparison save me money?",
    answer:
      "We can't promise that. It lines up the quotes you've been given, so you can see where they differ and ask your suppliers better questions. What you buy, and from whom, is up to you. It isn't engineering advice.",
    words: "savings cheaper supplier suppliers bid bids quote quotes material materials wood",
  },
  {
    question: "How long does it take?",
    answer:
      "For a website, it depends on the size of your site and how quickly we get your photos, logo, and info. We'll tell you exactly what we need upfront and walk you through the timeline on our kickoff call. For a case study or a lumber job, we agree on a finish date in writing before we start.",
    words: "time fast quick weeks days launch build turnaround deadline finish",
  },
  {
    question: "I'm not a tech person. Is that a problem?",
    answer:
      "Not at all. That's who we build for. We explain everything in plain English, handle the technical side, and you never have to log into anything unless you want to.",
    words: "hard easy computer technology",
  },
  {
    question: "Do I need to have photos and text ready?",
    answer:
      "For a website, it helps, but it's not required. We can write your page copy from a short conversation, and we'll give you tips for taking good job photos on your phone. A project case study does need your own photos of the job.",
    words: "pictures images content writing",
  },
  {
    question: "Will my site show up on Google?",
    answer:
      "Every site is built with the SEO basics Google looks for, and your Google Business Profile is set up for you on the Growth plan. No honest developer can promise a ranking. What we can do is give Google a clear, clean site to read.",
    words: "search rank maps",
  },
  {
    question: "Will my business show up in AI answers, like ChatGPT or Google's AI Overviews?",
    answer:
      "No one can promise that, so be wary of anyone who does. Those tools lean on the same things we build into every site: clear pages that say what you do and where, and business details marked up in a format machines can read. A complete Google Business Profile, and the same name, address, and phone everywhere you're listed, help too.",
    words: "seo search",
  },
  {
    question: "What kinds of businesses do you work with?",
    answer:
      "Contractors and the trades: remodelers, home builders, deck builders, framers, siders, roofers, concrete and masonry crews, landscapers, fence companies, plumbers, electricians, painters, and heating and cooling. Don't see your trade? Ask us. Other local businesses can ask, too.",
    link: { text: "Contractors and the trades", href: "/industries/" },
    words:
      "industry industries hvac construction builder drywall kind restaurant cafe brewery church charity retail boutique barber hairdresser gym yoga childcare estate clinic dentist lawyer mechanic",
  },
  {
    question: "Can you redo my existing website?",
    answer:
      "Yes. Redesigns are a big part of what we do. We'll keep your domain and anything that's working for you, and rebuild the rest so it's faster, clearer, and works on phones.",
    link: { text: "Redesigns", href: "/services/#redesigns" },
    words: "redesign rebuild update old current refresh",
  },
  {
    question: "Do you only work in Denver?",
    answer:
      "We work with businesses up and down the Front Range, from Fort Collins and Greeley down to Castle Rock and Colorado Springs. We're happy to meet in person, and we also work fully remote if that's easier.",
    link: { text: "up and down the Front Range", href: "/areas/" },
    words: "area areas where near local location town city remote",
  },
  {
    question: "How many changes do I get?",
    answer: `On a website, you get three rounds of changes before launch: first the homepage look, then the full site, then a final polish. Anything past that is ${hourly}, and we'll quote it before we start.`,
    words: "revision revisions edits",
  },
];

/** The two money questions on the HVAC and roofing pages. */
export const costQuestion: FaqItem = {
  question: "What does it cost?",
  answer: `Monthly plans start at ${money(basic.setupFee)} to set up and ${money(basic.monthly)} a month, with hosting, security, and updates included. ${growth.name} is ${money(growth.setupFee)} to set up and ${money(growth.monthly)} a month. If you'd rather pay once, a custom website starts at ${money(customBuild.from)}, with optional hosting and care from ${money(customBuild.careFrom)} a month. Full details are on the pricing page.`,
  link: { text: "pricing page", href: "/pricing/" },
};
export const contractQuestion: FaqItem = {
  question: "Am I locked into a contract?",
  answer: `For the first ${commitment} months, yes. Monthly plans have a ${commitment}-month commitment that begins when your site launches. After that you're month-to-month, and you can cancel with ${monthlyTerms.noticeDays} days' notice.`,
};
