import Image from "next/image";
import Link from "next/link";
import { ArrowSquareOut, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/portfolio";
import { Reveal } from "@/components/providers/reveal";
import { TechIcons } from "@/components/projects/tech-icons";

const accentBorderClass: Record<Project["accent"], string> = {
  cyan: "hover:border-cyan-500/60 dark:hover:border-cyan-400/50",
  amber: "hover:border-amber-500/60 dark:hover:border-amber-400/50",
  rose: "hover:border-rose-500/60 dark:hover:border-rose-400/50",
  teal: "hover:border-teal-500/60 dark:hover:border-teal-400/50",
};

const accentLinkClass: Record<Project["accent"], string> = {
  cyan: "group-hover:text-cyan-700 dark:group-hover:text-cyan-300",
  amber: "group-hover:text-amber-700 dark:group-hover:text-amber-300",
  rose: "group-hover:text-rose-700 dark:group-hover:text-rose-300",
  teal: "group-hover:text-teal-700 dark:group-hover:text-teal-300",
};

type ProjectCardProps = {
  project: Project;
  index: number;
  layout?: "grid" | "horizontal";
};

export function ProjectCard({ project, index, layout = "grid" }: ProjectCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");
  const isHorizontal = layout === "horizontal";

  return (
    <Reveal delay={index * 70} className="h-full">
      <article
        className={`group flex h-full overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.03] ${accentBorderClass[project.accent]} ${
          isHorizontal ? "flex-col md:flex-row" : "flex-col"
        }`}
      >
        <Link
          href={`/projects/${project.slug}`}
          className={`relative block shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-900 ${
            isHorizontal
              ? "h-44 w-full md:h-auto md:w-72 lg:w-80"
              : "h-40 w-full sm:h-44"
          }`}
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes={
              isHorizontal
                ? "(max-width: 768px) 100vw, 320px"
                : "(max-width: 1024px) 100vw, 50vw"
            }
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold tracking-wider text-slate-400 dark:text-slate-500">
                  {numberLabel}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
                  {project.status}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  title="Source code"
                  className="rounded-lg p-1 transition-colors hover:text-slate-950 dark:hover:text-white"
                >
                  <GithubLogo size={17} weight="bold" />
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live demo`}
                    title="Live demo"
                    className="rounded-lg p-1 transition-colors hover:text-slate-950 dark:hover:text-white"
                  >
                    <ArrowSquareOut size={17} weight="bold" />
                  </a>
                )}
              </div>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
              {project.category}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <TechIcons tech={project.tech} />

            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 transition-colors dark:text-white ${accentLinkClass[project.accent]}`}
            >
              View case study <ArrowUpRight size={15} weight="bold" />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
