import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Moved, { movedMeta } from "@/components/Moved";
import Sides from "@/components/stage/Sides";
import { buttonClass } from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import Room from "@/components/work/Room";
import { listedProjects, projects, retiredProjects } from "@/data/projects";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...projects.map((project) => project.slug), ...retiredProjects].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return movedMeta("/work/");
  const meta = pageMeta({
    title: project.client ? project.name : `${project.name} (Concept Project)`,
    description: project.metaDescription ?? project.summary,
    path: `/work/${project.slug}/`,
  });
  // Retired concepts stay reachable for old links but drop out of search results.
  return project.archived ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <Moved to="/work/" label="Go to the Work page" />;
  // "Next project" cycles through the listed projects; archived pages point to the first one.
  const listed = listedProjects.findIndex((item) => item.slug === slug);
  const next = listedProjects[(listed + 1) % listedProjects.length];

  return (
    <article>
      <Room project={project} />

      <div className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div>
          <section aria-labelledby="goal">
            <h2 id="goal" className="type-2">
              The goal
            </h2>
            <p className="type-lede mt-6 max-w-[58ch]">{curly(project.goal)}</p>
          </section>
          <section aria-labelledby="decisions" className="mt-16">
            <h2 id="decisions" className="type-2">
              Design decisions
            </h2>
            <dl className="mt-8">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="grid gap-x-10 gap-y-2 border-t border-rule py-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
                >
                  <dt className="type-4">{curly(decision.title)}</dt>
                  <dd className="type-body">{curly(decision.body)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="slab self-start p-6 sm:p-9 lg:sticky lg:top-[calc(var(--header)+2rem)]">
          <h2 className="type-3">What&rsquo;s built in</h2>
          <ul className="type-body mt-5 grid gap-3">
            {project.features.map((feature) => (
              <CheckItem key={feature}>{curly(feature)}</CheckItem>
            ))}
          </ul>
          {project.client ? null : (
            <p className="mt-6 border-t border-rule pt-5 text-quiet">
              A concept project: a fictional business designed as a portfolio piece. Names, people, reviews, and contact
              details on the site are illustrative.
            </p>
          )}
        </aside>
      </div>

      {next && next !== project ? (
        <nav aria-label="Next project" className="next-room night" style={{ "--room": next.room } as CSSProperties}>
          <div className="wrap section grid items-center gap-x-[clamp(1.75rem,5vw,5.5rem)] gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            <div>
              <p className="type-lede">Next project</p>
              <p className="type-1 mt-2">
                <Link href={`/work/${next.slug}/`} className="underline-offset-8 hover:underline hover:decoration-4">
                  {curly(next.name)}
                </Link>
              </p>
              <Link href="/free-website-check/" className={buttonClass("outline", "lg", "mt-8")}>
                Start your project
              </Link>
            </div>
            <Link href={`/work/${next.slug}/`} tabIndex={-1} aria-hidden="true" className="next-shot">
              <span className="next-slab solid">
                <Sides />
                <Image
                  src={next.images.desktop}
                  alt=""
                  width={1280}
                  height={800}
                  sizes="(min-width: 64rem) 700px, 92vw"
                />
              </span>
            </Link>
          </div>
        </nav>
      ) : null}
    </article>
  );
}
