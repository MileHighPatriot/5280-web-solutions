"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { type ComponentType, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Button from "@/components/ui/Button";
import { ComputerIcon, MobileIcon, TabletIcon } from "@/components/ui/icons";
import { addMover, ease, followPointer, isCalm, mix, pointer, wake } from "@/lib/motion";
import { setVisitor, useVisitor } from "@/lib/visitor";

const screens = {
  computer: { label: "Computer", Icon: ComputerIcon, width: 1600, height: 861 },
  tablet: { label: "Tablet", Icon: TabletIcon, width: 1000, height: 1341 },
  phone: { label: "Phone", Icon: MobileIcon, width: 720, height: 1558 },
} as const;

type Screen = keyof typeof screens;

/** The visitor's own site, among the concept sites. */
const YOURS = "yours";

export type ConceptSite = { slug: string; label: string; name: string; url: string };
export type BusinessKind = { slug: string; label: string; example: string; a: string };
type LiveSite = ComponentType<{ type: string; name: string; town?: string }>;

/** What's on the device right now. It lags behind what's picked, because the device has to turn first. */
type Face = { site: string; screen: Screen; kind: string };

const imageFor = (site: string, screen: Screen) => ({
  src: `/work/screens/${site}-${screen}.jpg`,
  width: screens[screen].width,
  height: screens[screen].height,
  sizes: screen === "computer" ? "(min-width: 54rem) 58vw, 94vw" : "(min-width: 54rem) 30vw, 60vw",
});

/** Fetches a picture and gets it ready to draw, so the device never turns around blank. */
function getReady(site: string, screen: Screen) {
  const { props } = getImageProps({ ...imageFor(site, screen), alt: "" });
  const image = new window.Image();
  image.sizes = props.sizes ?? "";
  image.srcset = props.srcSet ?? "";
  image.src = props.src;
  return image.decode().catch(() => {});
}

