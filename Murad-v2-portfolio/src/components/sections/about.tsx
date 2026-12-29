import { Reveal } from "@/components/providers/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Skills } from "@/components/sections/skills";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-slate-200 py-24 dark:border-white/10">
      <SectionHeading
        eyebrow="01 / About"
        title="How I build full-stack web applications."
        copy="I focus on clear user interfaces backed by type-safe TypeScript APIs, relational PostgreSQL schemas, and straightforward deployment workflows."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <Reveal delay={0}>
          <article className="surface-card h-full">
            <p className="surface-number">01</p>
            <h3>Frontend &amp; UX</h3>
            <p>Responsive React and Next.js interfaces with bilingual RTL/LTR support and accessible layouts.</p>
          </article>
        </Reveal>
        <Reveal delay={80}>
          <article className="surface-card h-full">
            <p className="surface-number">02</p>
            <h3>APIs &amp; Data</h3>
            <p>Express, tRPC, Prisma, and Drizzle ORM backed by PostgreSQL, validation, and session auth.</p>
          </article>
        </Reveal>
        <Reveal delay={160}>
          <article className="surface-card h-full">
            <p className="surface-number">03</p>
            <h3>End-to-End Delivery</h3>
            <p>From requirements and schema design to live deployment and source code on GitHub.</p>
          </article>
        </Reveal>
      </div>
      <Skills />
    </section>
  );
}
