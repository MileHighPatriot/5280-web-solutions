import type { ReactNode } from "react";
import LoadTime from "@/components/home/LoadTime";
import OpeningStarter from "@/components/home/OpeningStarter";
import Logo from "@/components/Logo";
import Button, { buttonClass } from "@/components/ui/Button";
import { ChevronIcon, CloseIcon, DownIcon, PhoneIcon } from "@/components/ui/icons";
import { navItem } from "@/components/ui/navItem";
import { primaryNav } from "@/data/nav";
import { site } from "@/data/site";

/** What each layer is for, in the order they come off. */
const steps: { title: string; layer?: string; body: ReactNode }[] = [
  {
    layer: "Number",
    title: "The part people remember",
    body: (
      <>
        {/* Only one of these shows: the first where the glass could be drawn, the second where it couldn't. */}
        <span className="op-if-glass">
          This glass isn&rsquo;t a photo or a video. Your browser is drawing it right now, and it moves when you do.
        </span>
        <span className="op-if-plain">Your name, big enough that nobody misses it.</span>
      </>
    ),
  },
  {
    title: "The part people tap",
    layer: "Buttons",
    body: "Your number and your main button, easy to find and one tap away on a phone.",
  },
  {
    title: "The part that answers questions",
    layer: "Words",
    body: "What you do, where you do it and what to do next, in plain words.",
  },
  {
    title: "The part Google reads",
    layer: "Google",
    body: "Your name, hours, number and area, written so search engines understand them. This one is the real one for 5280.",
  },
  {
    title: "The part nobody sees",
    layer: "Hosting",
    body: "Hosting, your domain, security, updates and uptime monitoring. Every monthly plan includes them.",
  },
  {
    title: "Then it all goes back together",
    body: (
      <>
        I build every layer. On a monthly plan, I look after all of them too.
        <LoadTime />
      </>
    ),
  },
];

/**
 * The homepage's first screen, and what's inside it. It's an ordinary page: headline, one line, two
 * ways to start. Scroll, and it pulls back into a dark studio and comes apart into the layers it's
 * made of, with a caption for each, then goes back together.
 *
 * Styles: app/styles/opening.css. Movement: lib/glass/opening.ts. `found` is what Google shows for
 * this page, so the layer that's about Google is telling the truth.
 */
export default function Opening({ found }: { found: { title: string; description: string } }) {
  return (
    <section className="opening" aria-labelledby="hero">
      <div className="op-studio">
        <div className="op-page">
          <div className="op-layer op-base" aria-hidden="true">
            <ul>
              <li>Hosting</li>
              <li>Domain</li>
              <li>Security</li>
              <li>Updates</li>
              <li>Uptime</li>
            </ul>
          </div>

          <div className="op-layer op-google" aria-hidden="true">
            <p className="op-url">{site.domain}</p>
            <p className="op-found">{found.title}</p>
            <p className="op-says">{found.description}</p>
            <dl>
              <div>
                <dt>Phone</dt>
                <dd>{site.phoneDisplay}</dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{site.hours}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>
                  {site.cities[0]} to {site.cities[site.cities.length - 1]}
                </dd>
              </div>
            </dl>
          </div>

          <div className="op-layer op-sheet" aria-hidden="true">
            <div className="op-room">
              <p className="op-number wide">
                <span>52</span>
                <span>80</span>
              </p>
            </div>
          </div>

          <div className="op-layer op-words">
            <div className="op-tell">
              <h1 id="hero">{site.tagline}</h1>
              <p className="type-lede">
                I design and build websites for contractors, from {site.cities[0]} to{" "}
                {site.cities[site.cities.length - 1]}. Every site is 100% custom built. No templates.
              </p>
            </div>
          </div>

          <div className="op-layer op-press">
            {/* The bar along the top, so the page still has one when it comes apart. The real one stays put. */}
            <div aria-hidden="true" className="op-copy wrap">
              <span className="mr-auto">
                <Logo />
              </span>
              <span className="hidden h-full items-stretch lg:flex xl:gap-2">
                {primaryNav.map((link) => (
                  <span key={link.href} className={navItem(false)}>
                    {link.label}
                    {link.href === "/services/" ? <ChevronIcon className="h-3.5 w-3.5" /> : null}
                  </span>
                ))}
              </span>
              <span className="hidden font-medium whitespace-nowrap xl:inline">Call {site.phoneDisplay}</span>
              <span className={buttonClass("primary", "md", "max-sm:hidden")}>Get a free full website report</span>
              <span className="flex h-11 w-11 items-center justify-center sm:hidden">
                <PhoneIcon className="h-[1.375rem] w-[1.375rem]" />
              </span>
              <span className="font-semibold lg:hidden">Menu</span>
            </div>
            <div className="op-actions">
              <Button href="/free-website-check/" className="max-sm:w-full">
                Get a free full website report
              </Button>
              <p className="flex min-h-11 items-center gap-[0.35em]">
                <a href={site.phoneHref} className="link-plain py-2 font-semibold">
                  Call {site.phoneDisplay}
                </a>
                or
                <a href={site.smsHref} className="link-plain py-2 font-semibold">
                  text
                </a>
              </p>
            </div>
          </div>
        </div>

        <canvas className="op-glass" data-glass-main aria-hidden="true" />

        <p className="op-cue" aria-hidden="true">
          <DownIcon className="h-[1.125rem] w-[1.125rem]" />
          Scroll to take this page apart
        </p>
        <div className="op-captions">
          <h2 className="sr-only">What&rsquo;s inside this page</h2>
          {steps.map((step) => (
            <div key={step.title} className="op-step">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        {/* One for each layer: which one you're on, and a way to open it. The script turns them on. */}
        <div className="op-where" role="group" aria-label="Open a layer" inert>
          {steps.map((step) =>
            step.layer ? (
              <button key={step.title} type="button" aria-pressed="false">
                {step.layer}
              </button>
            ) : (
              <i key={step.title} aria-hidden="true" />
            ),
          )}
        </div>
        <p className="op-hint">
          Drag to turn it. <span className="op-tap">Tap</span>
          <span className="op-click">Click</span> a layer to open it.
        </p>
        <button type="button" className="op-close" inert>
          <CloseIcon className="h-4 w-4" />
          Back to the stack
        </button>
        <p className="op-said sr-only" role="status" />
      </div>
      <OpeningStarter />
    </section>
  );
}
