import type { Metadata } from "next";
import Image from "next/image";
import {
  TradeCallBar,
  TradeCta,
  TradeFaq,
  TradeHead,
  TradeIncludes,
  TradePoints,
  TradeSteps,
} from "@/components/TradePage";
import PhoneOnTape from "@/components/tape/PhoneOnTape";
import { Blade, Case, Hook } from "@/components/tape/Tape";
import Button from "@/components/ui/Button";
import { pageMeta } from "@/lib/meta";

// Not in data/industries.ts on purpose: this page is reachable by URL and the sitemap only.

const title = "HVAC Websites With Tap-to-Call | 5280 Web Solutions";
const description =
  "Websites for Front Range HVAC companies, built by one local guy. A call button on every screen and emergency service up top. Get a free full website report.";

export const metadata: Metadata = pageMeta({ title: { absolute: title }, description, path: "/industries/hvac/" });

const conceptUrl = "https://milehighpatriot.github.io/quality-air/";
const phoneShot = { src: "/work/quality-air-mobile.jpg", width: 780, height: 1688 };
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function HvacPage() {
  return (
    <>
      <TradeHead
        title="Can a customer call you with one tap?"
        lede="When the furnace quits, people grab their phone and call whoever's easiest to reach. If your number is just text on the page, that's one more step between them and you."
      >
        <PhoneOnTape caption="On the phone: Quality Air, a concept project">
          <Image
            {...phoneShot}
            alt="Quality Air concept site on a phone, with a call bar pinned to the bottom of the screen"
            sizes="(min-width: 24rem) 304px, 92vw"
            loading="eager"
            fetchPriority="high"
          />
        </PhoneOnTape>
      </TradeHead>

      <section aria-labelledby="no-heat" className="on-chalk bg-chalk text-white">
        <div className="wrap section">
          <h2 id="no-heat" className="type-1 mb-14">
            Built for the no-heat call.
          </h2>
          <TradePoints
            points={[
              {
                title: "Emergency service up top.",
                body: "If you take emergency calls, it's the first thing people see, not buried on page three.",
              },
              {
                title: "A call button that stays put.",
                body: "It follows them down the page on a phone, so they never have to scroll back up to find your number.",
              },
              {
                title: "Ready for the 2 AM call.",
                body: "A cold house at night doesn't want a contact form. One tap and your phone rings.",
              },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="problems" className="wrap section">
        <h2 id="problems" className="type-1 mb-14 max-w-[18ch]">
          What I keep running into on HVAC sites
        </h2>
        <TradePoints
          wrong
          points={[
            {
              title: "The number can't be tapped.",
              body: "It's on the page, but on a phone it's just text. People have to copy it or type it in.",
            },
            {
              title: "No emergency line up top.",
              body: "If you do after-hours calls, nobody can tell until they dig.",
            },
            {
              title: "Maintenance plans are missing.",
              body: "Tune-up plans keep customers coming back, but a lot of sites never mention them.",
            },
          ]}
        />
      </section>

      <section aria-labelledby="concept" className="bg-primer">
        <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center">
          <PhoneOnTape className="[--phone:27rem]">
            <Image
              {...phoneShot}
              alt="The bottom of the Quality Air site on a phone: a call button that stays put and reads “After hours: emergency line on”"
              sizes="(min-width: 30rem) 432px, 92vw"
              className="aspect-[780/860] object-cover object-bottom"
            />
          </PhoneOnTape>
          <div>
            <h2 id="concept" className="type-1">
              Quality Air Heating &amp; Cooling
            </h2>
            <p className="mt-4 text-quiet">Concept project</p>
            <p className="type-lede mt-6 max-w-[56ch]">
              Quality Air is a concept site I built to show what an HVAC site can do. It&rsquo;s not a real company. On
              a phone, the call button stays pinned to the bottom of the screen and says whether the office is open. A
              live card shows tonight&rsquo;s low in Aurora and what it means for the furnace. There&rsquo;s a quick
              &ldquo;repair or replace?&rdquo; tool, a no-heat checklist, and a price page.
            </p>
            <div className="mt-8">
              <Button href={conceptUrl}>See the concept site</Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="plans" className="wrap section">
        <div className="mb-12 grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="plans" className="type-1">
            Turn one&#8209;time calls into yearly plans
          </h2>
          <p className="type-lede">
            I can build a page that sells your maintenance plans, so a tune-up customer becomes a customer for years.
          </p>
        </div>
        <div className="year-tape" aria-hidden="true">
          <Hook />
          <Blade max={12} every={1} studs={[5, 9]} label={(n) => months[n - 1]} />
          <Case>
            <span className="text-[1.75rem]">1 year</span>
          </Case>
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {[
            { title: "Fall furnace check.", body: "One visit before the first cold snap." },
            { title: "Spring AC check.", body: "One visit before the first hot week." },
            { title: "Both, plus priority.", body: "Two tune-ups a year and first in line when something breaks." },
          ].map((plan) => (
            <li key={plan.title}>
              <h3 className="type-3">{plan.title}</h3>
              <p className="type-body mt-2">{plan.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-quiet">These are examples. Your site shows your plans and your prices, not ours.</p>
      </section>

      <TradeIncludes />
      <TradeSteps />

      <TradeFaq
        items={[
          {
            question: "I already have a website. Do I need a new one?",
            answer:
              "Maybe not. The free full website report shows what's working and what isn't. Sometimes it's a few fixes, sometimes it's a rebuild. Either way, the report is yours to keep.",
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
          {
            question: "Who do I talk to when something needs changing?",
            answer:
              "Me. I build every site myself and look after it after launch. You send me an email, and I take care of it.",
          },
        ]}
      />

      <TradeCta
        title="See what your site is missing"
        line="Start with a free full website report, then a quick 15-20 minute call to go over it."
      />
      <TradeCallBar />
    </>
  );
}
