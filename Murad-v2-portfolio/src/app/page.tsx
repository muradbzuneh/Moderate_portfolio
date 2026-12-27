import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { BeyondCode } from "@/components/sections/beyond-code";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

export default function HomePage() {
  return <main className="min-h-screen bg-[#f6f7f9] px-5 pt-16 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12"><div className="mx-auto max-w-6xl"><Hero /><About /><Experience /><Projects /><Achievements /><BeyondCode /><Contact /><footer className="flex flex-col gap-2 border-t border-slate-200 py-8 text-xs text-slate-500 sm:flex-row sm:justify-between dark:border-white/10"><p>© {new Date().getFullYear()} Murad Bzuneh</p><p>Designed as an engineering workspace.</p></footer></div></main>;
}
