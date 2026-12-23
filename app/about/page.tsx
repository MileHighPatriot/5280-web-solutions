import type { Metadata } from "next";
import Image from "next/image";
import GlassWord from "@/components/glass/GlassWord";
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
        <figure className="about-photo">
          <Image
            src="/kohlton-luper.jpg"
            alt={`${site.founder}, ${site.founderTitle} at ${site.name}`}
            width={724}
            height={1086}
            sizes="(min-width: 64rem) 560px, 100vw"
            loading="eager"
            fetchPriority="high"
          />
          <figcaption>12 years framing houses around Denver</figcaption>
        </figure>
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

      <section aria-labelledby="glass" className="night night-lit [--lamp:27%_46%]">
        <div className="wrap grid items-center gap-x-[clamp(1.5rem,5vw,5.5rem)] gap-y-4 py-[clamp(3rem,9vh,6rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <GlassWord text="Hi" dark tip={11} className="glass-hi h-[36svh] lg:h-[62vh]" />
          <div>
            <h2 id="glass" className="type-1 max-w-[15ch]">
              The glass on this site isn&rsquo;t a picture.
            </h2>
            <div className="type-lede mt-6 grid max-w-[56ch] gap-5 text-quiet">
              <p>
                Your phone or computer draws it while you watch. That&rsquo;s why it leans toward your mouse, changes
                when you type, and stays sharp on any screen. The code behind it takes up less room than one photo from
                your phone.
              </p>
              <p>
                Your website doesn&rsquo;t need glass letters. It does need to look like your business and nobody
                else&rsquo;s.
              </p>
            </div>
            <Button href="/#your-name" variant="outline" className="mt-8">
              Put your own name in it
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="promises" className="wrap section">
        <SectionHead id="promises" title="What you can count on." className="mb-12 sm:mb-16" />
        <ul className="grid gap-x-16 gap-y-12 sm:grid-cols-2">
          {promises.map((item) => (
            <li key={item.title} className="border-t border-rule pt-6">
              <h3 className="type-3">{curly(item.title)}</h3>
              <p className="type-body mt-3 max-w-[52ch] text-quiet">{curly(item.body)}</p>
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
