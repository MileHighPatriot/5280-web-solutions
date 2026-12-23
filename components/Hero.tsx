import Link from "next/link";
import Stage from "@/components/live/Stage";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

/** Homepage first screen: the promise, two ways to start, and a site to pull on. */
export default function Hero() {
  return (
    <section aria-labelledby="hero" className="hero wrap">
      <div className="hero-top">
        <h1 id="hero" className="type-hero">
          {site.taglineLines[0]} <br className="max-sm:hidden" />
          {site.taglineLines[1]}
        </h1>
        <div className="hero-side">
          <p className="type-lede text-black">Built and looked after by one local guy.</p>
          <div className="mt-4 flex flex-wrap gap-2.5 lg:max-xl:flex-col lg:max-xl:items-start">
            <Button href="/free-website-check/" className="max-sm:w-full">
              Get a free full website report
            </Button>
            <Button href="/work/" variant="outline" className="max-sm:hidden">
              See our work
            </Button>
          </div>
          <p className="mt-3.5 flex flex-wrap gap-x-5">
            <span>
              <a href={site.phoneHref} className="link font-semibold">
                Call {site.phoneDisplay}
              </a>{" "}
              or{" "}
              <a href={site.smsHref} className="link font-semibold">
                text
              </a>
            </span>
            <Link href="/work/" className="link font-semibold sm:hidden">
              See our work
            </Link>
          </p>
        </div>
      </div>
      <Stage />
    </section>
  );
}
