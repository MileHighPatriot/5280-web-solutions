import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonClass } from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import PageHead from "@/components/ui/PageHead";
import Showcase from "@/components/work/Showcase";
import { kindOf, listedProjects, projects } from "@/data/projects";
import { pageMeta } from "@/lib/meta";
import { curly } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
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
  if (!project) notFound();
  // "Next project" cycles through the listed projects; archived pages point to the first one.
  const listed = listedProjects.findIndex((item) => item.slug === slug);
  const next = listedProjects[(listed + 1) % listedProjects.length];

  return (
    <article>
      <PageHead title={curly(project.name)} lede={curly(project.summary)} className="lg:pb-12">
        <p className="type-body mb-6 text-quiet">
          {kindOf(project)}. {project.industry}, {project.location}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          {project.archived ? (
            <p className="font-semibold text-black">Retired concept. The live demo is no longer online.</p>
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
      </PageHead>

      <Showcase project={project} />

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
            <dl className="mt-7 border-t-2 border-black">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="grid gap-x-8 gap-y-2 border-b border-line py-6 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]"
                >
                  <dt className="type-4">{curly(decision.title)}</dt>
                  <dd className="type-body">{curly(decision.body)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="self-start bg-primer p-6 sm:p-9 lg:sticky lg:top-[calc(var(--header)+2.5rem)]">
          <h2 className="type-3">What&rsquo;s built in</h2>
          <ul className="type-body mt-5 grid gap-3">
            {project.features.map((feature) => (
              <CheckItem key={feature}>{curly(feature)}</CheckItem>
            ))}
          </ul>
          {project.client ? null : (
            <p className="mt-6 border-t border-line pt-5">
              A concept project: a fictional business designed as a portfolio piece. Names, people, reviews, and contact
              details on the site are illustrative.
            </p>
          )}
        </aside>
      </div>

      <nav aria-label="Next project" className="on-tape bg-tape text-black">
        <div className="wrap grid items-end gap-x-16 gap-y-8 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="pb-2 lg:pb-16">
            <p className="type-lede">Next project</p>
            <p className="type-1 mt-2 text-black">
              <Link href={`/work/${next.slug}/`} className="underline-offset-8 hover:underline hover:decoration-4">
                {curly(next.name)}
              </Link>
            </p>
            <Link href="/free-website-check/" className={buttonClass("black", "lg", "mt-8")}>
              Start your project
            </Link>
          </div>
          <Link
            href={`/work/${next.slug}/`}
            tabIndex={-1}
            aria-hidden="true"
            className="block overflow-hidden rounded-t-lg"
          >
            <Image
              src={next.images.desktop}
              alt=""
              width={1280}
              height={800}
              sizes="(min-width: 64rem) 640px, 92vw"
              className="block h-auto w-full"
            />
          </Link>
        </div>
      </nav>
    </article>
  );
}
