"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { preload } from "react-dom";
import { buttonClass } from "@/components/ui/Button";
import SiteCard from "@/components/work/SiteCard";
import type { Project } from "@/data/projects";

type View = "desktop" | "phone";

const phoneSizes = "(min-width: 64rem) 280px, 44vw";

/** Fetches the phone screenshots just before they're needed, so the switch has something to show. */
function warmPhones(projects: Project[]) {
  for (const project of projects) {
    const { props } = getImageProps({
      src: project.images.mobile,
      alt: "",
      width: 600,
      height: 1298,
      sizes: phoneSizes,
    });
    preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes });
  }
}

/** Every listed project, on a desktop or a phone. One switch changes them all. */
export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [picked, setPicked] = useState<View>("desktop");
  // The switch answers right away; the grid follows as a view transition.
  const view = useDeferredValue(picked);
  const next = projects.length + 1;

  return (
    <>
      <fieldset className="work-switch">
        <legend className="sr-only">Show every project on</legend>
        <span aria-hidden="true" className="type-4 text-black">
          Show all {projects.length} on a
        </span>
        <span className="choices">
          {(["desktop", "phone"] as const).map((option) => (
            <label key={option} onPointerEnter={() => warmPhones(projects)} onFocus={() => warmPhones(projects)}>
              <input
                type="radio"
                name="work-view"
                checked={picked === option}
                onChange={() => setPicked(option)}
                className="pick-input"
              />
              <span className="capitalize">{option}</span>
            </label>
          ))}
        </span>
      </fieldset>

      <ul className="work-grid" data-view={view}>
        {projects.map((project, index) => (
          <li key={project.slug} className="work-item">
            <SiteCard
              project={project}
              phone={view === "phone"}
              eager={index === 0}
              sizes={
                view === "phone"
                  ? phoneSizes
                  : index === 0
                    ? "(min-width: 64rem) 820px, 92vw"
                    : "(min-width: 64rem) 620px, (min-width: 48rem) 46vw, 92vw"
              }
            />
          </li>
        ))}

        <li className="work-item work-yours">
          <div className="work-empty">
            <p className="text-chalk-deep">Now booking new projects</p>
            <p className="type-2 mt-2 text-chalk">Your business could be project {next}.</p>
            <Link href="/free-website-check/" className={buttonClass("primary", "lg", "mt-7")}>
              Get a free full website report
            </Link>
          </div>
          <span aria-hidden="true" className="work-tape ticks" />
        </li>
      </ul>
    </>
  );
}
