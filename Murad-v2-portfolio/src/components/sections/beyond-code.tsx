import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";

export function BeyondCode() {
  return <section id="beyond-code" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10"><SectionHeading eyebrow="05 / Beyond code" title="Good engineering is an act of translation." /><Reveal delay={80}><div className="mt-10 grid gap-8 rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12 lg:grid-cols-[1fr_.8fr]"><p className="font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">Turning an unclear need into a product someone can actually use is the part of the work I care about most.</p><div className="space-y-6 text-sm leading-7 text-slate-300"><p>I enjoy the intersection of technical systems and the people they serve: the decisions that make an experience calm, dependable, and understandable.</p><p>That perspective informs how I approach architecture, interface design, and collaboration—by keeping the work grounded in the real problem.</p></div></div></Reveal></section>;
}
