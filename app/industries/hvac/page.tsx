import type { Metadata } from "next";
import OneTap from "@/components/industries/OneTap";
import { liveFonts } from "@/components/live/fonts";
import LiveSections from "@/components/live/LiveSections";
import { presetFor } from "@/components/live/LiveSite";
import {
  TradeCallBar,
  TradeCta,
  TradeFaq,
  TradeHead,
  TradeIncludes,
  TradePoints,
  TradeSteps,
} from "@/components/TradePage";
import Button from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/icons";
import { contractQuestion, costQuestion } from "@/data/faq";
import { pageMeta } from "@/lib/meta";

// This page is written by hand. The other trades' pages come from data/industries.ts.

const title = "HVAC Websites With Tap-to-Call | 5280 Web Solutions";
const description =
  "Websites for Front Range HVAC companies, built by one local guy. A call button on every screen and emergency service up top. Get a free full website report.";

export const metadata: Metadata = pageMeta({ title: { absolute: title }, description, path: "/industries/hvac/" });

const example = presetFor("hvac");
/** The sections of the example site to show, top to bottom. */
const shown = ["tuneups", "replace", "visit"].map((id) => example.blocks.find((block) => block.id === id)!);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function HvacPage() {
  return (
    <>
      <TradeHead
        title="Can a customer call you with one tap?"
        lede="When the furnace quits, people grab their phone and call whoever's easiest to reach. If your number is just text on the page, that's one more step between them and you."
      >
        <OneTap />
      </TradeHead>

      <section aria-labelledby="no-heat">
        <div className="wrap section">
          <h2 id="no-heat" className="type-1 grows mb-14">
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

      <section aria-labelledby="problems" className="bay night azure">
        <div className="wrap section">
          <h2 id="problems" className="type-1 grows mb-14 max-w-[18ch]">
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
        </div>
      </section>

      <section aria-labelledby="example">
        <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-14 pt-0 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center">
          <div
            className="phone"
            role="img"
            aria-label="Partway down the example site on a phone: tune-up plans, help choosing between a repair and a new system, and a call button that stays at the bottom"
          >
            <div className="phone-site lv-screen">
              <LiveSections type="hvac" town="Aurora" blocks={shown} />
              <div className={`call-bar ${liveFonts.hvac}`} data-live="hvac">
                <p>It&rsquo;s 2 AM. We&rsquo;re up.</p>
                <span className="tap-main">
                  <PhoneIcon />
                  Call now
                </span>
              </div>
            </div>
          </div>
          <div>
            <h2 id="example" className="type-1 grows">
              {example.example}
            </h2>
            <p className="mt-4 text-quiet">An example we made up</p>
            <p className="type-lede mt-6 max-w-[56ch]">
              It&rsquo;s not a real company. It&rsquo;s here to show what an HVAC site can do. On a phone, the call
              button stays pinned to the bottom of the screen. Above it there&rsquo;s what each tune-up covers and some
              help with &ldquo;fix it or replace it?&rdquo; Further down, people can book the visits that can wait.
            </p>
            <div className="mt-8">
              <Button href="/blueprint/?type=hvac">Plan yours</Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="plans" className="wrap section">
        <div className="mb-12 grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="plans" className="type-1 grows">
            Turn one&#8209;time calls into yearly plans
          </h2>
          <p className="type-lede">
            I can build a page that sells your maintenance plans, so a tune-up customer becomes a customer for years.
          </p>
        </div>
        {/* The two visits, on a year. The list under it says the same in words. */}
        <ul className="year" aria-hidden="true">
          {months.map((month) => (
            <li key={month} data-visit={month === "May" || month === "Sep" || undefined}>
              {month}
            </li>
          ))}
        </ul>
        <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {[
            { title: "Fall furnace check.", body: "One visit before the first cold snap." },
            { title: "Spring AC check.", body: "One visit before the first hot week." },
            { title: "Both, plus priority.", body: "Two tune-ups a year and first in line when something breaks." },
          ].map((plan) => (
            <li key={plan.title}>
              <h3 className="type-3">{plan.title}</h3>
              <p className="type-body mt-2 text-quiet">{plan.body}</p>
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
          costQuestion,
          contractQuestion,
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
