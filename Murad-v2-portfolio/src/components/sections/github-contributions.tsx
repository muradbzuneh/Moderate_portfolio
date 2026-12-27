"use client";

import Image from "next/image";
import { ArrowsClockwise } from "@phosphor-icons/react";
import { useCallback, useEffect, useMemo, useState } from "react";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ContributionsResponse = {
  total?: {
    lastYear?: number;
  };
  contributions?: ContributionDay[];
};

const GITHUB_USERNAME = "muradbzuneh";
const API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

const levelClasses: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-slate-200/80 dark:bg-white/[0.06]",
  1: "bg-amber-200 dark:bg-amber-950/90",
  2: "bg-amber-400 dark:bg-amber-700",
  3: "bg-amber-500 dark:bg-amber-500",
  4: "bg-amber-600 dark:bg-amber-300",
};

const placeholderWeeks: ContributionDay[][] = Array.from({ length: 53 }, (_, weekIdx) =>
  Array.from({ length: 7 }, (_, dayIdx) => ({
    date: `placeholder-${weekIdx}-${dayIdx}`,
    count: 0,
    level: 0 as const,
  }))
);

export function GitHubContributions() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const formatDate = (dateStr: string) => {
    const parsed = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const fetchContributions = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(API_URL, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load contributions");
      const data = (await res.json()) as ContributionsResponse;
      if (!Array.isArray(data.contributions)) throw new Error("Invalid data");
      setDays(data.contributions);
      setTotal(typeof data.total?.lastYear === "number" ? data.total.lastYear : null);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContributions();
  }, [fetchContributions]);

  const weeks = useMemo(() => {
    if (days.length === 0) return placeholderWeeks;
    const grouped: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      grouped.push(days.slice(i, i + 7));
    }
    return grouped;
  }, [days]);

  return (
    <div className="relative w-full overflow-hidden rounded-[1.5rem] border border-slate-200/90 bg-white/90 p-5 shadow-sm backdrop-blur-xl sm:p-6 dark:border-white/10 dark:bg-[#0d121b]/90">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-white/15 dark:bg-slate-800">
            <Image
              src="/hero.png"
              alt="Murad Bzuneh"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-slate-950 sm:text-base dark:text-white">
              Murad Bzuneh
            </p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-amber-700 transition-colors hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300"
            >
              @{GITHUB_USERNAME}
            </a>
            <p className="mt-0.5 truncate text-xs italic text-slate-500 dark:text-slate-400">
              &ldquo;Debugging my way to better code.&rdquo;
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchContributions}
          disabled={loading}
          aria-label="Refresh GitHub contributions"
          title="Refresh GitHub contributions"
          className="grid size-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-amber-500 hover:text-amber-700 disabled:opacity-60 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-amber-400 dark:hover:text-amber-300"
        >
          <ArrowsClockwise size={16} weight="bold" className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Contribution Grid */}
      <div className="mt-5 overflow-x-auto pb-1">
        <div
          className="grid min-w-[420px] grid-flow-col gap-[3px]"
          style={{
            gridTemplateRows: "repeat(7, minmax(0, 1fr))",
            gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
          }}
          role="img"
          aria-label="GitHub contribution activity over the last year"
        >
          {weeks.map((week, weekIndex) =>
            week.map((day, dayIndex) => {
              const isPlaceholder = day.date.startsWith("placeholder");
              const label = isPlaceholder
                ? undefined
                : `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;

              return (
                <button
                  key={`${day.date}-${weekIndex}-${dayIndex}`}
                  type="button"
                  disabled={isPlaceholder}
                  title={label}
                  aria-label={label}
                  onMouseEnter={() => !isPlaceholder && setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onFocus={() => !isPlaceholder && setHoveredDay(day)}
                  onBlur={() => setHoveredDay(null)}
                  className={`block aspect-square w-full min-h-[7px] rounded-[2px] transition-all duration-150 ${
                    isPlaceholder
                      ? ""
                      : "cursor-pointer hover:z-10 hover:scale-125 hover:ring-2 hover:ring-amber-400 focus:z-10 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  } ${levelClasses[day.level]}`}
                />
              );
            })
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <p className="min-h-[1.25rem] tabular-nums">
          {hoveredDay ? (
            <span className="font-medium text-slate-900 dark:text-slate-100">
              <span className="font-mono font-bold text-amber-700 dark:text-amber-300">
                {hoveredDay.count}
              </span>{" "}
              contribution{hoveredDay.count === 1 ? "" : "s"} on{" "}
              <span className="font-medium">{formatDate(hoveredDay.date)}</span>
            </span>
          ) : error ? (
            <span>Unable to load live contributions</span>
          ) : total !== null ? (
            <>
              <span className="font-mono font-bold text-slate-950 dark:text-white">
                {total.toLocaleString()}
              </span>{" "}
              contributions · last year
            </>
          ) : (
            <span>Loading contributions…</span>
          )}
        </p>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="flex items-center gap-1">
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span key={lvl} className={`size-2.5 rounded-[2px] ${levelClasses[lvl]}`} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
