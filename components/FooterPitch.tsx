"use client";

import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

// Two put the form front and center, and the rest end with a pitch of their own.
const hiddenOn = ["/contact/", "/free-website-check/", "/blueprint/", "/industries/hvac/", "/industries/roofing/"];

/** The last word on nearly every page. */
export default function FooterPitch() {
  const pathname = usePathname();
  if (hiddenOn.includes(pathname)) return null;
  return (
    <div className="wrap">
      <div className="grid gap-x-16 gap-y-10 border-b border-white/20 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:grid-cols-[1.55fr_1fr] lg:items-end">
        <h2 className="type-1 max-w-[11ch]">Let&rsquo;s get your business online right.</h2>
        <div>
          <p className="type-lede text-chalkdust">
            Start with a free full website report. We&rsquo;ll look at what you have (or don&rsquo;t) and send honest
            notes, with no pressure and no jargon.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/free-website-check/">Get a free full website report</Button>
            <Button href={site.phoneHref} variant="outline-white">
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
