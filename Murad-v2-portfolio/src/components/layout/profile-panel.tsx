import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, DownloadSimple } from "@phosphor-icons/react/dist/ssr";
import { SocialLinks } from "@/components/layout/social-links";

export function ProfilePanel() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[22rem] overflow-y-auto border-r border-slate-200 bg-[#f6f7f9] px-7 py-8 dark:border-white/10 dark:bg-[#090b10] lg:flex lg:flex-col lg:justify-between lg:gap-6">
      <a href="/#home" className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
        Murad<span className="text-amber-500">.</span>
      </a>

      <div className="my-auto py-2">
        <div className="relative mb-5 aspect-square max-h-[15.5rem] w-full overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-slate-200 dark:border-white/10 dark:bg-slate-800">
          <Image src="/hero.png" alt="Murad Bzuneh" fill priority sizes="296px" className="object-cover" />
        </div>
        <p className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Murad Bzuneh</p>
        <p className="mt-1 text-sm font-medium text-amber-700 dark:text-amber-300">Full-stack engineer</p>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Building thoughtful web and mobile products with strong systems behind them.
        </p>

        <div className="mt-5">
          <SocialLinks size={17} buttonSize="size-10" />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 dark:text-white"
          >
            Let&apos;s work together <ArrowUpRight size={16} weight="bold" />
          </Link>
          <a
            href="/Murad_Bzuneh_Fullstack-Developer_CV.pdf"
            download="Murad_Bzuneh_Fullstack-Developer_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-500 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-300"
          >
            <DownloadSimple size={14} weight="bold" /> CV
          </a>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-500">
        Based on clear thinking, useful software, and careful craft.
      </p>
    </aside>
  );
}
