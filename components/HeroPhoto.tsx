import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Decode from "@/components/ui/Decode";
import Button from "@/components/ui/Button";
import { Mist, Stars } from "@/components/ui/Scenery";
import HeroShowcase from "@/components/HeroShowcase";
import { listedProjects } from "@/data/projects";
import { heroPhoto, site } from "@/data/site";

// min-h-11 keeps the phone-only text links a full 44px tap target.
const textLink =
  "flex min-h-11 items-center justify-center text-sm font-semibold text-cream underline underline-offset-4";

function HeroCopy() {
  return (
    <div className="hero-copy min-w-0">
      <p className="t-mono fade-up text-cream/85">
        <Decode
          text="Web design · Fort Collins to Colorado Springs"
          duration={1100}
        />
      </p>
      {/* The slogan is live text from data/site.ts, one line per entry. Each line rises out of
          its own mask, one after the other; the last one carries the moonlight. */}
      <h1 className="hero-title mt-5">
        {site.taglineLines.map((line, i) => (
          <span key={line} className="line-mask">
            <span
              className={`line-rise whitespace-nowrap ${
                i === site.taglineLines.length - 1
                  ? "bg-gradient-to-r from-cream via-glow to-orange-soft bg-clip-text text-transparent"
                  : ""
              }`}
              style={{ "--d": `${120 + i * 100}ms` } as CSSProperties}
            >
              {line}{" "}
            </span>
          </span>
        ))}
      </h1>
      <p
        className="t-lede fade-up mt-6 max-w-xl text-pretty text-cream/90"
        style={{ animationDelay: "520ms" }}
      >
        Built and looked after by one local guy.
      </p>
      <div
        className="fade-up mt-8 flex flex-col gap-3 sm:flex-row"
        style={{ animationDelay: "620ms" }}
      >
        <Button href="/free-website-check/">
          Get a free full website report
        </Button>
        <Button href="/work/" variant="outline-light" className="hero-ghost max-sm:hidden">
          See our work
        </Button>
        {/* Phones get a call button instead; "See our work" drops to a text link under it. */}
        <div className="flex flex-col sm:hidden">
          <Button href={site.phoneHref} variant="outline-light" arrow={false} className="hero-ghost">
            Call {site.phoneDisplay}
          </Button>
          <a href={`sms:+1${site.phone}`} className={textLink}>
            or text
          </a>
          <Link href="/work/" className={textLink}>
            See our work
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Homepage hero: the moonlit peak photo with the slogan set over it as live text.
 *
 * Desktop: the photo fills the hero. The copy sits on the left over the dark pines, held by a
 * scrim, and a laptop and phone playing through the concept sites stand at the lower right, on
 * the lake, so the summit and the moon stay clear above them.
 * Phones and tablets: the photo is a band across the top, cropped to keep the summit and the
 * moon. The copy starts on its dark lower half (forest and water) and the devices follow below.
 *
 * Motion is light and all CSS: a few stars twinkle, mist drifts over the tree line, and the photo
 * moves slower than the page on scroll. With reduced motion it is a still picture.
 */
export default function HeroPhoto() {
  return (
    <section
      data-glow
      className="hero-timeline relative isolate overflow-hidden bg-navy-ink text-cream"
    >
      <div className="hero-photo absolute inset-x-0 top-0 -z-20 h-[30rem] overflow-hidden sm:h-[36rem] lg:h-full">
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes={heroPhoto.sizes}
          className="hero-drift hero-push origin-bottom object-cover object-[85%_50%] sm:object-[75%_40%] lg:object-[50%_32%]"
        />
        <Stars className="h-[45%] opacity-70" />
        <Mist className="top-[38%] h-[26%]" />
      </div>
      {/* Scrims. Phones: the band fades into the lake-dark page under the copy. Desktop: night
          holds the left side for the headline and the bottom edge for the readout. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[linear-gradient(180deg,rgba(3,11,20,.55)_0%,rgba(3,11,20,0)_16%,rgba(3,11,20,0)_40%,rgba(3,11,20,.62)_62%,#030b14_100%)] sm:h-[36rem] lg:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(3,11,20,.9)_0%,rgba(3,11,20,.72)_26%,rgba(3,11,20,.28)_48%,rgba(3,11,20,0)_64%),linear-gradient(0deg,#030b14_0%,rgba(3,11,20,.55)_14%,rgba(3,11,20,0)_38%),linear-gradient(180deg,rgba(3,11,20,.6)_0%,rgba(3,11,20,0)_18%)] lg:block" />

      <div className="container-x relative z-10 grid grid-cols-1 gap-x-10 gap-y-12 pt-[13.5rem] pb-10 sm:pt-[17rem] lg:min-h-[min(88svh,52rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:pt-16 lg:pb-14">
        <HeroCopy />
        <div className="device-rise mx-auto w-full max-w-xl lg:mr-0 lg:max-w-[30rem] lg:self-end">
          <HeroShowcase projects={listedProjects} />
        </div>
      </div>
      {/* Survey-style readout along the bottom edge */}
      <div
        aria-hidden="true"
        className="container-x relative z-10 flex items-center justify-between gap-6 pb-6 font-mono text-[0.68rem] tracking-[0.2em] text-cream/70"
      >
        <span className="hidden sm:inline">
          DENVER, CO · 39.7392° N, 104.9903° W
        </span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange" />
          ELEV. 5,280 FT
        </span>
      </div>
    </section>
  );
}
