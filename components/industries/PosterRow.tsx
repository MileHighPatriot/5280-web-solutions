import Link from "next/link";
import { liveFonts } from "@/components/live/fonts";
import LivePoster from "@/components/live/LivePoster";

/** A few kinds of business as posters, each one a link to its industry page. */
export default function PosterRow({ items }: { items: { slug: string; name: string }[] }) {
  return (
    <ul className="poster-row">
      {items.map(({ slug, name }) => (
        <li key={name}>
          <div className={`tile ${liveFonts[slug]}`} data-live={slug}>
            <LivePoster type={slug} />
            <h3 className="lv-h">
              <Link href={`/industries/${slug}/`}>{name}</Link>
            </h3>
          </div>
        </li>
      ))}
    </ul>
  );
}
