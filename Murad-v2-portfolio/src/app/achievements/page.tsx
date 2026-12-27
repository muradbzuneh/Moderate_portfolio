import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Medal } from "@phosphor-icons/react/dist/ssr";
import { achievements } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Achievements & Certifications — Murad Bzuneh",
  description: "Hackathon wins, internship certificates, and engineering milestones by Murad Bzuneh.",
};

export default function AllAchievementsPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-5 pt-28 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12">
      <div className="mx-auto max-w-6xl pb-20">
        <Link
          href="/#achievements"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
        >
          <ArrowLeft size={17} weight="bold" /> Back to home
        </Link>

        <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Verified record
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">
          All achievements &amp; certifications
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Hackathon awards, full-stack internship certifications, cloud AI tracks, and consistent open-source milestones.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400/50"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-bold text-amber-300 backdrop-blur">
                  <Medal size={14} weight="bold" />
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-xs text-amber-700 dark:text-amber-300">{item.period}</p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {item.organisation}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="mt-6">
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 transition-colors hover:text-amber-700 dark:text-white dark:hover:text-amber-300"
                    >
                      {item.link.label} <ArrowUpRight size={15} weight="bold" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
