"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/ui/icons";
import { navItem } from "@/components/ui/navItem";
import { menuIndustries, trades } from "@/data/industries";
import { services } from "@/data/services";
import { curly } from "@/lib/text";

const openNow = services.filter((service) => service.status === "now");
const planned = services.filter((service) => service.status === "planned");

const plainLink =
  "flex min-h-11 items-center leading-tight font-medium decoration-blue decoration-2 underline-offset-4 hover:underline";

/**
 * Desktop "Services" panel: the services, the trade pages, and service areas. Services that aren't
 * open yet (data/services.ts) go in a short list of their own, so the panel fits on a laptop.
 * Opens on hover (with a short grace period) or click, closes on Escape, outside
 * click, or navigation.
 */
export default function ServicesMenu({ active }: { active: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // True while the menu is open because the mouse is over it, so the click that
  // usually follows a hover doesn't immediately toggle it shut.
  const hoverOpened = useRef(false);

  // Close whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        wrapRef.current?.querySelector("button")?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    if (!open) hoverOpened.current = true;
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      hoverOpened.current = false;
      setOpen(false);
    }, 180);
  };
  const toggle = () => {
    if (hoverOpened.current) {
      hoverOpened.current = false; // keep it open; a second click will close it
      setOpen(true);
    } else {
      setOpen((value) => !value);
    }
  };

  return (
    <div
      ref={wrapRef}
      className="flex"
      onPointerEnter={(event) => event.pointerType === "mouse" && show()}
      onPointerLeave={(event) => event.pointerType === "mouse" && hide()}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={toggle}
        className={`cursor-pointer ${navItem(active || open)}`}
      >
        Services
        <ChevronIcon className={`h-3.5 w-3.5 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        id="services-menu"
        inert={!open}
        className={`day absolute inset-x-0 top-full z-50 max-h-[calc(100svh-var(--header))] overflow-y-auto border-t border-rule bg-pane transition-[clip-path,visibility] duration-300 ease-settle ${
          open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="wrap grid grid-cols-[1.35fr_1fr] gap-x-12 pt-10 pb-9 xl:gap-x-24">
          <div>
            <h2 className="type-small text-quiet">What we do</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-7">
              {openNow.map((service) => (
                <li key={service.id} className="last:odd:col-span-2">
                  <Link
                    href={service.id === "websites" ? "/services/" : `/services/#${service.id}`}
                    className="group block"
                  >
                    <span className="type-3 block decoration-blue decoration-3 underline-offset-6 group-hover:underline">
                      {service.name}
                    </span>
                    <span className="type-small mt-1.5 block max-w-[52ch] text-quiet">{curly(service.short)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {planned.length ? (
              <>
                <h2 className="type-small mt-8 text-quiet">Planned, not open yet</h2>
                <ul className="mt-2 grid grid-cols-2 gap-x-10">
                  {planned.map((service) => (
                    <li key={service.id}>
                      <Link href={`/services/#${service.id}`} className={plainLink}>
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
          <div>
            <h2 className="type-small text-quiet">Who we help</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-8">
              {menuIndustries.map((industry) => (
                <li key={industry.slug}>
                  <Link href={`/industries/${industry.slug}/`} className={plainLink}>
                    {industry.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-stone">
          <ul className="wrap flex gap-9 text-[1rem] font-semibold">
            {[
              ["/services/", "All services"],
              ["/industries/", `All ${trades.length} trades`],
              ["/areas/", "Service areas"],
              ["/blueprint/", "Website planner"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-13 items-center underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
