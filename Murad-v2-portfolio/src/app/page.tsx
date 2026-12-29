import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { BeyondCode } from "@/components/sections/beyond-code";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-5 pt-16 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <BeyondCode />
        <Contact />
      </div>
    </main>
  );
}
