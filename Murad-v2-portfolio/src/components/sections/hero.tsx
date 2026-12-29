"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import { GitHubContributions } from "@/components/sections/github-contributions";

const HeroThreeScene = dynamic(
  () => import("@/components/sections/hero-three-scene").then((mod) => mod.HeroThreeScene),
  { ssr: false }
);

export function Hero() {
  const [reducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [showThree, setShowThree] = useState(!reducedMotion);

  const handleThreeComplete = useCallback(() => {
    window.setTimeout(() => setShowThree(false), 850);
  }, []);

  return (
    <section
      id="home"
      className="relative z-10 grid min-h-[calc(100svh-4rem)] scroll-mt-16 items-center gap-10 py-10 sm:py-16 lg:grid-cols-[.92fr_1.08fr] lg:gap-12 lg:py-20"
    >
      {showThree && (
        <div className="pointer-events-none hidden lg:block">
          <HeroThreeScene onComplete={handleThreeComplete} />
        </div>
      )}

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to remote junior roles, internships &amp; freelance
        </div>

        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-slate-950 sm:text-5xl xl:text-6xl dark:text-white">
          Junior Full-Stack Developer building{" "}
          <span className="text-amber-700 dark:text-amber-400">reliable web products</span>.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8 dark:text-slate-300">
          I&apos;m <strong className="font-semibold text-slate-950 dark:text-white">Murad Bzuneh</strong> — a
          Software Engineering student at Wollo University (Kombolcha, Ethiopia · UTC+3) working with{" "}
          <strong className="font-semibold text-slate-950 dark:text-white">
            React, Next.js, TypeScript, Node.js, and PostgreSQL
          </strong>
          . 1st place at THRIVE Hackathon 2026 · CodeAlpha full-stack intern · six live projects with source code.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
          >
            View projects <ArrowUpRight size={16} weight="bold" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-600 hover:text-amber-800 dark:border-white/15 dark:text-slate-100 dark:hover:border-amber-400 dark:hover:text-amber-300"
          >
            Start a conversation <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </div>

      <div className="relative z-10 hidden w-full min-w-0 lg:block">
        <GitHubContributions />
      </div>
    </section>
  );
}
