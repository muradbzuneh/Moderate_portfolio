import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Skills } from "@/components/sections/skills";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading eyebrow="01 / About" title="A product-minded approach to full-stack engineering." copy="I focus on responsive, maintainable, and scalable applications—matching considered interfaces with secure services, authentication, REST APIs, and practical data models." />
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <Reveal delay={0}><article className="surface-card h-full"><p className="surface-number">01</p><h3>Interface clarity</h3><p>Responsive experiences designed to be intuitive for the people using them.</p></article></Reveal>
        <Reveal delay={80}><article className="surface-card h-full"><p className="surface-number">02</p><h3>Structured systems</h3><p>TypeScript, APIs, relational and NoSQL data, and repeatable development workflows.</p></article></Reveal>
        <Reveal delay={160}><article className="surface-card h-full"><p className="surface-number">03</p><h3>Reliable delivery</h3><p>Well-structured software that aims to solve real problems and create measurable value.</p></article></Reveal>
      </div>
      <Skills />
    </section>
  );
}
