import { Reveal } from "@/components/providers/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
};

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-4xl dark:text-white">{title}</h2>
      {copy && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{copy}</p>}
    </Reveal>
  );
}
