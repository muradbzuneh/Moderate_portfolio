import type { Metadata } from "next";
import "@/app/globals.css";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "Murad Bzuneh — Full-stack engineer",
  description: "Portfolio of Murad Bzuneh, a full-stack engineer building thoughtful web and mobile products.",
  metadataBase: new URL("https://moderate-portfolio-jo13.vercel.app")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><SiteShell>{children}</SiteShell></body></html>;
}
