import Link from "next/link";
import { liveFonts } from "@/components/live/fonts";
import LivePoster from "@/components/live/LivePoster";

/** A few trades as posters, each one a link to its page. */
export default function PosterRow({ items }: { items: { slug: string; label: string }[] }) {
  return (
    <ul className="poster-row">
      {items.map(({ slug, label }) => (
        <li key={slug}>
          <div className={`tile ${liveFonts[slug]}`} data-live={slug}>
            <LivePoster type={slug} />
            <h3 className="lv-h">
              <Link href={`/industries/${slug}/`}>{label}</Link>
            </h3>
          </div>
        </li>
      ))}
    </ul>
  );
}
