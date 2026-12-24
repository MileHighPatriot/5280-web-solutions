import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { kindOf, type Project } from "@/data/projects";
import { curly } from "@/lib/text";

/** One project: its homepage, then what it is. Styles: app/styles/work.css. */
export default function SiteCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <>
      <ViewTransition name={`project-${project.slug}`} share="shot" update="shot" default="none">
        <Link href={`/work/${project.slug}/`} tabIndex={-1} aria-hidden="true" className="work-shot">
          <Image src={project.images.desktop} alt="" width={1280} height={800} sizes={sizes} />
        </Link>
      </ViewTransition>
      <div className="work-text">
        <h3 className="type-3">
          <Link href={`/work/${project.slug}/`} className="underline-offset-4 hover:underline">
            {curly(project.name)}
          </Link>
        </h3>
        <p className="mt-2 text-quiet">
          {kindOf(project)}. {project.industry}, {project.location}
        </p>
        <p className="work-summary type-body mt-3">{curly(project.summary)}</p>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <Link href={`/work/${project.slug}/`} aria-label={`${project.name} case study`} className="link">
            Case study
          </Link>
          <a href={project.url} target="_blank" rel="noopener" className="link">
            Try the live site
            <span className="sr-only"> for {project.name}, in a new tab</span>
          </a>
        </p>
      </div>
    </>
  );
}
