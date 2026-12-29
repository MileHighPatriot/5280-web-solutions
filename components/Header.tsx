"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import ServicesMenu from "@/components/ServicesMenu";
import { buttonClass } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/icons";
import { navItem } from "@/components/ui/navItem";
import { menuIndustries } from "@/data/industries";
import { primaryNav } from "@/data/nav";
import { site } from "@/data/site";
import { barColor } from "@/lib/barColor";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // The bar goes dark over the dark sections. The observer watches one line, just below the bar, so it
  // only has something to say when a section reaches it. A dark card on a light page is still a light
  // page, so only what's as wide as the window counts. The footer opens with a light room of its own.
  useEffect(() => {
    const root = document.documentElement;
    const under = new Set<Element>();
    let observer: IntersectionObserver;
    const watch = () => {
      observer?.disconnect();
      under.clear();
      const line = row.current!.getBoundingClientRect().bottom + 1;
      observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) under[isIntersecting ? "add" : "delete"](target);
          const light = [...under].some((room) => room.matches(".day"));
          root.dataset.bar = under.size && !light ? "night" : "day";
        },
        { rootMargin: `-${line}px 0px ${line + 1 - window.innerHeight}px 0px` },
      );
      for (const room of document.querySelectorAll<HTMLElement>(":is(main, footer) .night, footer.night, footer > .day")) {
        if (room.offsetWidth >= root.clientWidth) observer.observe(room);
      }
    };
    watch();
    window.addEventListener("resize", watch);
    return () => {
      window.removeEventListener("resize", watch);
      observer.disconnect();
      root.removeAttribute("data-bar");
    };
  }, [pathname]);

  // A phone's own bar, around the page, goes the same color as ours.
  useEffect(() => {
    const root = document.documentElement;
    const match = () => {
      const dark = !open && [root.dataset.bar, root.dataset.opening].includes("night");
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", barColor[dark ? "night" : "day"]);
    };
    const observer = new MutationObserver(match);
    observer.observe(root, { attributeFilter: ["data-bar", "data-opening"] });
    if (root.dataset.bar) match();
    return () => observer.disconnect();
  }, [open]);

  const isActive = (href: string) =>
    pathname.startsWith(href) ||
    // The Services menu also covers the trade and service-area pages.
    (href === "/services/" && (pathname.startsWith("/industries/") || pathname.startsWith("/areas/")));

  return (
    <header className="site-header sticky top-0 z-50" data-open={open || undefined}>
      <div ref={row} className="site-bar gap-3 sm:gap-6">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="mr-auto shrink-0 py-3"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden h-full items-stretch lg:flex xl:gap-2">
          {primaryNav.map((link) =>
            link.href === "/services/" ? (
              <ServicesMenu key={link.href} active={isActive(link.href)} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={navItem(isActive(link.href))}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <a
          href={site.phoneHref}
          className="hidden font-medium whitespace-nowrap hover:underline hover:underline-offset-4 xl:inline"
        >
          Call {site.phoneDisplay}
        </a>
        <Link href="/free-website-check/" className={buttonClass("primary", "md", "max-sm:hidden")}>
          Get a free full website report
        </Link>
        <a
          href={site.phoneHref}
          aria-label={`Call ${site.phoneDisplay}`}
          className="flex h-11 w-11 items-center justify-center sm:hidden"
        >
          <PhoneIcon className="h-[1.375rem] w-[1.375rem]" />
        </a>
        <button
          type="button"
          className="min-h-11 cursor-pointer px-3 font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-var(--header))] overflow-y-auto bg-paper lg:hidden"
      >
        <nav
          aria-label="Mobile"
          className="wrap flex min-h-full flex-col pt-2 pb-8"
          onClick={(event) => (event.target as HTMLElement).closest("a") && setOpen(false)}
        >
          <ul>
            {primaryNav.map((link) => (
              <li key={link.href} className="border-b border-rule">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`type-1 block py-3.5 ${isActive(link.href) ? "text-accent" : ""}`}
                >
                  {link.label}
                </Link>
                {link.href === "/services/" ? (
                  <div className="pb-5">
                    <p className="type-small text-quiet">Who we help</p>
                    <ul className="mt-1 grid grid-cols-2 gap-x-4">
                      {menuIndustries.map((industry) => (
                        <li key={industry.slug}>
                          <Link
                            href={`/industries/${industry.slug}/`}
                            className="flex min-h-11 items-center leading-tight"
                          >
                            {industry.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href="/industries/" className="link flex min-h-11 items-center font-semibold">
                          All trades
                        </Link>
                      </li>
                      <li>
                        <Link href="/areas/" className="link flex min-h-11 items-center font-semibold">
                          Service areas
                        </Link>
                      </li>
                      <li>
                        <Link href="/blueprint/" className="link flex min-h-11 items-center font-semibold">
                          Website planner
                        </Link>
                      </li>
                      <li>
                        <Link href="/faq/" className="link flex min-h-11 items-center font-semibold">
                          FAQ
                        </Link>
                      </li>
                      <li className="col-span-2">
                        <Link href="/services/#tools" className="link flex min-h-11 items-center font-semibold">
                          Case studies, lumber &amp; more
                        </Link>
                      </li>
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href="/free-website-check/" className={buttonClass("primary")}>
              Get a free full website report
            </Link>
            <a href={site.phoneHref} className={buttonClass("outline")}>
              Call {site.phoneDisplay}
            </a>
            <a href={site.emailHref} className="flex min-h-11 items-center justify-center">
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
