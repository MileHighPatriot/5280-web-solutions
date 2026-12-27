import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SkylineStage from "@/components/work/SkylineStage";
import { buttonClass } from "@/components/ui/Button";
import { kindOf, type Project } from "@/data/projects";
import { curly } from "@/lib/text";

/** The same as [data-flat] in skyline.css, for a browser with scripts turned off. */
const plain = `.sky-stage{display:none}.sky-still{display:block}
@media (width > 53.75rem){.sky .sky-stop{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(2rem,5vw,5rem);align-items:center;min-height:0;padding-block:4rem}
.sky .sky-words{position:static;width:auto}}`;

/**
 * Every project, on a dark street where each site is a tower: its whole home page, top to bottom, as
 * tall as the page is long. The words scroll by as usual and the eye flies along with them, so a link
 * to a project's #slug lands there. The last plot is for the visitor. With no projects to show, the
 * towers are blank and dark, and the visitor's is the only one with its lights on. Drawing:
 * lib/skyline. Styles: app/styles/skyline.css. Without 3D, each project has an ordinary picture beside
 * it instead. `children` are the buttons under the heading, for when there's no list of names there.
 */
export default function Skyline({
  title,
  lede,
  projects,
  children,
}: {
  title: ReactNode;
  lede: ReactNode;
  projects: Project[];
  children?: ReactNode;
}) {
  const next = projects.length + 1;
  return (
    <div className="sky night under-bar" suppressHydrationWarning>
      <div className="sky-first" data-stop="">
        <header className="sky-top">
          <h1 className="type-hero">{title}</h1>
          <p className="type-lede mt-6 text-quiet">{lede}</p>
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </header>
        <Image
          src="/work/street.jpg"
          alt=""
          width={1600}
          height={1000}
          sizes="100vw"
          loading="lazy"
          className="sky-still"
        />
        <SkylineStage
          sites={projects.map(({ slug, name, room, images }) => ({
            slug,
            name,
            room,
            computer: { src: images.fullDesktop, width: 960, height: images.long.desktop },
            phone: { src: images.fullMobile, width: 440, height: images.long.mobile },
          }))}
        />
        {projects.length ? (
          <nav aria-label="Projects" className="sky-names">
            <ul>
              {projects.map((project) => (
                <li key={project.slug}>
                  <a href={`#${project.slug}`} data-name="">
                    {curly(project.name)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>

      {projects.length ? <h2 className="sr-only">Projects</h2> : null}
      {projects.map((project) => (
        <section
          key={project.slug}
          id={project.slug}
          aria-labelledby={`${project.slug}-name`}
          className="sky-stop"
          data-stop=""
        >
          <div className="sky-words">
            <h3 id={`${project.slug}-name`} className="type-1">
              <Link href={`/work/${project.slug}/`} className="underline-offset-8 hover:underline hover:decoration-3">
                {curly(project.name)}
              </Link>
            </h3>
            <p className="mt-4 text-quiet">
              {kindOf(project)}. {project.industry}, {project.location}
            </p>
            <p className="type-lede mt-4">{curly(project.summary)}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
              <Link
                href={`/work/${project.slug}/`}
                aria-label={`${project.name} case study`}
                className={buttonClass("outline")}
              >
                Case study
              </Link>
              <a href={project.url} target="_blank" rel="noopener" className="link py-2">
                Try the live site
                <span className="sr-only"> for {project.name}, in a new tab</span>
              </a>
            </p>
          </div>
          <Image
            src={project.images.desktop}
            alt=""
            width={1280}
            height={800}
            sizes="(min-width: 54rem) 52vw, 90vw"
            loading="lazy"
            className="sky-still"
          />
        </section>
      ))}

      <section aria-labelledby="yours" className="sky-stop sky-yours" data-stop="">
        <div className="sky-words">
          <p className="type-lede text-quiet">Now booking new projects</p>
          <h2 id="yours" className="type-1 mt-3">
            {projects.length ? <>Your business could be project {next}.</> : <>This spot could be yours.</>}
          </h2>
          <Link href="/free-website-check/" className={buttonClass("primary", "lg", "mt-8")}>
            Get a free full website report
          </Link>
        </div>
      </section>
      <noscript>
        <style>{plain}</style>
      </noscript>
    </div>
  );
}
