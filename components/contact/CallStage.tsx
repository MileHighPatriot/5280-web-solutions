import GlassWord from "@/components/glass/GlassWord";
import OpenNow from "@/components/OpenNow";
import { buttonClass } from "@/components/ui/Button";
import { PhoneIcon, TextIcon } from "@/components/ui/icons";
import { site } from "@/data/site";

/**
 * The top of the contact page: the phone number in solid glass, as large as the screen allows. It's a
 * link to call, and it rings when you point at it. Styles: app/styles/call.css.
 */
export default function CallStage({ title, lede }: { title: string; lede: string }) {
  return (
    <header className="call-stage">
      <div className="call-head">
        <h1 className="type-1">{title}</h1>
        <p className="call-lede type-lede">{lede}</p>
      </div>
      <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`} className="call-number">
        <GlassWord main left rings tip={6} text={site.phoneDisplay.replaceAll("-", " ")} className="call-glass" />
      </a>
      <div className="call-desk type-body">
        <div className="flex flex-wrap gap-3">
          <a href={site.phoneHref} className={buttonClass("primary")}>
            <PhoneIcon />
            <span>
              Call <span className="max-sm:hidden">{site.phoneDisplay}</span>
            </span>
          </a>
          <a href={site.smsHref} className={buttonClass("outline")}>
            <TextIcon />
            Text
          </a>
        </div>
        <p className="mt-5 flex flex-wrap gap-x-5 font-semibold">
          {site.hours}
          <OpenNow className="font-normal" />
        </p>
        <p className="text-quiet">Texts after hours are answered the next business day.</p>
      </div>
    </header>
  );
}
