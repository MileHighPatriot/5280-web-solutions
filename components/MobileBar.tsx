"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PhoneIcon, TextIcon } from "@/components/ui/icons";
import { site } from "@/data/site";

// Pages that already put the form front and center don't need the bar.
const hiddenOn = ["/contact/", "/free-website-check/", "/industries/hvac/", "/industries/roofing/"];

/** Phone-only action bar that slides up once the visitor scrolls past the first screen. */
export default function MobileBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (hiddenOn.some((path) => pathname.startsWith(path))) return null;

  const item = "flex min-h-13 items-center justify-center gap-2 rounded-full text-[0.9375rem] font-semibold";

  return (
    <nav
      aria-label="Quick contact"
      className={`night fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_auto] gap-2 bg-ink/98.5 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-transform duration-300 ease-settle sm:hidden ${
        visible ? "" : "translate-y-full"
      }`}
      inert={!visible}
    >
      <a href={site.phoneHref} className={`${item} shadow-[inset_0_0_0_1.5px_var(--tone-rule)]`}>
        <PhoneIcon className="h-[1.125rem] w-[1.125rem] max-[22rem]:hidden" />
        Call
      </a>
      <a href={site.smsHref} className={`${item} shadow-[inset_0_0_0_1.5px_var(--tone-rule)]`}>
        <TextIcon className="h-[1.125rem] w-[1.125rem] max-[22rem]:hidden" />
        Text
      </a>
      <Link href="/free-website-check/" className={`${item} bg-blue px-4 whitespace-nowrap text-white`}>
        Free website report
      </Link>
    </nav>
  );
}
