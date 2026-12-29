import type { Metadata } from "next";
import "@/app/globals.css";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "Murad Bzuneh — Junior Full-Stack Developer",
  description:
    "Portfolio of Murad Bzuneh, a Software Engineering student and Junior Full-Stack Developer building web products with React, Next.js, TypeScript, Node.js, and PostgreSQL.",
  metadataBase: new URL("https://muradbzuneh.tech"),
  openGraph: {
    title: "Murad Bzuneh — Junior Full-Stack Developer",
    description:
      "Software Engineering student at Wollo University (Kombolcha, Ethiopia · UTC+3) building full-stack web products with React, Next.js, TypeScript, Node.js, and PostgreSQL.",
    url: "https://muradbzuneh.tech",
    siteName: "Murad Bzuneh Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
