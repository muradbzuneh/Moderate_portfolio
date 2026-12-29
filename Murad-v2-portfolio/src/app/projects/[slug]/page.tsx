import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { LiveDemoFrame } from "@/components/projects/live-demo-frame";
import { TechIcons } from "@/components/projects/tech-icons";
import { allProjects, getProject } from "@/data/portfolio";
import { notFound } from "next/navigation";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: `${project.title} — Murad Bzuneh`, description: project.description } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const related = allProjects.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#f6f7f9] px-5 pt-24 dark:bg-[#090b10] sm:px-8 sm:pt-28 lg:ml-[22rem] lg:px-12">
      <article className="mx-auto max-w-5xl pb-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-amber-800 dark:text-slate-300 dark:hover:text-amber-300"
        >
          <ArrowLeft size={17} weight="bold" /> All projects
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
            {project.category}
          </p>
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
            {project.status}
          </span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:mt-4 sm:text-6xl lg:text-7xl dark:text-white">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8 dark:text-slate-300">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-600 hover:text-amber-800 dark:border-white/15 dark:text-white dark:hover:border-amber-400 dark:hover:text-amber-300"
          >
            <GithubLogo size={18} weight="bold" /> Source code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
            >
              Live demo <ArrowUpRight size={16} weight="bold" />
            </a>
          )}
        </div>

        <LiveDemoFrame
          title={project.title}
          image={project.image}
          gallery={project.gallery}
          live={project.live}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
              Problem
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {project.problem}
            </p>
          </section>

          <section className="rounded-[1.5rem] border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
              My role &amp; status
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {project.role}
            </p>
          </section>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-10">
            <section>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                What it does
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-amber-500 pl-4 text-base leading-7 text-slate-600 dark:text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
                Engineering decisions
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Architecture &amp; trade-offs
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.architectureDecisions.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-slate-300 pl-4 text-base leading-7 text-slate-600 dark:border-white/20 dark:text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                Technology stack
              </p>
              <div className="mt-5">
                <TechIcons tech={project.tech} size="lg" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
                What I&apos;d improve next
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {project.nextImprovement}
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-20 border-t border-slate-200 pt-10 dark:border-white/10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
            Continue exploring
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-[1.25rem] border border-slate-200 bg-white p-5 transition-colors hover:border-amber-500 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400"
              >
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {item.status} · {item.category}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {item.title}{" "}
                  <ArrowUpRight
                    className="inline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    size={17}
                    weight="bold"
                  />
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
