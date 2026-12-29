"use client";

import { usePathname } from "next/navigation";
import Grade from "@/components/glass/Grade";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

// The homepage asks for itself, two put the form front and center, and the rest end with a pitch of their own.
const hiddenOn = ["/", "/contact/", "/free-website-check/", "/blueprint/", "/industries/hvac/", "/industries/roofing/"];

/** The last word on nearly every page: the grade the free report ends in, and how to get one. */
export default function FooterPitch() {
  const pathname = usePathname();
  if (hiddenOn.includes(pathname)) return null;
  return (
    <div className="day upland upland-low">
      <div className="wrap grid items-center gap-x-[clamp(1.5rem,5vw,5.5rem)] gap-y-2 py-[clamp(3rem,9vh,6rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Grade day className="h-[42svh] max-h-[34rem] lg:h-[62vh]" />
        <div>
          <h2 className="type-mega grows [--cap:5.4vw] max-lg:[--cap:10vw]">Let&rsquo;s get your business online right.</h2>
          <p className="type-lede mt-6 max-w-[52ch] text-quiet">
            Start with a free full website report. We&rsquo;ll look at what you have (or don&rsquo;t) and send honest
            notes, with no pressure and no jargon.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/free-website-check/">Get a free full website report</Button>
            <Button href={site.phoneHref} variant="outline">
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
