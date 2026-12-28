export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  image: string;
  gallery?: string[];
  github: string;
  live?: string;
  accent: "cyan" | "amber" | "rose" | "teal";
};

export const featuredProjects: Project[] = [
  {
    slug: "proshe",
    title: "Proshe",
    category: "Fintech & impact platform",
    description: "Proshe connects diaspora investors with verified workers through trusted banks, supporting transparent, Riba-free startup packages.",
    highlights: [
      "Connects diaspora investors with verified local workers through trusted banking channels.",
      "Supports a transparent profit-sharing workflow around Riba-free startup packages.",
      "Uses a type-safe React and TypeScript frontend with Express and Neon."
    ],
    tech: ["React", "TypeScript", "Neon", "Express", "Tailwind CSS"],
    image: "/proshe-night-logo.jpg",
    gallery: ["/proshe-night-logo.jpg", "/proshe-light-mode.jpg"],
    github: "https://github.com/muradbzuneh/proshe_app",
    live: "https://proshe-app.vercel.app/",
    accent: "cyan"
  },
  {
    slug: "cosmot",
    title: "Cosmot",
    category: "Full-stack e-commerce",
    description: "A full-stack cosmetics storefront with structured REST APIs, relational product persistence, and responsive browsing and checkout experiences.",
    highlights: [
      "Pairs an Express REST API with PostgreSQL product persistence.",
      "Provides responsive product browsing in a React and Tailwind storefront.",
      "Uses a structured client-server architecture deployed to production."
    ],
    tech: ["React", "Express", "PostgreSQL", "Tailwind CSS"],
    image: "/cosmot-banner.png",
    gallery: ["/cosmot-banner.png", "/cosmot-logo-dark.png", "/cosmot-logo-light.png"],
    github: "https://github.com/muradbzuneh/codeAlpha_Cosmot_app",
    live: "https://cosmot-app.vercel.app",
    accent: "amber"
  },
  {
    slug: "enj",
    title: "Enj.",
    category: "Social media platform",
    description: "A full-stack social platform for creators and communities to post, share, and connect, with an Express and TypeScript backend.",
    highlights: [
      "Supports creator and community interactions, posts, and sharing.",
      "Uses Better Auth and TanStack Query for authentication and client data synchronization.",
      "Includes a Docker-based workflow alongside the Express backend."
    ],
    tech: ["React", "TypeScript", "TanStack Query", "Better Auth", "Express", "Docker"],
    image: "/enj-mobile-view.jpg",
    gallery: ["/enj-mobile-view.jpg", "/enj.jpg", "/enj-emojt.png"],
    github: "https://github.com/muradbzuneh/codeAlpha-Enj",
    live: "https://code-alpha-enj-web.vercel.app/",
    accent: "rose"
  }
];

