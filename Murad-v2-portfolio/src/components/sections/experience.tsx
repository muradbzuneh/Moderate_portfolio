import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { learningJourney } from "@/data/portfolio";
import { JourneyTimeline } from "@/components/sections/journey-timeline";
import { SectionHeading } from "@/components/sections/section-heading";

export function Experience() {
  const mainEntries = learningJourney.filter((entry) => entry.featured).slice(0, 3);

  return (
    <section id="experience" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading
        eyebrow="02 / Experience & learning journey"
        title="From foundational engineering to shipping production systems."
        copy="A live progression of full-stack internship work, independent product builds, and active cloud AI specialisation."
      />

      <JourneyTimeline entries={mainEntries} />

      <p className="mt-8 text-sm text-slate-600 dark:text-slate-400">
        Including all {learningJourney.length} milestones —{" "}
        <Link
          href="/experience"
          className="inline-flex items-center gap-1 font-semibold text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 transition-colors hover:text-amber-700 dark:text-white dark:hover:text-amber-300"
        >
          view full learning journey <ArrowUpRight size={15} weight="bold" />
        </Link>
      </p>
    </section>
  );
}
