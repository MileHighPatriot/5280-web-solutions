"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useRef, ViewTransition } from "react";
import { buttonClass } from "@/components/ui/Button";
import { ChevronIcon } from "@/components/ui/icons";
import { kindOf, type Project } from "@/data/projects";
import { curly } from "@/lib/text";

/** Inches of tape each site takes up. Its widths are in app/styles/home.css. */
const BAY = 118;

/**
 * Every project in a row, standing on one long tape. Desktop and phone are drawn at the same
 * scale, so you can see how different the two are. It's an ordinary sideways scroller: swipe,
 * trackpad, the two buttons, or tab through the links.
 */
export default function Rack({ projects }: { projects: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const move = (by: number) => {
    const el = scroller.current;
    const bay = el?.querySelector("article")?.clientWidth;
    if (el && bay) el.scrollBy({ left: by * bay, behavior: "smooth" });
  };
  const feet = Math.floor((projects.length * BAY) / 12);

  return (
    <div className="rack-frame">
      <div ref={scroller} className="rack" tabIndex={0} role="region" aria-label="Our work, scroll sideways">
        <div className="rack-row">
          {projects.map((project, i) => (
            <article key={project.slug} className="rack-bay">
              <Link href={`/work/${project.slug}/`} className="rack-screens" aria-label={`${project.name} case study`}>
                <ViewTransition name={`project-${project.slug}`} share="shot" default="none">
                  <span className="rack-desk">
                    <Image
                      src={project.images.desktop}
                      alt={`${project.name} website on a desktop`}
                      width={1280}
                      height={800}
                      sizes="(min-width: 1024px) 860px, 85vw"
                      loading={i ? "lazy" : undefined}
                    />
                  </span>
                </ViewTransition>
                <span className="rack-phone">
                  <Image
                    src={project.images.mobile}
                    alt={`${project.name} website on a phone`}
                    width={600}
                    height={1298}
                    sizes="(min-width: 1024px) 260px, 26vw"
                    loading={i ? "lazy" : undefined}
                  />
                </span>
              </Link>
              <div className="rack-label">
                <div>
                  <h3 className="type-3">
                    <Link
                      href={`/work/${project.slug}/`}
                      className="hover:underline hover:decoration-2 hover:underline-offset-4"
                    >
                      {curly(project.name)}
                    </Link>
                  </h3>
                  <p className="mt-1 text-quiet">
                    {kindOf(project)}. {project.industry}
                  </p>
                </div>
                <div className="max-w-[56ch]">
                  <p>{curly(project.summary)}</p>
                  <p className="mt-2 flex flex-wrap gap-x-6">
                    <Link href={`/work/${project.slug}/`} className="link py-1.5 font-semibold">
                      Read the case study
                      <span className="sr-only"> for {project.name}</span>
                    </Link>
                    <a href={project.url} target="_blank" rel="noopener" className="link py-1.5 font-semibold">
                      Try the live site
                      <span className="sr-only"> for {project.name}, in a new tab</span>
                    </a>
                  </p>
                </div>
              </div>
            </article>
          ))}
          <div className="rack-tape blade" aria-hidden="true">
            <div className="blade-ticks ticks" />
            {Array.from({ length: feet }, (_, i) => (
              <b key={i} style={{ "--n": (i + 1) * 12 } as CSSProperties}>
                {i + 1} ft
              </b>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          className={buttonClass("outline", "md", "w-14 px-0")}
          aria-label="Previous site"
        >
          <ChevronIcon className="h-6 w-6 rotate-90" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          className={buttonClass("outline", "md", "w-14 px-0")}
          aria-label="Next site"
        >
          <ChevronIcon className="h-6 w-6 -rotate-90" />
        </button>
        <Link href="/work/" className={buttonClass("primary", "md", "ml-2")}>
          All work
        </Link>
        {projects.some((project) => project.client) ? null : (
          <p className="text-quiet max-sm:mt-3 max-sm:basis-full sm:ml-4">
            Concept projects. Real client work is added as it launches.
          </p>
        )}
      </div>
    </div>
  );
}
