"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (done || !containerRef.current || !logoRef.current || !barRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: "power2.inOut", transformOrigin: "left center" },
          "-=0.15"
        )
        .to(containerRef.current, {
          opacity: 0,
          duration: 0.35,
          ease: "power2.inOut",
        });
    }, containerRef);

    return () => ctx.revert();
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f6f7f9] dark:bg-[#090b10]"
    >
      <p ref={logoRef} className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
        Murad<span className="text-amber-500">.</span>
      </p>
      <div className="mt-4 h-0.5 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div ref={barRef} className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-amber-500 to-amber-300" />
      </div>
    </div>
  );
}
