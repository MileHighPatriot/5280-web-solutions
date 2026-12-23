import Link from "next/link";
import FooterPitch from "@/components/FooterPitch";
import Logo from "@/components/Logo";
import OpenNow from "@/components/OpenNow";
import Year from "@/components/Year";
import { footerNav, legalNav } from "@/data/nav";
import { site } from "@/data/site";

export default function Footer() {
  const link = "flex min-h-11 items-center underline-offset-4 hover:underline sm:min-h-9";
  const heading = "type-small text-chalkdust";
  return (
    <footer className="on-black bg-black text-white">
      <FooterPitch />

      <div className="wrap">
        <div className="grid gap-x-10 gap-y-12 pt-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.6fr_1.2fr_1.15fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[30ch] text-chalkdust">
              {site.tagline} Designed, built, and cared for on the Front Range.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-6">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Contact</h2>
            <ul className="mt-2">
              <li>
                <a href={site.phoneHref} className={link}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.footerEmailHref} className={link}>
                  {site.footerEmail}
                </a>
              </li>
              <li className="flex min-h-11 flex-col justify-center sm:min-h-9">
                {site.hours}
                <OpenNow className="type-small text-chalkdust" />
              </li>
              {site.googleReviewUrl && (
                <li>
                  <a href={site.googleReviewUrl} className={link}>
                    Review us on Google
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Serving the Front Range</h2>
            <p className="mt-3.5 leading-relaxed text-chalkdust">{site.cities.join(", ")}</p>
          </div>
        </div>
      </div>

      {/* The bottom of the page is the end of the tape: a mile. */}
      <div aria-hidden="true" className="mile">
        {[500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500].map((ft) => (
          <b
            key={ft}
            className={[1000, 2000, 3000].includes(ft) ? "" : ft === 4500 ? "max-lg:hidden" : "max-sm:hidden"}
            style={{ left: `${(ft / 5280) * 100}%` }}
          >
            {ft.toLocaleString("en-US")}
          </b>
        ))}
        <b className="mile-end">5,280 ft</b>
      </div>

      <div className="wrap flex flex-col gap-x-8 gap-y-1 pt-5 pb-28 text-chalkdust sm:flex-row sm:items-center sm:justify-between sm:pb-6">
        <p className="type-small">
          &copy; <Year /> {site.name}. Built in Colorado.
        </p>
        <ul className="type-small flex gap-6">
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={link}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
