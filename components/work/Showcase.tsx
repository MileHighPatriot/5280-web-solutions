import Image from "next/image";
import { ViewTransition } from "react";
import { Blade, Hook } from "@/components/tape/Tape";
import ScrollView from "@/components/work/ScrollView";
import type { Project } from "@/data/projects";

/**
 * A project's whole homepage at desktop and phone size, side by side on tapes at the same scale.
 * As you scroll, both windows scroll together. That's a CSS scroll-driven animation; browsers
 * without it get two windows you can scroll yourself. Styles: app/styles/work.css.
 */
export default function Showcase({ project }: { project: Project }) {
  const domain = project.url.replace(/^https:\/\/|\/$/g, "");
  return (
    <div className="showcase">
      <div className="showcase-pin">
        <div className="wrap showcase-row">
          <ViewTransition name={`project-${project.slug}`} share="shot" default="none">
            <figure className="show show-desk">
              <div className="window-bar" aria-hidden="true">
                <span>{domain}</span>
              </div>
              <ScrollView label={`${project.name} on a desktop`}>
                <Image
                  src={project.images.fullDesktop}
                  alt={`The ${project.name} homepage on a desktop screen`}
                  width={960}
                  height={3600}
                  sizes="(min-width: 80rem) 944px, 92vw"
                  loading="eager"
                  fetchPriority="high"
                  className="show-page"
                />
              </ScrollView>
              <div className="show-tape" aria-hidden="true">
                <Hook />
                <Blade max={80} />
              </div>
            </figure>
          </ViewTransition>
          <figure className="show show-phone">
            <ScrollView label={`${project.name} on a phone`}>
              <Image
                src={project.images.fullMobile}
                alt={`The ${project.name} homepage on a phone`}
                width={440}
                height={5866}
                sizes="(min-width: 80rem) 288px, 60vw"
                loading="eager"
                className="show-page"
              />
            </ScrollView>
            <div className="show-tape" aria-hidden="true">
              <Hook />
              <Blade max={24.375} />
            </div>
          </figure>
        </div>
      </div>
    </div>
  );
}
