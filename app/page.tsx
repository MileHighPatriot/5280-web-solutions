import type { Metadata } from "next";
import Image from "next/image";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Hero from "@/components/Hero";
import BuildStory from "@/components/home/BuildStory";
import Facts from "@/components/home/Facts";
import ServiceList from "@/components/home/ServiceList";
import PriceTapes from "@/components/PriceTapes";
import Rack from "@/components/work/Rack";
import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { flatFee, money } from "@/data/pricing";
import { listedProjects } from "@/data/projects";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: {
    absolute: "Denver Web Design for Small Businesses | 5280 Web Solutions",
  },
  description:
    "Websites for Denver and Front Range small businesses, built and looked after by a local developer. Plans from $75/mo or a one-time build you own outright.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />

      <section aria-labelledby="work" className="pb-24 sm:pb-32">
        <SectionHead
          id="work"
          className="wrap mb-10 sm:mb-14"
          title={
            <>
              Every business is different. <br className="max-lg:hidden" />
              So is every site.
            </>
          }
          lede="Each one is designed from scratch for a different kind of local business, and every one loads fast on a phone."
        />
        <Rack projects={listedProjects} />
      </section>

      <BuildStory />

      <section aria-labelledby="services" className="section wrap">
        <SectionHead
          id="services"
          side
          className="mb-12"
          title="Everything your business needs online."
          lede="One local developer handles it all, from the first design to every update after launch."
        />
        <ServiceList />
      </section>

      <section aria-labelledby="before-after" className="on-black bg-black text-white">
        <div className="wrap pt-[clamp(4.5rem,9vw,8rem)]">
          <SectionHead
            id="before-after"
            dark
            className="mb-10 sm:mb-14"
            title={
              <>
                Same business. <br className="max-sm:hidden" />A website that finally shows it.
              </>
            }
            lede="Drag the handle to compare. A redesign keeps your name, domain, and Google rankings, and fixes everything else."
          />
          <BeforeAfterSlider />
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pt-6 pb-[clamp(3rem,6vw,5rem)]">
            {/* A plain link: the demo is a static page outside the app, so it needs a full page load. */}
            <a href="/joes-carwash/" className="link-plain py-2 font-semibold">
              See the full Joe&rsquo;s CarWash page
            </a>
            <p className="type-small max-w-[72ch] text-chalkdust">
              Illustration of a typical redesign; Joe&rsquo;s CarWash is not a real business. Photo: 4300streetcar,{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" className="link-plain">
                CC BY 4.0
              </a>
              , via Wikimedia Commons, recoloured.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-preview" className="section wrap">
        <div className="mb-14 grid gap-x-16 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="pricing-preview" className="type-1">
            Clear prices. No surprises.
          </h2>
          <div>
            <p className="type-lede">
              A professional site built for a small setup fee, then one low monthly price. Or pay once and own it
              outright.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/pricing/">See full pricing</Button>
              <Button href="/pricing/#plan-finder" variant="outline">
                Help me choose
              </Button>
            </div>
          </div>
        </div>
        <PriceTapes />
        <p className="type-lede mt-14 border-t-2 border-black pt-6">
          Prefer to own it outright? Flat-fee builds from {money(flatFee.buildMin)}, plus {money(flatFee.hostingMin)}/mo
          hosting.
        </p>
      </section>

      {/* Referral program. Approved wording: change it only with Kohlton's sign-off. */}
      <section id="referrals" aria-labelledby="referrals-title" className="on-tape bg-tape text-black">
        <div className="wrap grid gap-x-16 gap-y-8 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-[1fr_1.15fr]">
          <h2 id="referrals-title" className="type-2">
            Send someone my way, and your next month&apos;s on me.
          </h2>
          <div className="max-w-[64ch]">
            <p className="type-lede">
              If you&apos;re a client and you send me another business, I&apos;ll take one month of your plan off your
              next invoice once their site is live and they&apos;ve paid their first monthly bill. It&apos;s a credit,
              not a check. Your own invoices just need to be current. That&apos;s it.
            </p>
            <p className="type-small mt-5">
              Fine print: Credit is one month of your own plan, up to 12 a year. Doesn&apos;t count for yourself or
              anyone who&apos;s already a client. Never paid out as cash, and unused credits end if you cancel.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about" className="section wrap grid gap-x-16 gap-y-12 lg:grid-cols-[0.85fr_1fr] lg:items-center">
        <Image
          src="/kohlton-luper.jpg"
          alt={`${site.founder}, ${site.founderTitle} at ${site.name}`}
          width={724}
          height={1086}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="aspect-[4/4.6] w-full object-cover object-[50%_30%]"
        />
        <div>
          <h2 id="about" className="type-1">
            One local developer, start to finish.
          </h2>
          <p className="type-lede mt-6">
            No account managers, no offshore handoffs, no call centers. When you work with 5280 Web Solutions, you work
            directly with the developer who builds your site, from the first call to every update after launch.
          </p>
          <figure className="mt-8 border-l-[0.75rem] border-tape pl-6">
            <blockquote className="type-lede text-black">
              &ldquo;I&rsquo;ve been framing houses around Denver for about 12 years, and I ran my own crew for a couple
              of those, so I know what it&rsquo;s like when nobody else is covering the phone. That&rsquo;s what I build
              for you: a site that works, and one person who picks up when you call.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-quiet">{site.founder}, founder</figcaption>
          </figure>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/about/">Meet the founder</Button>
            <Button href="/contact/" variant="outline">
              Get in touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
