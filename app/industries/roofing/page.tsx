import type { Metadata } from "next";
import RoadTape from "@/components/areas/RoadTape";
import TownSearch from "@/components/industries/TownSearch";
import {
  TradeCallBar,
  TradeCta,
  TradeFaq,
  TradeHead,
  TradeIncludes,
  TradePoints,
  TradeSteps,
} from "@/components/TradePage";
import Year from "@/components/Year";
import { pageMeta } from "@/lib/meta";

// Not in data/industries.ts on purpose: this page is reachable by URL and the sitemap only.

const title = "Roofing Websites for Front Range Towns | 5280 Web Solutions";
const description =
  "Is Google skipping your roofing site? I build roofing sites with a page for every town you work, Fort Collins to Colorado Springs. Free full website report.";

export const metadata: Metadata = pageMeta({ title: { absolute: title }, description, path: "/industries/roofing/" });

const townPages = [
  {
    title: "Roofing in Longmont.",
    path: "longmont",
    body: "A page that names the town, the work you do there, and how to reach you.",
  },
  { title: "Roofing in Aurora.", path: "aurora", body: "Same idea, written for that town, not copied and pasted." },
  { title: "Roofing in Castle Rock.", path: "castle-rock", body: "Every town you work gets its own page." },
];

export default function RoofingPage() {
  return (
    <>
      <TradeHead
        title="Is Google skipping your roofing site?"
        lede="After a storm, people search for a roofer in their town and call who they find. If your site doesn't show up, they call someone else."
      >
        <TownSearch />
      </TradeHead>

      <section aria-labelledby="three-signs" className="bg-primer">
        <div className="wrap section">
          <h2 id="three-signs" className="type-1 mb-14 max-w-[18ch]">
            Three signs your site is getting passed over
          </h2>
          <TradePoints
            wrong
            points={[
              {
                title: "Your homepage never names your towns.",
                body: "If the page doesn't say where you work, Google has nothing to match when someone searches for a roofer in their town.",
              },
              {
                title: "The footer still says \u00a9 2009.",
                body: "It's a small thing, but it tells people nobody's touched the site in years.",
              },
              {
                title: "It looks dated on a phone.",
                body: "Tiny text, pinch-to-zoom, and a number you can't tap. Most people stop right there.",
              },
            ]}
          />
          <figure className="mt-16">
            <div className="two-footers" aria-hidden="true">
              <div>
                <p className="text-[1.375rem]">Your Roofing Co.</p>
                <p className="text-[clamp(3rem,6vw,4.75rem)] leading-none font-bold">&copy; 2009</p>
                <p className="mt-2 underline">Home About Contact</p>
              </div>
              <div>
                <p className="text-[1.375rem] font-semibold">Your Roofing Co.</p>
                <p className="type-1">
                  &copy; <Year />
                </p>
                <span className="ticks absolute inset-x-0 bottom-0 h-4 bg-tape text-black" />
              </div>
            </div>
            <figcaption className="type-body mt-4">
              Before: a footer stuck in 2009. After: a footer that updates itself every year.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="towns" className="wrap section">
        <div className="mb-14 grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="towns" className="type-1">
            Found in every town you work
          </h2>
          <p className="type-lede">
            I build a page for each town you cover, so when someone searches for a roofer in their town, your site has
            an answer. I work from Fort Collins to Colorado Springs, 19 cities in all.
          </p>
        </div>
        <div className="grid gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
          <div>
            <ul className="town-pages">
              {townPages.map((page) => (
                <li key={page.path} className="shadow-[inset_0_0_0_2px_#000]">
                  <div className="window-bar border-b-2 border-black" aria-hidden="true">
                    <span>yourroofing.com/{page.path}</span>
                  </div>
                  <div>
                    <h3 className="type-2">{page.title}</h3>
                    <p className="type-body mt-2">{page.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-quiet">Example pages. Your site lists the towns you actually work.</p>
          </div>
          <RoadTape compact />
        </div>
      </section>

      <TradeIncludes />
      <TradeSteps />

      <TradeFaq
        items={[
          {
            question: "Can you get me to the top of Google?",
            answer:
              "Nobody can honestly promise that, and I won't. What I can do is build your site so Google can see what you do and where you do it, which is the part you control.",
          },
          {
            question: "What are town pages, and do I need them?",
            answer:
              "A town page is a page on your site for one town you work, like Longmont or Castle Rock. If you work a lot of towns, they help people in each one find you. We can figure out which towns matter on the call.",
          },
          {
            question: "What does it cost?",
            answer:
              "Monthly plans start at $250 to set up and $75 a month, with hosting, security, and updates included. Growth is $350 to set up and $125 a month, and Premium is $500 and $200 a month. If you'd rather own it outright, it's $1,800 to $2,500 to build, then $25 to $35 a month for hosting. Full details are on the pricing page.",
            link: { text: "pricing page", href: "/pricing/" },
          },
          {
            question: "Am I locked into a contract?",
            answer:
              "Right now, monthly plans are month-to-month, and you can cancel with 30 days' notice. That's a limited-time offer. When it ends, monthly plans have a 12-month minimum, then go month-to-month.",
          },
        ]}
      />

      <TradeCta
        title="Find out if Google can see you"
        line="Start with a free full website report, then a quick 15-20 minute call to go over it."
      />
      <TradeCallBar />
    </>
  );
}
