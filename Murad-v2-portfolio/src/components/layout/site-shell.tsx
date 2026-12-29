import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { ProfilePanel } from "@/components/layout/profile-panel";
import { SiteHeader } from "@/components/layout/site-header";
import { CursorGlow } from "@/components/providers/cursor-glow";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider>
      <PostHogProvider>
        <CursorGlow />
        <ProfilePanel />
        <SiteHeader />
        {children}
        <footer className="bg-[#f6f7f9] px-5 dark:bg-[#090b10] sm:px-8 lg:ml-[22rem] lg:px-12">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-slate-200 py-8 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-400">
            <p>© {new Date().getFullYear()} Murad Bzuneh · Kombolcha, Ethiopia (UTC+3)</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:muradbzuneh@gmail.com"
                className="font-medium text-slate-800 underline decoration-amber-500/70 underline-offset-4 hover:text-amber-800 dark:text-slate-200 dark:hover:text-amber-300"
              >
                muradbzuneh@gmail.com
              </a>
              <Link
                href="/contact"
                className="font-medium text-slate-800 hover:text-amber-800 dark:text-slate-200 dark:hover:text-amber-300"
              >
                Open to remote junior roles &amp; freelance
              </Link>
            </div>
          </div>
        </footer>
        <Analytics />
      </PostHogProvider>
    </ThemeProvider>
  );
}
