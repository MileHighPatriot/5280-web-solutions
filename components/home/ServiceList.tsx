import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { type WebsitePart, websiteParts } from "@/data/services";
import { site } from "@/data/site";
import { curly } from "@/lib/text";

type Found = { title: string; description: string };

/** A picture for each part of the website work, by its id. They only repeat what the words say. */
const art = (found: Found): Record<string, ReactNode> => ({
  "new-websites": (
    <div className="stratum-new">
      <Image src="/made/screens/landscaping-computer.jpg" alt="" width={1600} height={861} sizes="(min-width: 64rem) 46vw, 90vw" />
      <Image src="/made/screens/landscaping-phone.jpg" alt="" width={720} height={1558} sizes="(min-width: 64rem) 12vw, 26vw" />
    </div>
  ),
  redesigns: (
    <div className="stratum-redo">
      <Image src="/examples/roof-old.webp" alt="" width={1920} height={1200} sizes="(min-width: 64rem) 34vw, 70vw" />
      <Image src="/examples/roof-new.webp" alt="" width={1920} height={1200} sizes="(min-width: 64rem) 40vw, 80vw" />
    </div>
  ),
  "hosting-care": (
    <ul className="stratum-on">
      {["Hosting", "Domain", "Security", "Updates", "Uptime"].map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  ),
  "get-found": (
    <div className="stratum-found">
      <p>{site.domain}</p>
      <p>{found.title}</p>
      <p>{found.description}</p>
    </div>
  ),
});

/**
 * The website work as four great panes that stack up as you scroll, each a little lower in the sky
 * than the last: deep blue first, daylight at the end. The other services have their own list
 * (Made.tsx). Styles: app/styles/home.css. `found` is what Google shows for the homepage.
 */
export default function ServiceList({ found }: { found: Found }) {
  const pictures = art(found);
  return (
    <ul className="strata" style={{ "--count": websiteParts.length } as CSSProperties}>
      {websiteParts.map((part: WebsitePart, i) => (
        <li key={part.id} className="stratum" data-sky={i} style={{ "--n": i } as CSSProperties}>
          <div className="stratum-pane" data-portal={`service/${part.id}`}>
            <div className="stratum-tell">
              <h3 className="stratum-name" data-portal-title="">
                <Link href={`/services/#${part.id}`} className="after:absolute after:inset-0">
                  {part.title}
                </Link>
              </h3>
              <p className="type-lede">{curly(part.short)}</p>
            </div>
            <div className="stratum-art" aria-hidden="true">
              {pictures[part.id]}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
