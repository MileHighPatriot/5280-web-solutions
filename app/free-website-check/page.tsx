import type { Metadata } from "next";
import { TalkLine } from "@/components/BookCall";
import ReportTools from "@/components/check/ReportTools";
import { Blade, Hook } from "@/components/tape/Tape";
import Button from "@/components/ui/Button";
import PageHead from "@/components/ui/PageHead";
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
      <PageHead
        title="Is your website costing you customers?"
        lede="Send me your site and I&rsquo;ll put together a free full website report on it. It&rsquo;s graded A to F, in plain English: what&rsquo;s working, what isn&rsquo;t, and what to fix first. Then we go over it on a quick 15-20 minute call."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#request">Request your free report</Button>
          <Button href={site.phoneHref} variant="outline">
            Call {site.phoneDisplay}
          </Button>
        </div>
      </PageHead>

      <div className="border-t-2 border-black">
        <ReportTools
          aside={
            <section aria-labelledby="in-report">
              <h2 id="in-report" className="type-3">
                What&rsquo;s in your report
              </h2>
              <p className="type-body mt-4">
                Every report gets an overall grade from A to F, plus a grade on each of these:
              </p>
              <div className="mt-5" style={{ containerType: "inline-size" }} aria-hidden="true">
                <div className="grade-tape">
                  <Hook />
                  <Blade max={5} every={1} stud={5} label={(n) => "FDCBA"[n - 1]} />
                </div>
              </div>
              <dl className="type-body mt-7 grid gap-5">
                {checks.map((item) => (
                  <div key={item.title}>
                    <dt className="type-4">{item.title}</dt>
                    <dd className="mt-0.5">{item.body}</dd>
                  </div>
                ))}
              </dl>
              <p className="type-body mt-7 border-t-2 border-black pt-6">
                You also get the fixes ranked by what matters most, and the quick wins you can do yourself, whether or
                not we work together.
              </p>
            </section>
          }
        >
          <section aria-label="How the report works" className="bg-primer">
            <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
              <div>
                <h2 className="type-2">How it works</h2>
                <Steps steps={steps} className="type-body mt-8 max-w-[62ch]" />
                <p className="type-body mt-7 max-w-[62ch]">
                  No pressure, nothing to sign. If your site&rsquo;s in good shape, I&rsquo;ll tell you that too.
                </p>
              </div>
              <div className="on-tape self-start bg-tape p-7 text-black sm:p-9">
                <h2 className="type-3">No website yet?</h2>
                <p className="type-body mt-3">
                  Leave the website field blank and tell me about your business. I&rsquo;ll tell you what a first site
                  should have and what it would cost.
                </p>
                <TalkLine className="type-body mt-5 [&_a]:text-black" />
              </div>
            </div>
          </section>
        </ReportTools>
      </div>
    </>
  );
}
