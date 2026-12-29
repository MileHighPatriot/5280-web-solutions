import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import LiveSite from "@/components/live/LiveSite";
import Made from "@/components/home/Made";
import Morph from "@/components/home/Morph";
import Opening from "@/components/home/Opening";
import ReportPitch from "@/components/home/ReportPitch";
import Screens from "@/components/home/Screens";
import ServiceList from "@/components/home/ServiceList";
import YourName from "@/components/home/YourName";
import PriceList from "@/components/PriceList";
import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { aNoun, blueprintPresets } from "@/data/blueprint";
import { fromPrice } from "@/data/pricing";
import { site } from "@/data/site";
import { darkTop, pageMeta } from "@/lib/meta";

const title = "Denver Contractor Websites | 5280 Web Solutions";
const description = `Websites for Denver and Front Range contractors, built and looked after by a local developer. Plans from ${fromPrice} or a one-time build you own outright.`;

export const viewport = darkTop;

export const metadata: Metadata = pageMeta({ title: { absolute: title }, description, path: "/" });

/** The example sites on the device, which have pictures in public/made/screens for all three sizes. */
const onDevice = ["framing", "roofing", "landscaping", "concrete"].map((slug) => {
  const { chip, example } = blueprintPresets.find((preset) => preset.slug === slug)!;
  return { slug, label: chip, name: example };
});

const kinds = blueprintPresets.map((preset) => ({
  slug: preset.slug,
  label: preset.chip,
  example: preset.example,
  a: aNoun(preset),
}));

export default function Home() {
  return (
    <>
      <Opening found={{ title, description }} />
      <Screens sites={onDevice} kinds={kinds} />

      <section aria-labelledby="services" className="pt-[clamp(5rem,13vh,9.5rem)] pb-[clamp(5rem,14vh,10rem)]">
        <SectionHead
          id="services"
          size="type-mega"
          className="wrap mb-10 sm:mb-16"
          title="Websites and care for contractors."
          lede="One local developer handles it all, from the first design to the updates after launch."
        />
        <ServiceList found={{ title, description }} />
      </section>
      <Morph>
        <LiveSite type="kitchens-baths" name="" />
      </Morph>
      <Made />

      <section aria-labelledby="before-after" className="opens night horizon">
        <div className="wrap pt-[clamp(5rem,13vh,9.5rem)]">
          <SectionHead
            id="before-after"
            size="type-mega"
            className="mb-10 sm:mb-14"
            title="Same business. A website that finally shows it."
            lede="Drag the handle to compare. A redesign keeps your name, your domain, and whatever’s working, and fixes the rest."
          />
          <div className="stands grand">
            <BeforeAfterSlider />
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pt-8">
            <Link href="/services/#redesigns" className="link py-2 font-semibold">
              What a redesign covers
            </Link>
            <p className="type-small max-w-[72ch] text-quiet">
              An illustration of a typical redesign. Fourpost is not a real business, and the pavilion is a stock photo, not a job we or they built.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-preview" className="wrap section">
        <SectionHead
          id="pricing-preview"
          size="type-mega"
          className="mb-[clamp(2.75rem,8vh,5.5rem)]"
          title="Clear prices. No surprises."
          lede="A professional site built for a small setup fee, then one low monthly price. Or pay once and own it outright."
        >
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/pricing/">See full pricing</Button>
            <Button href="/pricing/#plan-finder" variant="outline">
              Help me choose
            </Button>
          </div>
        </SectionHead>
        <PriceList full />
      </section>

      <ReportPitch />

      {/* Referral program. Approved wording: change it only with Kohlton's sign-off. */}
      <section id="referrals" aria-labelledby="referrals-title" className="opens day upland">
        <div className="wrap upland-tell">
          <h2 id="referrals-title" className="type-mega grows">
            Send someone my way, and your next month&rsquo;s on me.
          </h2>
          <div className="max-w-[60ch] lg:ml-auto">
            <p className="type-lede font-medium">
              If you&rsquo;re a client and you send me another business, I&rsquo;ll take one month of your plan off your
              next invoice once their site is live and they&rsquo;ve paid their first monthly bill. It&rsquo;s a credit,
              not a check. Your own invoices just need to be current. That&rsquo;s it.
            </p>
            <p className="type-small mt-5">
              Fine print: Credit is one month of your own plan, up to 12 a year. Doesn&rsquo;t count for yourself or
              anyone who&rsquo;s already a client. Never paid out as cash, and unused credits end if you cancel.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about"
        className="founder"
      >
        <div className="founder-photo">
          <Image
            src="/kohlton-luper.jpg"
            alt={`${site.founder}, ${site.founderTitle} at ${site.name}`}
            width={1400}
            height={2100}
            sizes="(min-width: 64rem) 46vw, 100vw"
          />
        </div>
        <div className="founder-tell">
          <h2 id="about" className="type-1">
            One local developer, start to finish.
          </h2>
          <p className="type-lede mt-6 max-w-[40em] text-quiet">
            No account managers, no offshore handoffs, no call centers. When you work with 5280 Web Solutions, you work
            directly with the developer who builds your site, from the first call to every update after launch.
          </p>
          <figure className="founder-says slab">
            <blockquote className="type-lede">
              &ldquo;I&rsquo;ve been framing houses around Denver for about 12 years, and I ran my own crew for a couple
              of those, so I know what it&rsquo;s like when nobody else is covering the phone. That&rsquo;s what I build
              for you: a site that works, and one person who picks up when you call.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-quiet">{site.founder}, founder</figcaption>
          </figure>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/about/" variant="ink">
              Meet the founder
            </Button>
            <Button href="/contact/" variant="outline">
              Get in touch
            </Button>
          </div>
        </div>
      </section>

      <YourName />
    </>
  );
}