/** One website on a computer, a tablet and a phone: a few concept sites, and a live one with the visitor's name on it. */
export default function Screens({ sites, kinds }: { sites: ConceptSite[]; kinds: BusinessKind[] }) {
  const visitor = useVisitor();
  const [picked, setPicked] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>("computer");
  const [face, setFace] = useState<Face>({ site: sites[0].slug, screen: "computer", kind: kinds[0].slug });
  const [Live, setLive] = useState<LiveSite | null>(null);
  const device = useRef<HTMLDivElement>(null);

  // Someone who has already told another page their business's name sees it here first.
  const site = picked ?? (visitor.name ? YOURS : sites[0].slug);
  const kind = kinds.find((option) => option.slug === visitor.type) ?? kinds[0];
  const concept = sites.find((option) => option.slug === site);
  const shown = sites.find((option) => option.slug === face.site);
  const shownKind = kinds.find((option) => option.slug === face.kind) ?? kinds[0];
  const name = visitor.name.trim() || shownKind.example;

  // Turn it edge-on, change it while nobody can see the face, and turn it back.
  useEffect(() => {
    const el = device.current!;
    const next: Face = { site, screen, kind: kind.slug };
    if (next.site === face.site && next.screen === face.screen && (site !== YOURS || next.kind === face.kind)) return;
    let stale = false;
    const ready =
      site === YOURS
        ? import("@/components/live/LiveSite").then((live) => !stale && setLive(() => live.default))
        : getReady(site, screen);
    (async () => {
      if (!isCalm()) {
        const now = getComputedStyle(el).transform;
        el.getAnimations().forEach((animation) => animation.cancel());
        const away = el.animate([{ transform: now }, { transform: "rotateX(6deg) rotateY(88deg)" }], {
          duration: 260,
          easing: "cubic-bezier(.5,0,.9,.5)",
          fill: "forwards",
        });
        await away.finished.catch(() => {});
      }
      await ready;
      if (stale) return;
      flushSync(() => setFace(next));
      el.getAnimations().forEach((animation) => animation.cancel());
      if (isCalm()) return;
      el.animate(
        [
          { transform: "rotateX(6deg) rotateY(-92deg)" },
          { transform: "rotateX(var(--rx, 6deg)) rotateY(var(--ry, -13deg))" },
        ],
        { duration: 620, easing: "cubic-bezier(.12,.8,.2,1)" },
      );
    })();
    return () => {
      stale = true;
    };
  }, [site, screen, kind.slug, face]);

  // It leans toward the pointer.
  useEffect(() => {
    if (isCalm()) return;
    const el = device.current!;
    const lean = { x: 0, y: 0 };
    followPointer();
    addEventListener("scroll", wake, { passive: true });
    const stop = addMover((dt) => {
      const box = el.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return false;
      lean.x = mix(lean.x, pointer.x, ease(dt, 5));
      lean.y = mix(lean.y, pointer.y, ease(dt, 5));
      el.style.setProperty("--ry", `${-13 + lean.x * 12}deg`);
      el.style.setProperty("--rx", `${4 - lean.y * 7}deg`);
      return Math.abs(lean.x - pointer.x) + Math.abs(lean.y - pointer.y) > 0.003;
    });
    return () => {
      stop();
      removeEventListener("scroll", wake);
    };
  }, []);

  const change = (patch: { name?: string; type?: string }) => {
    setVisitor(patch);
    setPicked(YOURS);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="screens night">
      <div className="screens-tell">
        <h2 id="work-title" className="type-1">
          Every site has to work on every screen.
        </h2>
        <p className="type-lede mt-[min(1.25rem,2.4vh)] max-w-[34em] text-quiet">
          Pick a business, or type in your own, then see its site on a computer, a tablet and a phone.
        </p>
      </div>

      <fieldset className="tabs screens-sites">
        <legend>Business</legend>
        {[...sites, { slug: YOURS, label: "Yours" }].map((option) => (
          <label key={option.slug} onPointerEnter={() => option.slug !== YOURS && getReady(option.slug, screen)}>
            <input
              type="radio"
              name="screens-site"
              value={option.slug}
              checked={site === option.slug}
              onChange={() => setPicked(option.slug)}
              className="pick-input"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>

      <div className="bench">
        <div ref={device} className="device" data-screen={face.screen}>
          {shown || !Live ? (
            <div className="device-face">
              <Image
                key={`${face.site}-${face.screen}`}
                {...imageFor((shown ?? sites[0]).slug, face.screen)}
                alt={`${(shown ?? sites[0]).name}, a concept website, on a ${face.screen}`}
              />
            </div>
          ) : (
            <div
              className="device-face"
              role="img"
              aria-label={`Preview: ${shownKind.a} website for ${name}, on a ${face.screen}`}
            >
              <div className="lv-screen">
                <Live type={face.kind} name={visitor.name} town={visitor.town} />
              </div>
            </div>
          )}
        </div>
      </div>

      <fieldset className="tabs screens-sizes">
        <legend className="sr-only">Screen</legend>
        {(Object.keys(screens) as Screen[]).map((key) => {
          const { label, Icon } = screens[key];
          return (
            <label key={key} onPointerEnter={() => concept && getReady(concept.slug, key)}>
              <input
                type="radio"
                name="screens-size"
                value={key}
                checked={screen === key}
                onChange={() => setScreen(key)}
                className="pick-input"
              />
              <span>
                <Icon className="h-[1.375rem] w-[1.375rem]" />
                {label}
              </span>
            </label>
          );
        })}
      </fieldset>

      <div className="screens-yours">
        <div className="field">
          <label htmlFor="screens-name" className="field-label">
            Your business name
          </label>
          <input
            id="screens-name"
            className="input"
            value={visitor.name}
            onChange={(event) => change({ name: event.target.value })}
            maxLength={40}
            autoComplete="organization"
            enterKeyHint="done"
            spellCheck={false}
          />
        </div>
        <div className="field">
          <label htmlFor="screens-kind" className="field-label">
            Kind of business
          </label>
          <select
            id="screens-kind"
            className="input"
            value={kind.slug}
            onChange={(event) => change({ type: event.target.value })}
          >
            {kinds.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="type-small screens-note text-quiet" aria-live="polite">
        {concept ? (
          <>
            {concept.name} is a concept project, not a real business.{" "}
            <a href={concept.url} target="_blank" rel="noopener" className="link font-semibold">
              Open the full site
            </a>
          </>
        ) : (
          <>
            This one is live, not a picture of a page, with sample words and drawings for now.{" "}
            <Link href="/blueprint/" className="link font-semibold">
              Plan what goes on yours
            </Link>
          </>
        )}
      </p>

      <div className="screens-more">
        <Button href="/work/" variant="outline" className="max-sm:w-full">
          See all our work
        </Button>
      </div>
    </section>
  );
}
