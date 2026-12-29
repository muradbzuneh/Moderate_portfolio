import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { allProjects, featuredProjects } from "@/data/portfolio";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/sections/section-heading";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading
        eyebrow="03 / Selected work"
        title="Three products, three different systems to think through."
        copy="Selected builds across client delivery, fintech prototyping, and e-commerce — each with architecture notes, source code, and a live deployment."
      />
      <div className="mt-12 grid gap-5">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} layout="horizontal" />
        ))}
      </div>
      <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">
        Including all {allProjects.length} builds —{" "}
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 font-semibold text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 transition-colors hover:text-amber-700 dark:text-white dark:hover:text-amber-300"
        >
          open the full collection <ArrowUpRight size={15} weight="bold" />
        </Link>
      </p>
    </section>
  );
}
