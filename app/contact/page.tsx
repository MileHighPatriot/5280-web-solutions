import type { Metadata } from "next";
import { BookCallCard } from "@/components/BookCall";
import LeadForm from "@/components/LeadForm";
import OpenNow from "@/components/OpenNow";
import { buttonClass } from "@/components/ui/Button";
import { PhoneIcon, TextIcon } from "@/components/ui/icons";
import PageHead from "@/components/ui/PageHead";
import Steps from "@/components/ui/Steps";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: `Get started with ${site.name}. Call or text ${site.phoneDisplay}, email ${site.email}, or send a message. Replies within ${site.replyTime}.`,
  path: "/contact/",
});

const next = [
  { body: "We read your message and look at your current site, if you have one." },
  { body: "We set up a quick 15-20 minute call at a time that works for you." },
  { body: "You get a clear plan and price, with no pressure to sign." },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Let&rsquo;s talk about your website."
        lede={`Tell us a little about your business and what you need, whether that’s a website, a logo, or a video. We’ll reply within ${site.replyTime}, usually sooner.`}
      />

      <section aria-label="Call or text" className="night">
        <div className="wrap pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="@container">
            <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`} className="phone-number type-num">
              {site.phoneDisplay}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 sm:mt-9">
            <div className="flex gap-3">
              <a href={site.phoneHref} className={buttonClass("primary", "lg")}>
                <PhoneIcon />
                Call
              </a>
              <a href={site.smsHref} className={buttonClass("outline", "lg")}>
                <TextIcon />
                Text
              </a>
            </div>
            <div className="type-body">
              <p className="flex flex-wrap gap-x-5 font-semibold">
                {site.hours}
                <OpenNow className="font-normal" />
              </p>
              <p className="text-quiet">Texts after hours are answered the next business day.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section id="request" aria-labelledby="send">
          <h2 id="send" className="type-2 mb-8">
            Send a message
          </h2>
          <LeadForm variant="contact" />
        </section>

        <aside className="grid content-start gap-12" aria-label="What to expect, and other ways to reach us">
          <BookCallCard />
          <div>
            <h2 className="type-3 mb-5">What happens next</h2>
            <Steps steps={next} className="type-body" />
          </div>
          <div className="border-t border-rule pt-6">
            <h2 className="type-3">Email</h2>
            <p className="type-body mt-2">
              <a href={site.emailHref} className="link font-semibold break-words">
                {site.email}
              </a>
            </p>
          </div>
          {site.googleReviewUrl ? (
            <div className="border-t border-rule pt-6">
              <h2 className="type-3">Worked with us?</h2>
              <p className="type-body mt-2">
                <a href={site.googleReviewUrl} className="link font-semibold">
                  Review us on Google
                </a>
              </p>
            </div>
          ) : null}
        </aside>
      </div>
    </>
  );
}
