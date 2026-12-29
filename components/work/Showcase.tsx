import Image from "next/image";
import { ViewTransition } from "react";
import ScrollView from "@/components/work/ScrollView";
import type { Project } from "@/data/projects";

/**
 * A project's whole homepage at desktop and phone size, side by side at the same scale. As you
 * scroll, both windows scroll together. That's a CSS scroll-driven animation; browsers without it
 * get two windows you can scroll yourself. lib/rollout borrows the two pictures. Styles:
 * app/styles/work.css.
 */
export default function Showcase({
  project,
}: {
  project: Pick<Project, "slug" | "name" | "url"> & {
    images: Pick<Project["images"], "fullDesktop" | "fullMobile" | "long">;
  };
}) {
  const domain = project.url.replace(/^https:\/\/|\/$/g, "");
  return (
    <div className="showcase night">
      <div className="showcase-pin night-lit">
        <div className="wrap showcase-row">
          <ViewTransition name={`project-${project.slug}`} share="shot" default="none">
            <figure className="show show-desk">
              <div className="show-sheet">
                <div className="window-bar" aria-hidden="true">
                  <span>{domain}</span>
                </div>
                <ScrollView label={`${project.name} on a desktop`}>
                  <Image
                    src={project.images.fullDesktop}
                    alt={`The ${project.name} homepage on a desktop screen`}
                    width={960}
                    height={project.images.long.desktop}
                    sizes="(min-width: 80rem) 1120px, 92vw"
                    data-sheet=""
                    className="show-page"
                  />
                </ScrollView>
              </div>
            </figure>
          </ViewTransition>
          <figure className="show show-phone">
            <div className="show-sheet">
              <ScrollView label={`${project.name} on a phone`}>
                <Image
                  src={project.images.fullMobile}
                  alt={`The ${project.name} homepage on a phone`}
                  width={440}
                  height={project.images.long.mobile}
                  sizes="(min-width: 80rem) 340px, 60vw"
                  data-sheet=""
                  className="show-page"
                />
              </ScrollView>
            </div>
          </figure>
        </div>
      </div>
    </div>
  );
}
