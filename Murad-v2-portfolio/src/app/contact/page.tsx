import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SocialLinks } from "@/components/layout/social-links";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact — Murad Bzuneh",
  description: "Start a conversation with Murad Bzuneh for full-stack web and mobile engineering projects.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-5 pt-28 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12">
      <div className="mx-auto max-w-4xl pb-20">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
        >
          <ArrowLeft size={17} weight="bold" /> Back to home
        </Link>

        <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Start a conversation
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">
          Let&apos;s build something together.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
          Have a project in mind, a role to discuss, or a problem to untangle? Send a message below or connect directly on Upwork, WhatsApp, or Telegram.
        </p>

        <div className="mt-10">
          <ContactForm
            serviceId={process.env.VITE_EMAILJS_SERVICE_ID ?? ""}
            templateId={process.env.VITE_EMAILJS_TEMPLATE_ID ?? ""}
            publicKey={process.env.VITE_EMAILJS_PUBLIC_KEY ?? ""}
          />
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-white/[0.03]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Direct channels
            </p>
            <a
              href="mailto:muradbzuneh@gmail.com"
              className="mt-1 inline-block font-display text-lg font-bold text-slate-950 underline decoration-amber-500 decoration-2 underline-offset-4 dark:text-white"
            >
              muradbzuneh@gmail.com
            </a>
          </div>
          <SocialLinks size={18} buttonSize="size-10" />
        </div>
      </div>
    </main>
  );
}
