import type { JourneyEntry } from "@/data/portfolio";
import { Reveal } from "@/components/providers/reveal";

export function JourneyTimeline({ entries }: { entries: JourneyEntry[] }) {
  return (
    <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200 dark:divide-white/10 dark:border-white/10">
      {entries.map((entry, index) => (
        <Reveal key={entry.title} delay={index * 70}>
          <article
            className="group grid gap-5 py-7 sm:grid-cols-[12.5rem_1fr] sm:items-start"
          >
          {/* Vertical From (top) -> To (bottom) column with big animated dot on tip */}
          <div className="flex items-start gap-3.5">
            <div className="flex flex-col items-center pt-1">
              {/* Top node (From / Start year) */}
              <span className="size-2 rounded-full border border-slate-400 bg-white dark:border-slate-500 dark:bg-[#090b10]" />

              {/* Vertical connector line */}
              <span
                aria-hidden="true"
                className={`my-1 w-0.5 rounded-full ${
                  entry.active
                    ? "journey-vertical-active h-9 bg-gradient-to-b from-amber-500/25 via-amber-500/75 to-amber-400"
                    : "h-8 bg-slate-200 dark:bg-white/15"
                }`}
              />

              {/* Bottom tip node (Big dot with motion when active/Present) */}
              <span className="relative flex size-3.5 items-center justify-center">
                {entry.active && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex rounded-full ${
                    entry.active
                      ? "size-3.5 bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.85)]"
                      : "size-2.5 bg-slate-400 dark:bg-slate-500"
                  }`}
                />
              </span>
            </div>

            <div className="flex flex-col items-start">
              <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                {entry.from}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                {entry.kind}
              </span>
              <span
                className={`mt-3 font-mono text-xs font-bold ${
                  entry.active
                    ? "text-amber-600 dark:text-amber-300"
                    : "text-slate-700 dark:text-slate-300"
                }`}
              >
                {entry.to}
              </span>
            </div>
          </div>

          {/* Main content */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                {entry.title}
              </h3>
              {entry.badge && (
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  {entry.badge}
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
              {entry.organisation}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              {entry.description}
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-500">
              {entry.tags.join(" · ")}
            </p>
          </div>
        </article>
        </Reveal>
      ))}
    </div>
  );
}
