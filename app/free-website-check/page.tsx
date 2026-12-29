import type { Metadata } from "next";
import { TalkLine } from "@/components/BookCall";
import Inspect from "@/components/check/Inspect";
import Look from "@/components/check/Look";
import ReportTools from "@/components/check/ReportTools";
import Grade from "@/components/glass/Grade";
import Button from "@/components/ui/Button";
import Steps from "@/components/ui/Steps";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Free Full Website Report",
  description:
    "A free full website report on your business site. Graded A to F on speed, Google basics, phones, and trust, then a quick 15-20 minute call to go over it.",
  path: "/free-website-check/",
});

const checks = [
  { title: "Speed", body: "How fast your site loads on a phone and a computer, and what’s slowing it down." },
  {
    title: "Google basics (SEO)",
    body: "Whether Google can tell what you do and where you work, so you show up in local searches.",
  },
  { title: "Phones", body: "How your site looks and works on a phone, where most of your customers find you." },
  {
    title: "Trust and contact",
    body: "Reviews, photos, and a clear way to call or ask for a quote. The stuff that makes people pick up the phone.",
  },
];

/** What's wrong with the made-up roofer's old site, for each of those. */
const finds = [
  {
    found:
      "This photo stays sharp even this close up. The file is far bigger than it needs to be, and everyone waits for all of it.",
    at: [0.6, 0.33],
  },
  {
    found: "The main heading says “Welcome.” It should say what they do and where, like “Roof repair in Denver.”",
    at: [0.413, 0.567],
  },
  {
    found: "“Best viewed in 1024 x 768.” On a phone, the whole page shrinks until nobody can read it.",
    at: [0.66, 0.917],
  },
  { found: "To ask for a quote, you have to print a form, fill it out, and fax it back.", at: [0.215, 0.465] },
].map((find, i) => ({ ...find, at: find.at as [number, number], title: checks[i].title }));

const steps = [
  {
    body: `Tell me about your business and your site. Fill out the form, or call or text me at ${site.phoneDisplay}.`,
  },
  {
    body: "I build the report myself and send it to you. No robot score, no form letter. I’ll get it to you by email.",
  },
  {
    body: "We go over it on a quick 15-20 minute call. I walk you through the grades and what I’d fix first.",
  },
];

export default function FreeWebsiteCheckPage() {
  return (
    <>
      <header className="under-bar night night-lit [--lamp:78%_46%]">
        <div className="wrap grid items-center gap-x-[clamp(1.5rem,4vw,4.5rem)] gap-y-2 pt-[min(2.25rem,4.4svh)] pb-10 sm:pt-16 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-14 sideways:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] sideways:items-start sideways:pt-5">
          {/* On a phone the grade comes right after the question. */}
          <div className="max-lg:contents sideways:block">
            <h1 className="type-hero max-lg:[--cap:7svh] sideways:[--cap:12.5svh]">
              Is your website costing you customers?
            </h1>
            <p className="type-lede mt-7 max-w-[56ch] text-quiet max-lg:order-2 max-lg:mt-2 sideways:mt-7">
              Send me your site and I&rsquo;ll put together a free full website report on it. It&rsquo;s graded A to F,
              in plain English: what&rsquo;s working, what isn&rsquo;t, and what to fix first. Then we go over it on a
              quick <span className="whitespace-nowrap">15-20 minute</span> call.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 max-lg:order-2 max-lg:mt-4 sideways:mt-8">
              <Button href="#request" size="lg">
                Request your free report
              </Button>
              <Button href={site.phoneHref} variant="outline" size="lg">
                Call {site.phoneDisplay}
              </Button>
            </div>
          </div>
          <Grade className="h-[28svh] max-lg:order-1 lg:h-[min(74vh,41rem)] sideways:h-[calc(100svh-var(--header)-1.5rem)]" />
        </div>
      </header>

      <ReportTools
        practice={<Inspect finds={finds} />}
        aside={
          <section aria-labelledby="in-report">
            <h2 id="in-report" className="type-3">
              What&rsquo;s in your report
            </h2>
            <p className="type-body mt-4 text-quiet">
              Every report gets an overall grade from A to F, plus a grade on each of these:
            </p>
            <dl className="type-body mt-6">
              {checks.map((item) => (
                <div key={item.title} className="border-t border-rule py-4">
                  <dt className="type-4">{item.title}</dt>
                  <dd className="mt-0.5 text-quiet">{item.body}</dd>
                </div>
              ))}
            </dl>
            <p className="type-body border-t border-rule pt-5">
              You also get the fixes ranked by what matters most, and the quick wins you can do yourself, whether or not
              we work together.
            </p>
          </section>
        }
      >
        <Look checks={checks} />
        <section aria-label="How the report works" className="bay bg-stone">
          <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div>
              <h2 className="type-2">How it works</h2>
              <Steps steps={steps} className="type-body mt-7 max-w-[62ch]" />
              <p className="type-body mt-3 max-w-[62ch]">
                No pressure, nothing to sign. If your site&rsquo;s in good shape, I&rsquo;ll tell you that too.
              </p>
            </div>
            <div className="slab self-start p-7 sm:p-9">
              <h2 className="type-3">No website yet?</h2>
              <p className="type-body mt-3">
                Leave the website field blank and tell me about your business. I&rsquo;ll tell you what a first site
                should have and what it would cost.
              </p>
              <TalkLine className="type-body mt-5" />
            </div>
          </div>
        </section>
      </ReportTools>
    </>
  );
}
