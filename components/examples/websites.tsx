import Image from "next/image";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { Facts, Photo, Side } from "@/components/examples/parts";
import SendPhoto from "@/components/examples/SendPhoto";
import SiteSign from "@/components/examples/SiteSign";
import ThumbTest from "@/components/examples/ThumbTest";
import TrySearch from "@/components/examples/TrySearch";
import CompareTable from "@/components/pricing/CompareTable";
import CheckItem from "@/components/ui/CheckItem";
import Showcase from "@/components/work/Showcase";
import { curly } from "@/lib/text";

export function NewWebsite() {
  return (
    <>
      <Showcase
        project={{
          slug: "fourpost-example",
          name: "Fourpost",
          url: "https://fourpost.example/",
          images: {
            fullDesktop: "/examples/web-desktop.webp",
            fullMobile: "/examples/web-phone.webp",
            long: { desktop: 3836, mobile: 7605 },
          },
        }}
      />
      <SiteSign />
    </>
  );
}

const shot = "absolute inset-0 h-full w-full object-cover object-left-top";

export function Redesign() {
  return (
    <>
      <div className="night">
        <div className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
          <BeforeAfterSlider
            bar="Tall Ladder Roofing"
            label="Compare the roofer's old website with the new one. Slide left to see more of the new one."
            before={
              <Image
                src="/examples/roof-old.webp"
                alt="The old site: small print, a crowded menu and a form to fax"
                width={1920}
                height={1200}
                sizes="92vw"
                loading="eager"
                className={shot}
              />
            }
            after={
              <Image
                src="/examples/roof-new.webp"
                alt="The new site: a house with a new roof, a short headline and a button to call"
                width={1920}
                height={1200}
                sizes="92vw"
                loading="eager"
                className={shot}
              />
            }
          />
          <p className="type-small mt-6 text-quiet">Drag the handle to compare.</p>
        </div>
      </div>
      <section
        aria-labelledby="on-phone"
        className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
      >
        <div>
          <h2 id="on-phone" className="type-1">
            On a phone, where most people find you.
          </h2>
          <p className="type-lede mt-6 max-w-[46ch] text-quiet">
            The old page shrinks a desktop layout until nobody can read it. The new one is built for a thumb, with the
            phone number always in reach.
          </p>
        </div>
        <ThumbTest />
      </section>
      <section aria-labelledby="changed" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <h2 id="changed" className="type-1 mb-10">
          What changed
        </h2>
        <CompareTable
          caption="The old website and the new one"
          highlight="after"
          columns={[
            { id: "before", name: "Before", detail: "The old site" },
            { id: "after", name: "After", detail: "The new one" },
          ]}
          rows={(
            [
              ["The first thing you see", "A ladder on a gutter, and “Welcome To Tall Ladder Roofing!”", "A short headline and a finished roof"],
              ["Asking for a price", "Download a PDF, print it, fax it", "One tap to call"],
              ["Prices", "None", "Ranges for a repair and a new roof"],
              ["After a storm", "“Contact our office during normal business hours”", "What to do before anyone climbs up"],
              ["What stayed", "Name, phone number, web address", "The same, with old links sent to the right new page"],
            ] as const
          ).map(([label, before, after]) => ({ label, values: { before, after } }))}
        />
      </section>
    </>
  );
}

export function Care() {
  return (
    <>
      <div className="wrap section grid items-start gap-x-[clamp(2rem,4vw,4rem)] gap-y-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <article aria-labelledby="note" className="slab p-6 sm:p-10">
          <h2 id="note" className="type-2">
            Your website in June
          </h2>
          <p className="mt-2 text-quiet">To Bluestem, from 5280 Web Solutions</p>
          <p className="type-lede mt-7">
            Quiet month on the technical side, busy one on the photo side. The front yard you finished in Wash Park is up
            on your work page, and the cleanup page now takes fall bookings. You used 55 of your 90 minutes.
          </p>
          <Facts
            className="mt-7"
            rows={[
              ["Edits", "Added one finished job, swapped the seasonal page, changed your summer hours"],
              ["Online", "One short outage on the 14th. It lasted six minutes and fixed itself."],
              ["Updates", "Security updates done on the 3rd and the 17th"],
              ["Domain", "Renews in October. We'll take care of it."],
              ["Visitors", "Most came from Google on a phone. The low-water yards page was read the most."],
            ]}
          />
          <p className="type-body border-t border-rule pt-5">
            <strong className="font-semibold">One idea for July:</strong> your grasses look their best right about now.
            Send us a photo from the end of the day, and we&rsquo;ll put it on the front page.
          </p>
        </article>
        <section aria-labelledby="running" className="slab p-6 sm:p-9">
          <h2 id="running" className="type-3">
            What we keep an eye on
          </h2>
          <ul className="type-body mt-5 grid gap-3">
            {[
              "The site is online",
              "The secure connection renews",
              "The contact form reaches your inbox",
              "Last night's backup saved",
              "Updates are in",
            ].map((item) => (
              <CheckItem key={item}>{curly(item)}</CheckItem>
            ))}
          </ul>
        </section>
      </div>
      <Side id="edits" title="Asking for a change is an email" lede="No ticket numbers and no login to remember.">
        <SendPhoto />
      </Side>
    </>
  );
}

export function Google() {
  return (
    <>
      <TrySearch photo={<Photo name="plumbing" alt="A neat row of heating pipes and valves on a wall" first />} />
      <Side id="set-up" title="What we set up">
        <Facts
          rows={[
            ["Business Profile", "Hours, services, towns and photos filled in, under your account. It's included on Growth."],
            ["Page titles", "Each page says what it's about and where you work"],
            ["Matching info", "The same name, address and phone everywhere you're listed"],
            ["Business details", "Marked up in the format Google and AI tools read"],
            ["Search Console", "Connected, so you can see what people searched to find you"],
          ]}
        />
      </Side>
    </>
  );
}
