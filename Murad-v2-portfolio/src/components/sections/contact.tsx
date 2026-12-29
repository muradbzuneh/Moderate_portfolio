import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading
        eyebrow="06 / Contact"
        title="Open to junior full-stack roles, internships, and freelance builds."
        copy="Based in Kombolcha, Ethiopia (UTC+3) · Remote-friendly · Usually replies within 24 hours."
      />
      <Reveal delay={80}>
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-7 sm:p-10 lg:flex-row lg:items-center dark:border-white/10 dark:bg-white/[0.03]">
          <div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Direct email
            </p>
            <a
              href="mailto:muradbzuneh@gmail.com"
              className="mt-1.5 inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 dark:text-white sm:text-3xl"
            >
              muradbzuneh@gmail.com <ArrowUpRight size={22} weight="bold" />
            </a>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
          >
            Send a message <ArrowUpRight size={16} weight="bold" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
