import type { Metadata } from "next";
import Image from "next/image";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Made from "@/components/home/Made";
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
import { listedProjects } from "@/data/projects";
import { site } from "@/data/site";
import { lightTop, pageMeta } from "@/lib/meta";

const title = "Denver Web Design for Small Businesses | 5280 Web Solutions";
const description = `Websites for Denver and Front Range small businesses, built and looked after by a local developer. Plans from ${fromPrice} or a one-time build you own outright.`;

export const viewport = lightTop;

export const metadata: Metadata = pageMeta({ title: { absolute: title }, description, path: "/" });

/** The concept sites on the device, which have pictures in public/work/screens for all three sizes. */
const onDevice = [
  ["joes-carwash", "Car wash"],
  ["lumbre", "Restaurant"],
  ["morainex", "Electrician"],
  ["helix-frame-siding", "Siding"],
].map(([slug, label]) => {
  const { name, url } = listedProjects.find((project) => project.slug === slug)!;
  return { slug, label, name: name.replace("'", "’"), url };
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

      <section aria-labelledby="services" className="wrap pt-[clamp(5rem,13vh,9.5rem)] pb-[clamp(3rem,8vh,6rem)]">
        <SectionHead
          id="services"
          className="mb-10 sm:mb-14"
          title="Everything your business needs online."
          lede="One local developer handles it all, from the first design to every update after launch."
        />
        <ServiceList />
      </section>
      <Made />

      <section aria-labelledby="before-after" className="night">
        <div className="wrap section">
          <SectionHead
            id="before-after"
            className="mb-10 sm:mb-14"
            title="Same business. A website that finally shows it."
            lede="Drag the handle to compare. A redesign keeps your name, domain, and Google rankings, and fixes everything else."
          />
          <BeforeAfterSlider />
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pt-8">
            {/* A plain link: the demo is a static page outside the app, so it needs a full page load. */}
            <a href="/joes-carwash/" className="link py-2 font-semibold">
              See the full Joe&rsquo;s CarWash page
            </a>
            <p className="type-small max-w-[72ch] text-quiet">
              Illustration of a typical redesign; Joe&rsquo;s CarWash is not a real business. Photo: 4300streetcar,{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" className="link-plain">
                CC BY 4.0
              </a>
              , via Wikimedia Commons, recoloured.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-preview" className="wrap section">
        <SectionHead
          id="pricing-preview"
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
      <section id="referrals" aria-labelledby="referrals-title" className="bg-stone">
        <div className="wrap grid gap-x-[clamp(1.75rem,5vw,5.5rem)] gap-y-8 py-[clamp(4rem,11vh,7.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <h2 id="referrals-title" className="type-2">
            Send someone my way, and your next month&rsquo;s on me.
          </h2>
          <div className="max-w-[64ch]">
            <p className="type-lede">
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
        className="wrap section grid gap-x-[clamp(1.75rem,5vw,5.5rem)] gap-y-12 !pb-0 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center"
      >
        <Image
          src="/kohlton-luper.jpg"
          alt={`${site.founder}, ${site.founderTitle} at ${site.name}`}
          width={724}
          height={1086}
          sizes="(min-width: 1024px) 480px, 100vw"
          className="aspect-[4/5] w-full max-w-[30rem] rounded-lg object-cover object-[50%_20%]"
        />
        <div>
          <h2 id="about" className="type-1">
            One local developer, start to finish.
          </h2>
          <p className="type-lede mt-6 max-w-[40em] text-quiet">
            No account managers, no offshore handoffs, no call centers. When you work with 5280 Web Solutions, you work
            directly with the developer who builds your site, from the first call to every update after launch.
          </p>
          <figure className="mt-8 max-w-[44em]">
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
