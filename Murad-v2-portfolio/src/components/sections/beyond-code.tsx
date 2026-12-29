import { ArrowUpRight, FilmStrip } from "@phosphor-icons/react/dist/ssr";
import { FaLinkedin, FaTelegramPlane } from "react-icons/fa";
import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

const creativeWork = [
  {
    title: "Community & Spiritual Writing",
    platform: "Telegram Channel",
    description:
      "Curating daily reflections and Quranic reminders for a Telegram community.",
    href: "https://t.me/QuranQuotes1",
    linkLabel: "Open @QuranQuotes1",
    Icon: FaTelegramPlane,
  },
  {
    title: "Engineering & Tech Notes",
    platform: "LinkedIn",
    description:
      "Sharing full-stack development lessons and project build logs.",
    href: "https://www.linkedin.com/in/murad-bzuneh/",
    linkLabel: "View LinkedIn",
    Icon: FaLinkedin,
  },
  {
    title: "Video & Photo Editing",
    platform: "Visual Media",
    description:
      "Producing edited video reels and visual graphics to communicate ideas clearly.",
    Icon: FilmStrip,
  },
];

export function BeyondCode() {
  return (
    <section id="beyond-code" className="scroll-mt-24 border-t border-slate-200 py-20 dark:border-white/10">
      <SectionHeading
        eyebrow="05 / Beyond code"
        title="Communication and creative work outside software."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {creativeWork.map(({ title, platform, description, href, linkLabel, Icon }, index) => (
          <Reveal key={title} delay={index * 70} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-[1.5rem] border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400/50">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-amber-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-amber-300">
                    <Icon size={18} />
                  </span>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                    {platform}
                  </p>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>

              {href && linkLabel && (
                <div className="mt-5">
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 transition-colors group-hover:text-amber-800 dark:text-white dark:group-hover:text-amber-300"
                  >
                    {linkLabel} <ArrowUpRight size={15} weight="bold" />
                  </a>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
