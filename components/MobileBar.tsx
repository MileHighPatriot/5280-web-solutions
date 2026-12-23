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

  const item = "flex min-h-14 items-center justify-center gap-2 font-semibold";

  return (
    <nav
      aria-label="Quick contact"
      className={`on-black fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_auto] bg-black pb-[env(safe-area-inset-bottom)] text-white transition-transform duration-300 ease-pull sm:hidden ${
        visible ? "" : "translate-y-full"
      }`}
      inert={!visible}
    >
      <a href={site.phoneHref} className={item}>
        <PhoneIcon className="h-[1.125rem] w-[1.125rem]" />
        Call
      </a>
      <a href={site.smsHref} className={`${item} border-l border-white/25`}>
        <TextIcon className="h-[1.125rem] w-[1.125rem]" />
        Text
      </a>
      <Link href="/free-website-check/" className={`${item} bg-tape px-4 text-black`}>
        Free full website report
      </Link>
    </nav>
  );
}
