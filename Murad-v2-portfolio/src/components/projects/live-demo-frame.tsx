"use client";

import Image from "next/image";
import { ArrowUpRight, Globe, Image as ImageIcon } from "@phosphor-icons/react";
import { useState } from "react";

type LiveDemoFrameProps = {
  title: string;
  image: string;
  live?: string;
};

export function LiveDemoFrame({ title, image, live }: LiveDemoFrameProps) {
  const [view, setView] = useState<"live" | "image">(live ? "live" : "image");

  return (
    <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#0d121b]">
      {/* Browser chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-4 py-3 sm:px-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 hidden font-mono text-xs text-slate-500 sm:inline dark:text-slate-400">
            {view === "live" && live ? live.replace(/^https?:\/\//, "") : `${title} · preview`}
          </span>
        </div>

        <div className="flex items-center gap-2">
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

      {/* Viewport */}
      <div className="relative aspect-[16/9] w-full bg-slate-100 dark:bg-slate-900">
        {view === "live" && live ? (
          <iframe
            src={live}
            title={`${title} live demo`}
            loading="lazy"
            className="h-full w-full border-0 bg-white"
          />
        ) : (
          <Image
            src={image}
            alt={`${title} interface`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1000px"
            className="object-cover"
          />
        )}
      </div>
    </div>
  );
}
