"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import ServicesMenu from "@/components/ServicesMenu";
import ScrollTape from "@/components/tape/ScrollTape";
import { buttonClass } from "@/components/ui/Button";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { menuIndustries } from "@/data/industries";
import { primaryNav } from "@/data/nav";
import { site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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

  const isActive = (href: string) =>
    pathname.startsWith(href) ||
    // The Services menu also covers the industry and service-area pages.
    (href === "/services/" && (pathname.startsWith("/industries/") || pathname.startsWith("/areas/")));

  return (
    <header className="site-header sticky top-0 z-50 bg-white text-black">
      <div className="wrap flex h-(--header) items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden h-full items-stretch gap-1 lg:flex xl:gap-3">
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

        <div className="flex items-center gap-1 sm:gap-5">
          <a
            href={site.phoneHref}
            className="hidden font-semibold whitespace-nowrap hover:underline hover:underline-offset-4 xl:inline"
          >
            Call {site.phoneDisplay}
          </a>
          <Link href="/free-website-check/" className={buttonClass("primary", "md", "max-sm:hidden")}>
            Get my free website report
          </Link>
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phoneDisplay}`}
            className="flex h-12 w-12 items-center justify-center sm:hidden"
          >
            <PhoneIcon className="h-[1.375rem] w-[1.375rem]" />
          </a>
          <button
            type="button"
            className="-mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open ? null : <ScrollTape />}

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-var(--header))] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav
          aria-label="Mobile"
          className="wrap flex min-h-full flex-col pt-3 pb-8"
          onClick={(event) => (event.target as HTMLElement).closest("a") && setOpen(false)}
        >
          <ul>
            {primaryNav.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="type-num block py-3 text-[2.75rem] leading-none"
                >
                  <span className={isActive(link.href) ? "bg-tape px-2 -ml-2 inline-block" : ""}>{link.label}</span>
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
                          All industries
                        </Link>
                      </li>
                      <li>
                        <Link href="/areas/" className="link flex min-h-11 items-center font-semibold">
                          Service areas
                        </Link>
                      </li>
                      <li>
                        <Link href="/blueprint/" className="link flex min-h-11 items-center font-semibold">
                          Website blueprint
                        </Link>
                      </li>
                      <li>
                        <Link href="/faq/" className="link flex min-h-11 items-center font-semibold">
                          FAQ
                        </Link>
                      </li>
                      <li className="col-span-2">
                        <Link href="/services/#design" className="link flex min-h-11 items-center font-semibold">
                          Logos, graphics &amp; video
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

/** A nav item. The page you're on gets a strip of tape under it. */
export function navItem(active: boolean) {
  return `relative flex items-center gap-1.5 px-3 text-[1.0625rem] font-medium after:absolute after:inset-x-3 after:bottom-0 after:h-1.5 after:bg-tape hover:after:block ${
    active ? "after:block" : "after:hidden"
  }`;
}
