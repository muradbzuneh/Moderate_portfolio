import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SocialLinks } from "@/components/layout/social-links";

export function ProfilePanel() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[22rem] overflow-y-auto border-r border-slate-200 bg-[#f6f7f9] px-7 py-8 dark:border-white/10 dark:bg-[#090b10] lg:flex lg:flex-col lg:justify-between lg:gap-6">
      <a href="/#home" className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
        Murad<span className="text-amber-600 dark:text-amber-500">.</span>
      </a>

      <div className="my-auto py-2">
        <div className="relative mb-5 aspect-square max-h-[15.5rem] w-full overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-slate-200 dark:border-white/10 dark:bg-slate-800">
          <Image src="/hero-avatar.jpg" alt="Murad Bzuneh" fill priority sizes="296px" className="object-cover" />
        </div>
        <p className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Murad Bzuneh</p>
        <p className="mt-1 text-sm font-semibold text-amber-800 dark:text-amber-300">
          Junior Full-Stack Developer
        </p>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Software Engineering student building full-stack web applications with React, Next.js, TypeScript, and PostgreSQL.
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
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Kombolcha, Ethiopia (UTC+3) · Remote-ready
      </p>
    </aside>
  );
}
