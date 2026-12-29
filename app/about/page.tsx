import type { Metadata } from "next";
import Image from "next/image";
import Making from "@/components/about/Making";
import Portrait from "@/components/about/Portrait";
import GlassWord from "@/components/glass/GlassWord";
import Button from "@/components/ui/Button";
import SectionHead from "@/components/ui/SectionHead";
import { site } from "@/data/site";
import { lightTop, pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const viewport = lightTop;

export const metadata: Metadata = pageMeta({
  title: "About",
  description: `Meet ${site.founder}, the local developer behind ${site.name}. Websites for Front Range contractors, explained in plain English.`,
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
          <GlassWord text="Hi," left tip={9} face={-12} className="about-hi" />
          <h1 className="type-hero">
            <span className="sr-only">Hi, </span>I&rsquo;m Kohlton.
          </h1>
          <p className="type-lede mt-7 max-w-[36ch]">
            I build websites for contractors up and down the Front Range, and I take care of them after launch so you
            don&rsquo;t have to.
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
        <Portrait>
          <Image
            src="/kohlton-luper.jpg"
            alt={`${site.founder}, ${site.founderTitle} at ${site.name}`}
            width={1400}
            height={2100}
            sizes="(min-width: 64rem) 560px, 100vw"
            loading="eager"
            fetchPriority="high"
          />
          <figcaption>12 years framing houses around Denver</figcaption>
        </Portrait>
      </header>

      <section
        aria-labelledby="story"
        className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
      >
        <h2 id="story" className="type-1 grows">
          Why I started 5280 Web Solutions
        </h2>
        <div className="type-lede grid max-w-[60ch] gap-6 lg:pt-2">
          <p>
            Colorado runs on small businesses: the framing crew, the landscapers, the family plumbing company, the
            contractor everyone&rsquo;s neighbor recommends. Too many of them are stuck with a website that&rsquo;s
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

      <Making />

      <section aria-labelledby="promises" className="wrap section">
        <SectionHead id="promises" size="type-mega" title="What you can count on." className="mb-12 sm:mb-16" />
        <ul className="drawn grid gap-x-16 gap-y-12 sm:grid-cols-2">
          {promises.map((item) => (
            <li key={item.title} className="border-t border-rule pt-6">
              <h3 className="type-3">{curly(item.title)}</h3>
              <p className="type-body mt-3 max-w-[52ch] text-quiet">{curly(item.body)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/free-website-check/">Get a free full website report</Button>
          <Button href="/industries/" variant="outline">
            See example sites
          </Button>
        </div>
      </section>
    </>
  );
}
