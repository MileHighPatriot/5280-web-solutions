import Link from "next/link";
import type { CSSProperties } from "react";
import { buttonClass } from "@/components/ui/Button";
import RoomStage from "@/components/work/RoomStage";
import Showcase from "@/components/work/Showcase";
import { kindOf, type Project } from "@/data/projects";
import { curly } from "@/lib/text";

/**
 * The top of a project's page: a dark room lit in the site's own color. Its home page rolls down the
 * wall and out across the floor, and is pulled up past you as you scroll (lib/rollout). Without 3D,
 * the two windows of Showcase do that job. Styles: app/styles/room.css.
 */
export default function Room({ project }: { project: Project }) {
  const { room, images } = project;
  return (
    <div className="room night under-bar" style={{ "--room": room } as CSSProperties} suppressHydrationWarning>
      <RoomStage
        label={`${curly(project.name)}: the whole home page on a computer and on a phone`}
        room={room}
        computer={{ src: images.fullDesktop, width: 960, height: images.long.desktop }}
        phone={{ src: images.fullMobile, width: 440, height: images.long.mobile }}
      />
      <header className="room-first">
        <div className="room-words">
          <h1 className="type-hero">{curly(project.name)}</h1>
          <p className="type-lede mt-6">{curly(project.summary)}</p>
          <p className="mt-4">
            {kindOf(project)}. {project.industry}, {project.location}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            {project.archived ? (
              <p className="font-semibold">Retired concept. The live demo is no longer online.</p>
            ) : (
              <a href={project.url} target="_blank" rel="noopener" className={buttonClass("primary")}>
                Visit the live site
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <Link href="/work/" className="link font-semibold">
              All work
            </Link>
          </div>
        </div>
      </header>
      <Showcase project={project} />
      <noscript>
        <style>{".room .room-first{min-height:0}"}</style>
      </noscript>
    </div>
  );
}
