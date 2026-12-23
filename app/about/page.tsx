import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Blade, Case, Hook } from "@/components/tape/Tape";
import { devices } from "@/components/tape/MeasuredWindow";
import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const metadata: Metadata = pageMeta({
  title: "About",
  description: `Meet ${site.founder}, the local developer behind ${site.name}. Professional websites for Front Range small businesses, explained in plain English.`,
  path: "/about/",
});

const YEARS = 12;

const promises = [
  {
    title: "You'll talk to your developer",
    body: "Not a sales rep or a support ticket. The person who builds your site is the person who answers your call.",
  },
  {
    title: "Plain English, always",
    body: "No jargon and no upselling you on things you don't need. If something doesn't make sense, that's on us to explain better.",
  },
  {
    title: "Clear, posted prices",
    body: "Our prices are posted on the website, and the setup fee is spelled out. You'll know what you're paying before we start.",
  },
  {
    title: "Your business stays yours",
    body: "Your domain is registered in your name, and you can buy your site outright. No hostage situations.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="wrap about-head">
        <div className="about-words">
          <h1 className="type-hero">Hi, I&rsquo;m Kohlton.</h1>
          <p className="type-lede mt-7 max-w-[36ch]">
            I build websites for small businesses up and down the Front Range, and I take care of them after launch so
            you don&rsquo;t have to.
          </p>
          <ul className="type-body mt-7 grid gap-1">
            <li>
              <a href={site.phoneHref} className="link py-1 font-semibold">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="link py-1 font-semibold">
                {site.email}
              </a>
            </li>
            <li className="text-quiet">{site.hours}</li>
          </ul>
        </div>
        <Image
          src="/kohlton-luper.jpg"
          alt={`${site.founder}, ${site.founderTitle} at ${site.name}`}
          width={724}
          height={1086}
          sizes="(min-width: 64rem) 560px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="about-photo"
        />
        {/* A tick a month, a number a year. */}
        <div className="years">
          <div className="years-pull" aria-hidden="true">
            <Hook />
            <Blade max={YEARS * 12} every={12} stud={YEARS * 12} label={(n) => String(n / 12)} />
            <Case>
              <span className="text-[2.35rem] lg:text-[3.25rem]">{YEARS}</span>
              <span className="text-[1.05rem]">years</span>
            </Case>
          </div>
          <p className="type-lede mt-4 text-black">{YEARS} years framing houses around Denver</p>
        </div>
      </header>

      <section
        aria-labelledby="story"
        className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
      >
        <h2 id="story" className="type-1">
          Why I started 5280 Web Solutions
        </h2>
        <div className="type-lede grid max-w-[60ch] gap-6 lg:pt-2">
          <p>
            Colorado runs on small businesses: the car wash on the corner, the landscaping crew, the family restaurant,
            the contractor everyone&rsquo;s neighbor recommends. Too many of them are stuck with a website that&rsquo;s
            slow, outdated, or missing entirely, and they lose customers who never even call.
          </p>
          <p>
            I&rsquo;ve been framing houses around Denver for about 12 years. I know what it&rsquo;s like to run jobs,
            juggle customers, and have zero time to mess with a website. That&rsquo;s why I handle everything for you,
            explain it in plain English, and actually pick up the phone.
          </p>
          <p>
            I started 5280 Web Solutions to give local businesses a professional website without agency prices or a
            do-it-yourself headache. I design and build every site myself, keep it running after launch, and I&rsquo;m a
            phone call away when something needs to change.
          </p>
        </div>
      </section>

      <section aria-labelledby="tape" className="on-tape bg-tape text-black">
        <div className="wrap pt-[clamp(4rem,8vw,7rem)]">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
            <h2 id="tape" className="type-2">
              Why there&rsquo;s a tape measure on this site
            </h2>
            <p className="type-lede max-w-[56ch]">
              Framers set a stud every 16 inches, and a tape prints those marks in red so nobody misses one. The web has
              a 16 of its own: text on a page starts out 16 pixels tall. Let 16 pixels be an inch, and tablets, laptops,
              and desktops all land right on a stud.
            </p>
          </div>
          <StudWall />
        </div>
      </section>

      <section aria-labelledby="promises" className="wrap section">
        <SectionHead id="promises" title="What you can count on." className="mb-12 sm:mb-16" />
        <ul className="grid gap-x-16 gap-y-12 sm:grid-cols-2">
          {promises.map((item) => (
            <li key={item.title} className="border-t-2 border-black pt-6">
              <h3 className="type-3">{curly(item.title)}</h3>
              <p className="type-body mt-3 max-w-[52ch]">{curly(item.body)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href="/work/" variant="outline">
            See our work
          </Button>
        </div>
      </section>
    </>
  );
}

/** Eighty inches of framed wall: a stud on every red mark, and the screens that land there. */
function StudWall() {
  return (
    <figure className="wall">
      <div
        role="img"
        aria-label="A framed wall on a tape measure. A phone is 24 inches wide, a tablet 48, a laptop 64, and a desktop 80."
      >
        <div className="wall-frame">
          {[0, 16, 32, 48, 64, 80].map((n) => (
            <span key={n} className="wall-stud" style={{ "--n": n } as CSSProperties} />
          ))}
          {/* Hung like drywall: a sheet has to end on a stud, and so does each screen but the phone. */}
          <div className="wall-sheets">
            {devices.map((device) => (
              <span key={device.name} className="wall-sheet" style={{ "--n": device.at } as CSSProperties}>
                <b>{device.name}</b>
              </span>
            ))}
          </div>
        </div>
        <div className="wall-tape">
          <Blade max={80} />
        </div>
      </div>
    </figure>
  );
}
