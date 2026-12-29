import type { IconType } from "react-icons";
import { Cloud } from "@phosphor-icons/react/dist/ssr";
import {
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiTailwindcss,
  SiTrpc,
  SiTypescript,
} from "react-icons/si";
import { Reveal } from "@/components/providers/reveal";

type SkillItem = {
  name: string;
  Icon: IconType | typeof Cloud;
  colorClass: string;
};

const skillGroups: { category: string; items: SkillItem[] }[] = [
  {
    category: "Core (Daily)",
    items: [
      { name: "React", Icon: SiReact, colorClass: "text-[#0891B2] dark:text-[#61DAFB]" },
      { name: "Next.js", Icon: SiNextdotjs, colorClass: "text-slate-900 dark:text-white" },
      { name: "TypeScript", Icon: SiTypescript, colorClass: "text-[#3178C6]" },
      { name: "Node.js", Icon: SiNodedotjs, colorClass: "text-[#339933] dark:text-[#5FA04E]" },
      { name: "Express", Icon: SiExpress, colorClass: "text-slate-800 dark:text-slate-100" },
      { name: "PostgreSQL", Icon: SiPostgresql, colorClass: "text-[#336791] dark:text-[#60A5FA]" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, colorClass: "text-[#06B6D4]" },
    ],
  },
  {
    category: "Working Knowledge",
    items: [
      { name: "Prisma", Icon: SiPrisma, colorClass: "text-[#0D9488] dark:text-[#2DD4BF]" },
      { name: "Drizzle ORM", Icon: SiDrizzle, colorClass: "text-[#65A30D] dark:text-[#A3E635]" },
      { name: "tRPC", Icon: SiTrpc, colorClass: "text-[#0284C7] dark:text-[#38BDF8]" },
      { name: "TanStack Query", Icon: SiReactquery, colorClass: "text-[#FF4154]" },
      { name: "Docker", Icon: SiDocker, colorClass: "text-[#2496ED]" },
    ],
  },
  {
    category: "Mobile & Exploring",
    items: [
      { name: "React Native", Icon: SiReact, colorClass: "text-[#0891B2] dark:text-[#61DAFB]" },
      { name: "Azure AI (AI-200)", Icon: Cloud, colorClass: "text-[#0078D4] dark:text-[#38BDF8]" },
    ],
  },
];

export function Skills() {
  return (
    <div className="mt-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
        Technical toolkit
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.category} delay={index * 60} className="h-full">
            <div className="h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map(({ name, Icon, colorClass }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-amber-500/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-amber-400/50"
                  >
                    <Icon size={15} className={colorClass} aria-hidden="true" />
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
