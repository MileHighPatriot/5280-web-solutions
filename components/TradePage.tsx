import Link from "next/link";
import type { ReactNode } from "react";
import Faq, { faqJsonLd } from "@/components/Faq";
import Grade from "@/components/glass/Grade";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import { CheckIcon, CloseIcon, PhoneIcon } from "@/components/ui/icons";
import Keep from "@/components/ui/Keep";
import { BigSteps } from "@/components/ui/Steps";
import type { FaqItem } from "@/data/faq";
import { site } from "@/data/site";
import { curly } from "@/lib/text";

/**
 * Pieces shared by the trade landing pages (/industries/hvac/, /industries/roofing/). These pages
 * live outside data/industries.ts on purpose: reachable by URL and the sitemap, not from the hub or menus.
 */

export type TradePoint = { title: string; body: string };

/** Report button plus call button, for the top and the closing block. */
export function TradeActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href="/free-website-check/">Get my free website report</Button>
      <Button href={site.phoneHref} variant="outline">
        {`Or call ${site.phoneDisplay}`}
      </Button>
    </div>
  );
}

/** The question, and in the dark beside it, phones that answer it. Styles: app/styles/phones.css. */
export function TradeHead({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return (
    <div className="trade-top night under-bar">
      <header className="wrap">
        <div>
          <h1 className="max-w-[12ch]">{title}</h1>
          <p className="type-lede mt-7 max-w-[46ch]">{curly(lede)}</p>
          <div className="mt-7">
            <TradeActions />
            <p className="mt-4 text-quiet">
              <Keep>Free full website report plus a quick 15-20 minute call.</Keep>
            </p>
          </div>
        </div>
        {children}
      </header>
    </div>
  );
}

/** Three points side by side, or a list of things found wrong. */
export function TradePoints({ points, wrong = false }: { points: TradePoint[]; wrong?: boolean }) {
  return (
    <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
      {points.map((point) => (
        <li key={point.title} className="border-t border-rule pt-6">
          {wrong ? <CloseIcon className="mb-4 h-7 w-7 text-quiet" /> : null}
          <h3 className="type-3">{curly(point.title)}</h3>
          <p className="type-body mt-3 max-w-[48ch] text-quiet">{curly(point.body)}</p>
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
    <section aria-labelledby="includes" className="bg-stone">
      <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 id="includes" className="type-1">
          What every site includes
        </h2>
        <ul className="grid gap-7 lg:pt-2">
          {includes.map((item) => (
            <li key={item.title} className="flex gap-4">
              <CheckIcon className="mt-0.5 h-7 w-7 text-accent" />
              <div>
                <h3 className="type-3">{item.title}</h3>
                <p className="type-body mt-1 text-quiet">{item.body}</p>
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
      <BigSteps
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
      className="wrap grid gap-x-16 gap-y-8 pb-[clamp(5rem,13vh,9.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]"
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
    <section aria-labelledby="trade-cta" className="night night-lit [--lamp:26%_46%]">
      <div className="wrap grid items-center gap-x-[clamp(1.5rem,5vw,5.5rem)] gap-y-2 py-[clamp(3rem,9vh,6rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Grade className="h-[42svh] max-h-[34rem] lg:h-[62vh]" />
        <div>
          <h2 id="trade-cta" className="type-1 max-w-[13ch]">
            {title}
          </h2>
          <p className="type-lede mt-6 max-w-[46ch] text-quiet">
            <Keep>{line}</Keep>
          </p>
          <div className="mt-8">
            <TradeActions />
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
      className="night fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] items-center gap-2 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] sm:hidden"
    >
      <a
        href={site.phoneHref}
        className="flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-blue px-3 text-[1.0625rem] font-semibold whitespace-nowrap text-white"
      >
        <PhoneIcon className="h-5 w-5 max-[349px]:hidden" />
        <span>
          <span className="max-[419px]:hidden">Tap to call </span>
          {site.phoneDisplay}
        </span>
      </a>
      <Link href="/free-website-check/" className="flex min-h-13 items-center px-3 font-semibold whitespace-nowrap">
        Free report
      </Link>
    </nav>
  );
}
