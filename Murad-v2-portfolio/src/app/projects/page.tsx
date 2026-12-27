import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { allProjects } from "@/data/portfolio";
import { ProjectCard } from "@/components/projects/project-card";

export const metadata: Metadata = {
  title: "All Projects — Murad Bzuneh",
  description: "Complete collection of web and mobile engineering projects by Murad Bzuneh.",
};

export default function AllProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-5 pt-28 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12">
      <div className="mx-auto max-w-6xl pb-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
        >
          <ArrowLeft size={17} weight="bold" /> Back to home
        </Link>

        <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Full collection
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">
          All projects
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Every featured and additional build across fintech, e-commerce, social, healthcare, services, and campus platforms.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {allProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
