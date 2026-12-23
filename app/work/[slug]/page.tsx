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

      <nav aria-label="Next project" className="bg-stone">
        <div className="wrap section grid items-center gap-x-[clamp(1.75rem,5vw,5.5rem)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <p className="type-lede text-quiet">Next project</p>
            <p className="type-1 mt-2">
              <Link href={`/work/${next.slug}/`} className="underline-offset-8 hover:underline hover:decoration-4">
                {curly(next.name)}
              </Link>
            </p>
            <Link href="/free-website-check/" className={buttonClass("ink", "lg", "mt-8")}>
              Start your project
            </Link>
          </div>
          <Link
            href={`/work/${next.slug}/`}
            tabIndex={-1}
            aria-hidden="true"
            className="lift block overflow-hidden rounded-lg shadow-[-6px_9px_0_var(--tone-edge)]"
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
