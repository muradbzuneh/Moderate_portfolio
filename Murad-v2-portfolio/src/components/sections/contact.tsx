import Link from "next/link";
import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { SocialLinks } from "@/components/layout/social-links";
import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading
        eyebrow="06 / Contact"
        title="Have a product to build or a problem to untangle?"
        copy="I'm open to full-time, freelance, and Upwork conversations."
      />
      <Reveal delay={80}>
        <div className="mt-10 flex flex-col justify-between gap-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-7 sm:p-10 lg:flex-row lg:items-end dark:border-white/10 dark:bg-white/[0.03]">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            The most direct way to reach me
          </p>
          <a
            href="mailto:muradbzuneh@gmail.com"
            className="mt-2 inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 dark:text-white sm:text-3xl"
          >
            muradbzuneh@gmail.com <ArrowUpRight size={22} weight="bold" />
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
            >
              Start a conversation <ArrowUpRight size={16} weight="bold" />
            </Link>
            <a
              href="mailto:muradbzuneh@gmail.com"
              aria-label="Send an email"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:text-amber-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-amber-400 dark:hover:text-amber-300"
            >
              <EnvelopeSimple size={17} weight="bold" /> Email directly
            </a>
          </div>
        </div>

        <SocialLinks size={18} buttonSize="size-11" />
      </div>
      </Reveal>
    </section>
  );
}
