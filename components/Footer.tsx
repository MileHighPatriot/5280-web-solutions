import Link from "next/link";
import Logo from "@/components/Logo";
import Button from "@/components/ui/Button";
import { Lake, Mist, Moon, Range, Stars, Treeline } from "@/components/ui/Scenery";
import { footerNav, legalNav } from "@/data/nav";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-cream">
      {/* Closing scene: the same night as the hero, drawn rather than photographed. The moon sits
          over the peak's right shoulder and lays its path on the lake; the copy keeps the left. */}
      <div className="sky relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Stars className="h-[62%]" />
          <Moon className="right-[12%] bottom-[14rem] text-[4rem] lg:top-[13%] lg:bottom-auto lg:text-[7rem]" />
          <Range className="!bottom-24 sm:!bottom-32" />
          <Mist className="bottom-24 h-28 sm:bottom-32 sm:h-40" />
          <Treeline far className="!bottom-24 h-11 bg-[#051423] sm:!bottom-32 sm:h-16" />
          <Lake className="h-24 sm:h-32" moonAt="right-[calc(12%-1.5rem)] lg:right-[12%]" />
        </div>
        <div className="container-x relative z-10 pt-20 pb-[19rem] sm:pt-28 sm:pb-[22rem] lg:pb-96">
          <p className="t-mono text-mist">Ready when you are</p>
          <h2 className="t-display mt-5 max-w-[14ch] text-balance">
            Let&rsquo;s get your business <span className="text-orange">online right.</span>
          </h2>
          <p className="t-lede mt-6 max-w-xl text-mist">
            Start with a free full website report. We&rsquo;ll look at what you have (or don&rsquo;t) and
            send honest notes, with no pressure and no jargon.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/free-website-check/">Get a free full website report</Button>
            <Button href={site.phoneHref} variant="outline-light" arrow={false}>
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-navy-ink">
        <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-mist">
              {site.tagline} Designed, built, and cared for on the Front Range.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="t-mono text-mist">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-1 sm:gap-y-2.5">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex min-h-11 items-center sm:inline sm:min-h-0 text-cream/80 transition-colors hover:text-orange">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="t-mono text-mist">Contact</p>
            <ul className="mt-4 text-cream/80 sm:space-y-2.5">
              <li>
                <a href={site.phoneHref} className="flex min-h-11 items-center sm:inline sm:min-h-0 transition-colors hover:text-orange">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.footerEmailHref} className="flex min-h-11 items-center sm:inline sm:min-h-0 transition-colors hover:text-orange">
                  {site.footerEmail}
                </a>
              </li>
              <li className="text-mist">{site.hours}</li>
              {site.googleReviewUrl && (
                <li>
                  <a href={site.googleReviewUrl} className="flex min-h-11 items-center sm:inline sm:min-h-0 transition-colors hover:text-orange">
                    Review us on Google
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="t-mono text-mist">Serving the Front Range</p>
            <p className="mt-4 text-sm leading-relaxed text-mist">{site.cities.join(" · ")}</p>
          </div>
        </div>

        {/* Fills with orange from the bottom up as the page reaches its end: a mile high. */}
        <p
          aria-hidden="true"
          className="footer-5280 t-display container-x pointer-events-none pb-6 text-[clamp(4rem,19vw,17rem)] leading-[0.8] select-none"
        >
          5280
        </p>

        <div className="container-x">
          <div className="flex flex-col gap-3 border-t border-cream/10 pt-6 pb-24 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:pb-6">
            <p>
              &copy; {new Date().getFullYear()} {site.name}. Built in Colorado.
            </p>
            <ul className="flex items-center gap-5">
              {legalNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex min-h-11 items-center sm:inline sm:min-h-0 hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="font-mono text-xs tracking-wider">elev. 5,280 ft</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