export const additionalProjects: Project[] = [
  {
    slug: "drug-tracker",
    title: "Drug Tracker",
    category: "Healthcare & medication platform",
    description: "A medicine management and health-tracking platform for searching medicines, managing schedules, tracking doses, and requesting prescriptions.",
    highlights: [
      "Combines a searchable medicine catalogue with medication schedules and dose tracking.",
      "Includes prescription requests, pharmacist communication, and health education workflows.",
      "Built with Next.js, TypeScript, Prisma, PostgreSQL, NextAuth.js, and Cloudinary."
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Cloudinary"],
    image: "/drug-rukker-banner.png",
    github: "https://github.com/muradbzuneh/MB_Drug_Tracker",
    live: "https://mb-drug.vercel.app",
    accent: "teal"
  },
  {
    slug: "wahat-alyarmook",
    title: "Bldg Cleaning Service Web",
    category: "Wahat Alyarmook · Cleaning Services",
    description:
      "A bilingual (English & Arabic) web platform for Wahat Alyarmook Building Cleaning Services in Sharjah, UAE. Features RTL/LTR support, service discovery, indicative pricing packages, a multi-step booking request flow, and an admin management dashboard.",
    highlights: [
      "Bilingual English & Arabic (RTL/LTR) interface for Sharjah residential and commercial cleaning",
      "Guided booking request workflow with server-side validation and booking reference generation",
      "Protected admin dashboard built with React, TypeScript, Express, tRPC, and Drizzle ORM"
    ],
    tech: ["React", "TypeScript", "Express", "tRPC", "Drizzle ORM", "Tailwind CSS"],
    image: "/wahat-alyarmook-banner.png",
    github: "https://github.com/muradbzuneh/wahat-alyarmook",
    live: "https://wahat-alyarmook.vercel.app",
    accent: "teal"
  },
  {
    slug: "bekise",
    title: "Bekise",
    category: "Campus Management Platform",
    description:
      "A full-stack student marketplace that makes everyday shopping more affordable by connecting students to buy, sell, and exchange new and second-hand products. Includes a managed listing and transaction process, product discovery, and a Lost & Found service.",
    highlights: [
      "Enables students to buy, sell, and exchange affordable new and second-hand products",
      "Provides a Lost & Found service to help students recover misplaced belongings",
      "Built with the Modern stack (nextjs, Express, React,) and Tailwind CSS and has its own mobile app built on reactNative typescript"
    ],
    tech: ["React", "NextJS", "Express", "Neon", "Tailwind CSS"],
    image: "/Bekise -banner.png",
    gallery: ["/Bekise -banner.png", "/estud-banner.jpg", "/estud-dashboard.jpg"],
    github: "https://github.com/muradbzuneh/Estud",
    live: "https://bekise.vercel.app/",
    accent: "cyan"
  }
];

export const allProjects: Project[] = [...featuredProjects, ...additionalProjects];

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export type JourneyEntry = {
  from: string;
  to: string;
  kind: string;
  title: string;
  organisation: string;
  description: string;
  tags: string[];
  badge?: string;
  active?: boolean;
  featured?: boolean;
};

export const learningJourney: JourneyEntry[] = [
  {
    from: "2023",
    to: "Present",
    kind: "Education",
    title: "Software Engineering Student",
    organisation: "Wollo University",
    description:
      "Formal software engineering studies alongside continuous public building across 49+ repositories spanning web, mobile, and data systems.",
    tags: ["Software Engineering", "Algorithms", "Systems"],
    badge: "Ongoing",
    active: true,
    featured: true,
  },
  {
    from: "2025",
    to: "3 Months",
    kind: "Internship",
    title: "Full-Stack Web Development Intern",
    organisation: "CodeAlpha",
    description:
      "Completed an intensive 3-month full-stack development internship building and deploying client-server web platforms with REST APIs, authentication, and relational databases.",
    tags: ["Full-Stack", "React", "Express", "PostgreSQL", "Docker"],
    badge: "3 Months",
    active: false,
    featured: true,
  },
  {
    from: "Oct 2026",
    to: "Present",
    kind: "Certification Track",
    title: "Microsoft AI-200 Specialisation — Active Track",
    organisation: "AppFactory Academy × Microsoft",
    description:
      "Assigned to the official Microsoft AI-200 track (Developing AI Cloud Solutions on Azure), focused on applying AI capabilities responsibly inside real software products.",
    tags: ["Microsoft AI-200", "Azure AI", "Cloud Solutions"],
    badge: "In Progress",
    active: true,
    featured: true,
  },
  {
    from: "2025",
    to: "Present",
    kind: "Freelance / Independent",
    title: "Full-Stack Developer (Public Builds)",
    organisation: "Independent Engineering",
    description:
      "Designing and shipping independent products end to end: Proshe, Cosmot, Enj., Drug Tracker, Wahat Alyarmook, and Bekise — each with public source and live production deployments.",
    tags: ["React", "Next.js", "TypeScript", "Express", "PostgreSQL"],
    badge: "Active",
    active: true,
    featured: false,
  },
];

export type AchievementEntry = {
  id: string;
  badge: string;
  period: string;
  title: string;
  organisation: string;
  description: string;
  image: string;
  link?: { label: string; href: string };
  featured?: boolean;
};

export const achievements: AchievementEntry[] = [
  {
    id: "thrive-hackathon",
    badge: "1st Place",
    period: "May 2026",
    title: "THRIVE Hackathon — Team Developer",
    organisation: "Qelem Meda Technologies × Wollo University",
    description:
      "Won 1st place building Qelem Inventory Management — helping businesses track products, manage sales, calculate VAT, and monitor stock efficiently.",
    image: "/thrive-hackathon-cert.jpg",
    link: { label: "View certificate", href: "/thrive-hackathon-cert.jpg" },
    featured: true,
  },
  {
    id: "codealpha-cert",
    badge: "3-Month Internship",
    period: "2025",
    title: "CodeAlpha Full-Stack Certification",
    organisation: "CodeAlpha",
    description:
      "Completed the 3-month Full-Stack Web Development internship, delivering Cosmot and Enj. with TypeScript, Express, PostgreSQL, and Docker.",
    image: "/cert-codealpha-preview.svg",
    link: { label: "View certificate", href: "/cert-codealpha-preview.svg" },
    featured: true,
  },
  {
    id: "microsoft-ai200",
    badge: "Microsoft AI-200",
    period: "Oct 2026",
    title: "Microsoft AI-200 Specialisation",
    organisation: "AppFactory Academy — Azure AI Cloud",
    description:
      "Awarded Coordinator Direct Assignment to the official Microsoft AI-200 track with dedicated Azure lab environments and certification pathway.",
    image: "/microsoft-ai-200.png",
    link: { label: "View allocation", href: "/microsoft-ai-200.png" },
    featured: true,
  },
  {
    id: "android-cert",
    badge: "Verified Certificate",
    period: "Mobile Track",
    title: "Android Development Certification",
    organisation: "Mobile Engineering & App Architecture",
    description:
      "Structured Android application development training covering mobile UI layouts, lifecycle management, and cross-platform mobile patterns.",
    image: "/cert-android-preview.svg",
    link: { label: "View PDF", href: "/android development certification.pdf" },
    featured: false,
  },
  {
    id: "github-consistency",
    badge: "1,040+ Contributions",
    period: "49+ Repositories",
    title: "Consistent GitHub Engineering",
    organisation: "github.com/muradbzuneh",
    description:
      "Consistent open-source and product commits across 49+ repositories including Proshe, Cosmot, Enj., Drug Tracker, and Bekise.",
    image: "/github-achievements.png",
    link: { label: "View GitHub", href: "https://github.com/muradbzuneh" },
    featured: false,
  },
];
