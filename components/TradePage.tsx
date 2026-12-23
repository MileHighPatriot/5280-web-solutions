import Link from "next/link";
import type { ReactNode } from "react";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import StepTape from "@/components/services/StepTape";
import Button from "@/components/ui/Button";
import { CheckIcon, CloseIcon, PhoneIcon } from "@/components/ui/icons";
import type { FaqItem } from "@/data/faq";
import { site } from "@/data/site";
import { curly } from "@/lib/text";

/**
 * Pieces shared by the trade landing pages (/industries/hvac/, /industries/roofing/). These pages
 * live outside data/industries.ts on purpose: reachable by URL and the sitemap, not from the hub or menus.
 */

export type TradePoint = { title: string; body: string };

/** Report button plus call button, for the top and the closing block. */
export function TradeActions({ onTape = false }: { onTape?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href="/free-website-check/" variant={onTape ? "black" : "primary"}>
        Get my free website report
      </Button>
      <Button href={site.phoneHref} variant="outline">
        {`Or call ${site.phoneDisplay}`}
      </Button>
    </div>
  );
}

/** The question, and beside it a phone standing on tape. */
export function TradeHead({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return (
    <header className="wrap grid gap-x-16 gap-y-14 pt-10 pb-16 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pb-24">
      <div>
        <h1 className="type-hero max-w-[12ch]">{title}</h1>
        <p className="type-lede mt-8 max-w-[52ch]">{curly(lede)}</p>
        <div className="mt-8">
          <TradeActions />
          <p className="mt-4 text-quiet">Free full website report plus a quick 15-20 minute call.</p>
        </div>
      </div>
      {children}
    </header>
  );
}

/** Three points side by side, or a list of things found wrong. */
export function TradePoints({ points, wrong = false }: { points: TradePoint[]; wrong?: boolean }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
      {points.map((point) => (
        <li key={point.title} className="border-t-2 border-current pt-6">
          {wrong ? (
            <span className="mb-5 flex h-9 w-9 items-center justify-center bg-stud text-white">
              <CloseIcon className="h-6 w-6" />
            </span>
          ) : null}
          <h3 className="type-3">{curly(point.title)}</h3>
          <p className="type-body mt-3 max-w-[48ch]">{curly(point.body)}</p>
        </li>
      ))}
    </ul>
  );
}

const includes: TradePoint[] = [
  { title: "Click-to-call and a contact form.", body: "People can reach you the way they want." },
  { title: "Works on phones first.", body: "Looks right on phones, tablets, and desktops." },
  { title: "Basic on-page SEO.", body: "Set up so Google can find you." },
  { title: "Hosting, security, and updates.", body: "I keep it online, secure, and up to date." },
];

/** Same on every trade page. */
export function TradeIncludes() {
  return (
    <section aria-labelledby="includes" className="on-black bg-black text-white">
      <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 id="includes" className="type-1">
          What every site includes
        </h2>
        <ul className="grid gap-7 lg:pt-2">
          {includes.map((item) => (
            <li key={item.title} className="flex gap-4">
              <span className="tick flex h-8 w-8 shrink-0 items-center justify-center">
                <CheckIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="type-3">{item.title}</h3>
                <p className="type-body mt-1 text-chalkdust">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Same on every trade page. */
export function TradeSteps() {
  return (
    <section aria-labelledby="how-it-works" className="wrap section">
      <h2 id="how-it-works" className="type-1 mb-12">
        How it works
      </h2>
      <StepTape
        steps={[
          {
            title: "Free full website report.",
            body: "I look at what you have (or don't) and send you honest notes.",
          },
          { title: "A quick 15-20 minute call.", body: "We go over the report together. No pressure." },
          {
            title: "Build and launch.",
            body: "I build it, you approve it before it goes live, and I take care of it after.",
          },
        ]}
      />
    </section>
  );
}

/** components/Faq plus FAQPage JSON-LD built from the same words. */
export function TradeFaq({ items }: { items: FaqItem[] }) {
  return (
    <section
      aria-labelledby="faq"
      className="wrap grid gap-x-16 gap-y-8 pb-[clamp(4.5rem,9vw,8.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]"
    >
      <JsonLd data={faqJsonLd(items)} />
      <h2 id="faq" className="type-2">
        Questions, answered.
      </h2>
      <Faq items={items} />
    </section>
  );
}

/** Closing call to action, just above the site footer. */
export function TradeCta({ title, line }: { title: string; line: string }) {
  return (
    <section aria-labelledby="trade-cta" className="on-tape bg-tape text-black">
      <div className="wrap grid gap-x-16 gap-y-8 py-[clamp(4rem,7vw,6.5rem)] lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <h2 id="trade-cta" className="type-1 max-w-[13ch]">
          {title}
        </h2>
        <div>
          <p className="type-lede text-black">{line}</p>
          <div className="mt-7">
            <TradeActions onTape />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Phone-only call bar, there from the first paint (the site's own MobileBar waits for a scroll, and
 * is switched off on these pages in its hiddenOn list). z-40 keeps it under the header's phone menu.
 */
export function TradeCallBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="on-black fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] bg-black pb-[env(safe-area-inset-bottom)] text-white sm:hidden"
    >
      <a
        href={site.phoneHref}
        className="flex min-h-15 items-center justify-center gap-2.5 bg-tape px-3 text-[1.0625rem] font-semibold whitespace-nowrap text-black"
      >
        <PhoneIcon className="h-5 w-5 max-[359px]:hidden" />
        {`Tap to call ${site.phoneDisplay}`}
      </a>
      <Link href="/free-website-check/" className="flex min-h-15 items-center px-4 font-semibold whitespace-nowrap">
        Free report
      </Link>
    </nav>
  );
}
