import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  SiCplusplus,
  SiCss3,
  SiDjango,
  SiDocker,
  SiDrizzle,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHeroku,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPhp,
  SiPnpm,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRailway,
  SiReact,
  SiReactquery,
  SiRender,
  SiResend,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";
import { Reveal } from "@/components/providers/reveal";

type SkillItem = {
  name: string;
  Icon: IconType;
  colorClass: string;
};

const skillGroups: { category: string; items: SkillItem[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "React", Icon: SiReact, colorClass: "text-[#0891B2] dark:text-[#61DAFB]" },
      { name: "Next.js", Icon: SiNextdotjs, colorClass: "text-slate-900 dark:text-white" },
      { name: "TypeScript", Icon: SiTypescript, colorClass: "text-[#3178C6]" },
      { name: "JavaScript", Icon: SiJavascript, colorClass: "text-[#CA8A04] dark:text-[#F7DF1E]" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, colorClass: "text-[#06B6D4]" },
      { name: "shadcn/ui", Icon: SiShadcnui, colorClass: "text-slate-900 dark:text-white" },
      { name: "TanStack Query", Icon: SiReactquery, colorClass: "text-[#FF4154]" },
      { name: "HTML5", Icon: SiHtml5, colorClass: "text-[#E34F26]" },
      { name: "CSS3", Icon: SiCss3, colorClass: "text-[#1572B6]" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, colorClass: "text-[#339933] dark:text-[#5FA04E]" },
      { name: "Express", Icon: SiExpress, colorClass: "text-slate-800 dark:text-slate-100" },
      { name: "Zod", Icon: SiZod, colorClass: "text-[#3068B7] dark:text-[#60A5FA]" },
      { name: "Resend", Icon: SiResend, colorClass: "text-slate-900 dark:text-white" },
      { name: "Python", Icon: SiPython, colorClass: "text-[#3776AB] dark:text-[#4B8BBE]" },
      { name: "Django", Icon: SiDjango, colorClass: "text-[#092E20] dark:text-[#44B78B]" },
      { name: "PHP", Icon: SiPhp, colorClass: "text-[#777BB4] dark:text-[#8892BF]" },
      { name: "Firebase", Icon: SiFirebase, colorClass: "text-[#F59E0B] dark:text-[#FFCA28]" },
    ],
  },
  {
    category: "Databases & ORMs",
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, colorClass: "text-[#336791] dark:text-[#60A5FA]" },
      { name: "Prisma", Icon: SiPrisma, colorClass: "text-[#0D9488] dark:text-[#2DD4BF]" },
      { name: "Drizzle ORM", Icon: SiDrizzle, colorClass: "text-[#65A30D] dark:text-[#A3E635]" },
      { name: "MongoDB", Icon: SiMongodb, colorClass: "text-[#47A248]" },
      { name: "MySQL", Icon: SiMysql, colorClass: "text-[#00758F] dark:text-[#38BDF8]" },
      { name: "Supabase", Icon: SiSupabase, colorClass: "text-[#10B981] dark:text-[#3ECF8E]" },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "React Native", Icon: SiReact, colorClass: "text-[#0891B2] dark:text-[#61DAFB]" },
      { name: "Expo", Icon: SiExpo, colorClass: "text-slate-900 dark:text-white" },
      { name: "Flutter", Icon: SiFlutter, colorClass: "text-[#02569B] dark:text-[#38BDF8]" },
    ],
  },
  {
    category: "DevOps & Cloud",
    items: [
      { name: "Docker", Icon: SiDocker, colorClass: "text-[#2496ED]" },
      { name: "Vercel", Icon: SiVercel, colorClass: "text-slate-900 dark:text-white" },
      { name: "Netlify", Icon: SiNetlify, colorClass: "text-[#00AD9F] dark:text-[#00C7B7]" },
      { name: "Render", Icon: SiRender, colorClass: "text-[#059669] dark:text-[#46E3B7]" },
      { name: "Railway", Icon: SiRailway, colorClass: "text-slate-900 dark:text-white" },
      { name: "Heroku", Icon: SiHeroku, colorClass: "text-[#6762A6] dark:text-[#A78BFA]" },
    ],
  },
  {
    category: "Tools & Core",
    items: [
      { name: "Git", Icon: SiGit, colorClass: "text-[#F05032]" },
      { name: "GitHub", Icon: SiGithub, colorClass: "text-slate-900 dark:text-white" },
      { name: "Vite", Icon: SiVite, colorClass: "text-[#646CFF] dark:text-[#8B5CF6]" },
      { name: "npm", Icon: SiNpm, colorClass: "text-[#CB3837]" },
      { name: "pnpm", Icon: SiPnpm, colorClass: "text-[#F69220]" },
      { name: "Java", Icon: FaJava, colorClass: "text-[#EA580C] dark:text-[#FB923C]" },
      { name: "C++", Icon: SiCplusplus, colorClass: "text-[#00599C] dark:text-[#60A5FA]" },
    ],
  },
];

export function Skills() {
  return (
    <div className="mt-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
        Technical toolkit
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.category} delay={index * 60} className="h-full">
            <div className="h-full rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map(({ name, Icon, colorClass }) => (
                  <span
                    key={name}
                    title={name}
                    aria-label={name}
                    className={`inline-flex size-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/50 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-amber-400/50 ${colorClass}`}
                  >
                    <Icon size={20} />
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
