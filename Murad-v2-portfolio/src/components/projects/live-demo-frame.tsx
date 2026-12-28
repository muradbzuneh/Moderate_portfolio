"use client";

import Image from "next/image";
import { ArrowUpRight, Desktop, DeviceMobile, Globe, Image as ImageIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

type LiveDemoFrameProps = {
  title: string;
  image: string;
  gallery?: string[];
  live?: string;
};

export function LiveDemoFrame({ title, image, gallery, live }: LiveDemoFrameProps) {
  const images = gallery && gallery.length > 0 ? gallery.slice(0, 3) : [image];
  const [view, setView] = useState<"live" | "image">(live ? "live" : "image");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (view !== "image" || images.length <= 1 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % images.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [view, images.length, paused]);

  return (
    <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm sm:mt-12 sm:rounded-[2rem] dark:border-white/10 dark:bg-[#0d121b]">
      {/* Browser chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 bg-slate-50/90 px-4 py-3 sm:px-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 hidden font-mono text-xs text-slate-500 sm:inline dark:text-slate-400">
            {view === "live" && live ? live.replace(/^https?:\/\//, "") : `${title} · gallery`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {view === "live" && live && (
            <div className="hidden items-center rounded-full border border-slate-200 bg-white p-0.5 text-xs font-semibold md:inline-flex dark:border-white/10 dark:bg-[#090b10]">
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                aria-label="Desktop viewport"
                title="Desktop viewport"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                  device === "desktop"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Desktop size={13} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                aria-label="Mobile viewport"
                title="Mobile viewport"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                  device === "mobile"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <DeviceMobile size={13} weight="bold" />
              </button>
            </div>
          )}

          {live && (
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-0.5 text-xs font-semibold dark:border-white/10 dark:bg-[#090b10]">
              <button
                type="button"
                onClick={() => setView("live")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition-colors ${
                  view === "live"
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Globe size={13} weight="bold" /> Live
              </button>
              <button
                type="button"
                onClick={() => setView("image")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition-colors ${
                  view === "image"
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <ImageIcon size={13} weight="bold" /> Preview
              </button>
            </div>
          )}

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-500 hover:text-amber-700 dark:border-white/10 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-300"
            >
              Open <ArrowUpRight size={13} weight="bold" />
            </a>
          )}
        </div>
      </div>

      {/* Responsive Viewport */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative flex w-full justify-center bg-slate-100 dark:bg-slate-900"
      >
        {view === "live" && live ? (
          <div
            className={`relative transition-all duration-300 ${
              device === "mobile"
                ? "my-4 h-[34rem] w-full max-w-[390px] overflow-hidden rounded-2xl border border-slate-300 shadow-lg dark:border-white/15"
                : "h-[24rem] w-full sm:h-[28rem] md:aspect-[16/9] md:h-auto"
            }`}
          >
            <iframe
              src={live}
              title={`${title} live demo`}
              loading="lazy"
              className="h-full w-full border-0 bg-white"
            />
          </div>
        ) : (
          <div className="relative h-[16rem] w-full overflow-hidden sm:h-[24rem] md:aspect-[16/9] md:h-auto">
            {images.map((src, idx) => (
              <div
                key={src}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === activeSlide ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <Image
                  src={src}
                  alt={`${title} preview ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 1000px"
                  className="object-cover"
                />
              </div>
            ))}

            {images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/70 px-3 py-1.5 backdrop-blur">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show preview image ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeSlide ? "w-5 bg-amber-400" : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
