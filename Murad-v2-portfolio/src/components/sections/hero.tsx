"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, DownloadSimple } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GitHubContributions } from "@/components/sections/github-contributions";

const HeroThreeScene = dynamic(
  () => import("@/components/sections/hero-three-scene").then((mod) => mod.HeroThreeScene),
  { ssr: false }
);

export function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [reducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [introDone, setIntroDone] = useState(reducedMotion);
  const [showThree, setShowThree] = useState(!reducedMotion);

  const handleThreeComplete = useCallback(() => {
    setIntroDone(true);
    window.setTimeout(() => setShowThree(false), 850);
  }, []);

  useEffect(() => {
    if (!introDone || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      if (contentRef.current) {
        tl.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
      if (cardRef.current) {
        tl.fromTo(
          cardRef.current,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.45"
        );
      }
    });

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <section
      id="home"
      className="relative z-10 grid min-h-[calc(100svh-4rem)] scroll-mt-16 items-center gap-10 py-20 lg:grid-cols-[.92fr_1.08fr] lg:gap-12 lg:py-20"
    >
      {showThree && <HeroThreeScene onComplete={handleThreeComplete} />}

      <div
        ref={contentRef}
        className={`relative z-10 ${introDone ? "" : "pointer-events-none [&>*]:opacity-0"}`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Available for full-stack &amp; freelance roles
        </div>

        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.05em] text-slate-950 sm:text-6xl xl:text-7xl dark:text-white">
          Full-stack products built for{" "}
          <span className="text-amber-600 dark:text-amber-400">speed, clarity</span>, and scale.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 dark:text-slate-300">
          I&apos;m <strong className="font-semibold text-slate-950 dark:text-white">Murad Bzuneh</strong> — a
          Software Engineering student &amp; full-stack developer shipping production web apps with React,
          Next.js, TypeScript, Node.js, and PostgreSQL.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
          >
            Start a conversation <ArrowUpRight size={16} weight="bold" />
          </Link>
          <a
            href="/Murad_Bzuneh_Fullstack-Developer_CV.pdf"
            download="Murad_Bzuneh_Fullstack-Developer_CV.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:text-amber-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-amber-400 dark:hover:text-amber-300"
          >
            Download CV <DownloadSimple size={16} weight="bold" />
          </a>
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:text-amber-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-amber-400 dark:hover:text-amber-300"
          >
            Explore projects <ArrowDown size={16} weight="bold" />
          </a>
        </div>
      </div>

      <div
        ref={cardRef}
        className={`relative z-10 w-full min-w-0 ${introDone ? "" : "opacity-0"}`}
      >
        <GitHubContributions />
      </div>
    </section>
  );
}
