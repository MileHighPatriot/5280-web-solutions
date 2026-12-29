import Link from "next/link";
import FooterPitch from "@/components/FooterPitch";
import Logo from "@/components/Logo";
import OpenNow from "@/components/OpenNow";
import Year from "@/components/Year";
import { footerNav, legalNav } from "@/data/nav";
import { site } from "@/data/site";

export default function Footer() {
  const link = "flex min-h-11 items-center underline-offset-4 hover:underline sm:min-h-9";
  const heading = "type-small text-quiet";
  return (
    <footer className="opens night">
      <FooterPitch />

      <div className="wrap">
        <div className="grid gap-x-10 gap-y-12 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.5fr_1.1fr_1.2fr] lg:pt-20">
          <div>
            <Logo />
            <p className="mt-5 max-w-[32ch] text-quiet">
              {site.tagline} Designed, built, and cared for on the Front Range.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-2 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-10 lg:gap-x-8">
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
                <OpenNow className="type-small text-quiet" />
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
            <p className="mt-3.5 leading-relaxed text-quiet">{site.cities.join(", ")}</p>
          </div>
        </div>

        <div className="footer-dusk" aria-hidden="true">
          <p className="footer-mark wide">5280</p>
        </div>

        <div className="flex flex-col gap-x-8 gap-y-1 border-t border-rule pt-5 pb-28 text-quiet sm:flex-row sm:items-center sm:justify-between sm:pb-6">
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
      </div>
    </footer>
  );
}
