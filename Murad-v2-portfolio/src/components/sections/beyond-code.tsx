import { ArrowUpRight, FilmStrip } from "@phosphor-icons/react/dist/ssr";
import { FaLinkedin, FaTelegramPlane } from "react-icons/fa";
import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

const creativeWork = [
  {
    title: "Religious & Spiritual Content",
    platform: "Telegram Channel",
    stat: "1.5K+ subscribers",
    description:
      "Creating and curating daily religious reflections and Quranic reminders for an engaged Telegram community.",
    href: "https://t.me/QuranQuotes1",
    linkLabel: "Open @QuranQuotes1",
    Icon: FaTelegramPlane,
  },
  {
    title: "Engineering & Tech Writing",
    platform: "LinkedIn",
    stat: "1.3K+ followers",
    description:
      "Sharing full-stack development lessons, project milestones, and engineering insights with a growing network.",
    href: "https://www.linkedin.com/in/murad-bzuneh/",
    linkLabel: "View LinkedIn",
    Icon: FaLinkedin,
  },
  {
    title: "Video & Photo Editing",
    platform: "Visual Media",
    stat: "Creative Craft",
    description:
      "Producing edited video reels, visual layouts, and photo graphics to communicate ideas clearly beyond code.",
    Icon: FilmStrip,
  },
];

export function BeyondCode() {
  return (
    <section id="beyond-code" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading eyebrow="05 / Beyond code" title="Good engineering is an act of translation." />
      <Reveal delay={80}>
        <div className="mt-10 grid gap-8 rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12 lg:grid-cols-[1fr_.8fr]">
          <p className="font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
            Turning an unclear need into a product someone can actually use is the part of the work I care about most.
          </p>
          <div className="space-y-6 text-sm leading-7 text-slate-300">
            <p>
              I enjoy the intersection of technical systems and the people they serve: the decisions that make an experience calm, dependable, and understandable.
            </p>
            <p>
              Outside of software, I create spiritual content, share engineering journeys on LinkedIn, and explore video and photo editing.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {creativeWork.map(({ title, platform, stat, description, href, linkLabel, Icon }, index) => (
          <Reveal key={title} delay={index * 70} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-[1.5rem] border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/60 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400/50">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-amber-300">
                    <Icon size={18} />
                  </span>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {stat}
                  </span>
                </div>

                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">
                  {platform}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>

              {href && linkLabel && (
                <div className="mt-5">
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 transition-colors group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300"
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
