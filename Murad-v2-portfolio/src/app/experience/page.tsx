import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { learningJourney } from "@/data/portfolio";
import { JourneyTimeline } from "@/components/sections/journey-timeline";

export const metadata: Metadata = {
  title: "Learning Journey & Experience — Murad Bzuneh",
  description: "Full timeline of education, internships, independent builds, and certifications by Murad Bzuneh.",
};

export default function FullExperiencePage() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-5 pt-28 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12">
      <div className="mx-auto max-w-6xl pb-20">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
        >
          <ArrowLeft size={17} weight="bold" /> Back to home
        </Link>

        <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Complete timeline
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">
          Experience &amp; learning journey
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Every stage of my engineering progression — from university studies and the CodeAlpha internship to independent builds and Azure AI specialisation.
        </p>

        <JourneyTimeline entries={learningJourney} />
      </div>
    </main>
  );
}
