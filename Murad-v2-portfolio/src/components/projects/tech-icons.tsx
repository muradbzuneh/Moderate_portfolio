import type { IconType } from "react-icons";
import {
  SiCloudinary,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiResend,
  SiShadcnui,
  SiTailwindcss,
  SiTrpc,
  SiTypescript,
  SiZod,
} from "react-icons/si";
import { Code, Database, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

const iconMap: Record<string, { Icon: IconType; colorClass: string }> = {
  React: { Icon: SiReact, colorClass: "hover:text-sky-500 dark:hover:text-sky-400" },
  TypeScript: { Icon: SiTypescript, colorClass: "hover:text-blue-600 dark:hover:text-blue-400" },
  "Node.js": { Icon: SiNodedotjs, colorClass: "hover:text-green-600 dark:hover:text-green-400" },
  NodeJS: { Icon: SiNodedotjs, colorClass: "hover:text-green-600 dark:hover:text-green-400" },
  Express: { Icon: SiExpress, colorClass: "hover:text-slate-950 dark:hover:text-white" },
  "Tailwind CSS": { Icon: SiTailwindcss, colorClass: "hover:text-cyan-500 dark:hover:text-cyan-400" },
  PostgreSQL: { Icon: SiPostgresql, colorClass: "hover:text-sky-700 dark:hover:text-sky-400" },
  "TanStack Query": { Icon: SiReactquery, colorClass: "hover:text-rose-500 dark:hover:text-rose-400" },
  TanStack: { Icon: SiReactquery, colorClass: "hover:text-rose-500 dark:hover:text-rose-400" },
  Docker: { Icon: SiDocker, colorClass: "hover:text-blue-500 dark:hover:text-blue-400" },
  "Next.js": { Icon: SiNextdotjs, colorClass: "hover:text-slate-950 dark:hover:text-white" },
  NextJS: { Icon: SiNextdotjs, colorClass: "hover:text-slate-950 dark:hover:text-white" },
  Prisma: { Icon: SiPrisma, colorClass: "hover:text-teal-600 dark:hover:text-teal-400" },
  Cloudinary: { Icon: SiCloudinary, colorClass: "hover:text-indigo-500 dark:hover:text-indigo-400" },
  tRPC: { Icon: SiTrpc, colorClass: "hover:text-sky-500 dark:hover:text-sky-400" },
  "Drizzle ORM": { Icon: SiDrizzle, colorClass: "hover:text-lime-600 dark:hover:text-lime-400" },
  "shadcn/ui": { Icon: SiShadcnui, colorClass: "hover:text-slate-950 dark:hover:text-white" },
  Shadcn: { Icon: SiShadcnui, colorClass: "hover:text-slate-950 dark:hover:text-white" },
  Zod: { Icon: SiZod, colorClass: "hover:text-blue-600 dark:hover:text-blue-400" },
  Resend: { Icon: SiResend, colorClass: "hover:text-slate-950 dark:hover:text-white" },
};

const phosphorFallback: Record<string, { Icon: typeof Database; colorClass: string }> = {
  Neon: { Icon: Database, colorClass: "hover:text-emerald-500 dark:hover:text-emerald-400" },
  "Better Auth": { Icon: ShieldCheck, colorClass: "hover:text-emerald-600 dark:hover:text-emerald-400" },
  "NextAuth.js": { Icon: ShieldCheck, colorClass: "hover:text-violet-600 dark:hover:text-violet-400" },
};

export function TechIcons({
  tech,
  size = "sm",
}: {
  tech: string[];
  size?: "sm" | "lg";
}) {
  const isLarge = size === "lg";
  const iconPx = isLarge ? 26 : 18;
  const tileClass = isLarge
    ? "size-12 rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.04]"
    : "";

  return (
    <div
      className={`flex flex-wrap items-center ${isLarge ? "gap-3" : "gap-3"}`}
      aria-label="Technologies used"
    >
      {tech.map((name) => {
        const siEntry = iconMap[name];
        if (siEntry) {
          const { Icon, colorClass } = siEntry;
          return (
            <span
              key={name}
              title={name}
              aria-label={name}
              className={`inline-flex items-center justify-center text-slate-500 transition-all duration-200 dark:text-slate-400 ${tileClass} ${
                isLarge ? "hover:-translate-y-0.5 hover:border-amber-500/50" : ""
              } ${colorClass}`}
            >
              <Icon size={iconPx} />
            </span>
          );
        }

        const phEntry = phosphorFallback[name];
        const FallbackIcon = phEntry?.Icon ?? Code;
        const colorClass = phEntry?.colorClass ?? "hover:text-amber-600 dark:hover:text-amber-400";

        return (
          <span
            key={name}
            title={name}
            aria-label={name}
            className={`inline-flex items-center justify-center text-slate-500 transition-all duration-200 dark:text-slate-400 ${tileClass} ${
              isLarge ? "hover:-translate-y-0.5 hover:border-amber-500/50" : ""
            } ${colorClass}`}
          >
            <FallbackIcon size={iconPx} weight="bold" />
          </span>
        );
      })}
    </div>
  );
}
