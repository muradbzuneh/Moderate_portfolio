import Link from "next/link";
import { ArrowUpRight, Medal } from "@phosphor-icons/react/dist/ssr";
import { achievements } from "@/data/portfolio";
import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

export function Achievements() {
  const featured = achievements.filter((item) => item.featured);

  return (
    <section id="achievements" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading
        eyebrow="04 / Achievements & certifications"
        title="Milestones, hackathon wins, and verified engineering tracks."
        copy="Selected awards and certifications including the THRIVE Hackathon 1st place win, CodeAlpha 3-month internship, and Microsoft AI-200."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {featured.map((item, index) => (
          <Reveal key={item.id} delay={index * 70} className="h-full">
            <article
              className="group flex h-full flex-col justify-between rounded-[1.5rem] border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400/50"
            >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-amber-700 dark:text-amber-300">
                  {item.period}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  <Medal size={12} weight="bold" />
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {item.organisation}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/achievements"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 transition-colors group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300"
              >
                View certificate &amp; details <ArrowUpRight size={15} weight="bold" />
              </Link>
            </div>
          </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">
        Including all {achievements.length} awards &amp; certificates —{" "}
        <Link
          href="/achievements"
          className="inline-flex items-center gap-1 font-semibold text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 transition-colors hover:text-amber-700 dark:text-white dark:hover:text-amber-300"
        >
          see all achievements <ArrowUpRight size={15} weight="bold" />
        </Link>
      </p>
    </section>
  );
}
