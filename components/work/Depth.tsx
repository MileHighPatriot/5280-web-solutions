import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import LiveSite, { presetFor } from "@/components/live/LiveSite";
import DepthStarter from "@/components/work/DepthStarter";
import { DownIcon } from "@/components/ui/icons";
import { kindOf, type Project } from "@/data/projects";
import { curly } from "@/lib/text";

/** The example sites that hang here until there's real work to show, by trade (data/blueprint.ts). Each one's
    page opens with the same site, live. (Roofing and HVAC have pages of another kind.) */
const stand = ["kitchens-baths", "painting", "landscaping", "electrical", "masonry", "decks"];

/**
 * The gallery on the work page. Every project hangs one behind another, and scrolling goes past them. Open one
 * and it grows into its page (lib/portal.ts); Back puts you in front of it again. Movement: lib/depth.ts.
 * Styles: app/styles/depth.css. With less motion or no scripts it's an ordinary grid of the same cards.
 */
export default function Depth({ projects }: { projects: Project[] }) {
  const items = projects.length
    ? projects.map((project) => ({
        key: project.slug,
        name: project.name,
        line: `${kindOf(project)}. ${project.industry}, ${project.location}`,
        href: `/work/${project.slug}/`,
        open: "Open the project",
        picture: <Image src={project.images.desktop} alt="" width={1280} height={800} sizes="(min-width: 54rem) 60vw, 90vw" />,
      }))
    : stand.map((type) => {
        const { example, chip } = presetFor(type);
        return {
          key: type,
          name: example,
          line: `${chip}. A company we made up, not a client.`,
          href: `/industries/${type}/`,
          open: "Open the live example",
          picture: (
            <div className="lv-screen">
              <LiveSite type={type} name="" />
            </div>
          ),
        };
      });

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="depth night"
      style={{ "--count": items.length } as CSSProperties}
    >
      <header className="depth-tell">
        <h2 id="gallery-title" className="type-mega grows">
          {projects.length ? "Walk past the work." : "Walk past a few examples."}
        </h2>
        <p className="type-lede max-w-[34em] text-quiet">
          {projects.length
            ? "Keep scrolling to go from one to the next. Open any of them for the whole story."
            : "Keep scrolling to go from one to the next. Open any of them and it’s a live page, not a picture."}
        </p>
        <DownIcon className="depth-cue h-7 w-7" />
      </header>
      <div className="depth-track">
        <ol className="depth-view">
          {items.map((item, i) => (
            <li key={item.key} className="depth-item" style={{ "--i": i } as CSSProperties}>
              <Link
                href={item.href}
                tabIndex={-1}
                aria-hidden="true"
                className="depth-shot"
                data-portal={`gallery/${item.key}`}
              >
                {item.picture}
              </Link>
              <div className="depth-words">
                <div>
                  <h3 className="type-3">{curly(item.name)}</h3>
                  <p className="mt-1 text-quiet">{item.line}</p>
                </div>
                <Link href={item.href} className="depth-open" data-opens="">
                  {item.open}
                  <span className="sr-only">: {item.name}</span>
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <DepthStarter />
    </section>
  );
}
