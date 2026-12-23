"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { preload } from "react-dom";
import { buttonClass } from "@/components/ui/Button";
import { ComputerIcon, MobileIcon } from "@/components/ui/icons";
import SiteCard from "@/components/work/SiteCard";
import type { Project } from "@/data/projects";

type View = "desktop" | "phone";

const views = [
  { id: "desktop", label: "Desktop", Icon: ComputerIcon },
  { id: "phone", label: "Phone", Icon: MobileIcon },
] as const;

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
        <span aria-hidden="true">Show all {projects.length} on a</span>
        <span className="tabs">
          {views.map(({ id, label, Icon }) => (
            <label key={id} onPointerEnter={() => warmPhones(projects)} onFocus={() => warmPhones(projects)}>
              <input
                type="radio"
                name="work-view"
                checked={picked === id}
                onChange={() => setPicked(id)}
                className="pick-input"
              />
              <span>
                <Icon className="h-[1.375rem] w-[1.375rem]" />
                {label}
              </span>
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
                    ? "(min-width: 64rem) 900px, 92vw"
                    : "(min-width: 64rem) 620px, (min-width: 48rem) 46vw, 92vw"
              }
            />
          </li>
        ))}

        <li className="work-item work-yours">
          <div className="work-empty">
            <p className="text-quiet">Now booking new projects</p>
            <p className="type-2 mt-2 max-w-[16ch]">Your business could be project {next}.</p>
            <Link href="/free-website-check/" className={buttonClass("primary", "lg", "mt-7")}>
              Get a free full website report
            </Link>
          </div>
        </li>
      </ul>
    </>
  );
}
