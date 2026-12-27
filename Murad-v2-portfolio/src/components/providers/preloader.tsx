"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "fading" | "done">(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "done"
      : "loading"
  );

  useEffect(() => {
    if (phase === "done") return;

    const fadeTimer = window.setTimeout(() => setPhase("fading"), 550);
    const doneTimer = window.setTimeout(() => setPhase("done"), 950);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f6f7f9] transition-opacity duration-400 dark:bg-[#090b10] ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
        Murad<span className="text-amber-500">.</span>
      </p>
      <div className="mt-4 h-0.5 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div className="preloader-bar h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300" />
      </div>
    </div>
  );
}
