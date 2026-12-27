import { Analytics } from "@vercel/analytics/next";
import { ProfilePanel } from "@/components/layout/profile-panel";
import { SiteHeader } from "@/components/layout/site-header";
import { CursorGlow } from "@/components/providers/cursor-glow";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import { Preloader } from "@/components/providers/preloader";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider>
      <PostHogProvider>
        <Preloader />
        <CursorGlow />
        <ProfilePanel />
        <SiteHeader />
        {children}
        <Analytics />
      </PostHogProvider>
    </ThemeProvider>
  );
}
