export type ProjectStatus =
  | "Live client product"
  | "Live personal product"
  | "Internship project"
  | "Prototype";

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  role: string;
  problem: string;
  description: string;
  highlights: string[];
  architectureDecisions: string[];
  nextImprovement: string;
  tech: string[];
  image: string;
  gallery?: string[];
  github: string;
  live?: string;
  accent: "cyan" | "amber" | "rose" | "teal";
};

export const featuredProjects: Project[] = [
  {
    slug: "wahat-alyarmook",
    title: "Wahat Alyarmook — Bilingual Booking Platform",
    category: "Client Web Platform · Cleaning Services",
    status: "Live client product",
    role: "Sole full-stack developer — designed, built, and deployed end to end for a Sharjah, UAE business.",
    problem:
      "Wahat Alyarmook Building Cleaning Services needed a bilingual (English & Arabic) web presence where residential and commercial clients in Sharjah could browse services, see indicative pricing, and submit structured booking requests.",
    description:
      "A bilingual (English & Arabic) web platform for Wahat Alyarmook Building Cleaning Services in Sharjah, UAE. Features full RTL/LTR layout switching, service discovery, indicative pricing packages, a multi-step booking flow, and an admin management dashboard.",
    highlights: [
      "Bilingual English & Arabic (RTL/LTR) interface tailored for residential and commercial cleaning clients in Sharjah.",
      "Guided multi-step booking request workflow with server-side validation and automatic booking reference generation.",
      "Protected admin dashboard built with React, TypeScript, Express, tRPC, and Drizzle ORM."
    ],
    architectureDecisions: [
      "Used tRPC with TypeScript across client and Express server so booking payload schemas stay strictly typed end to end.",
      "Built directional CSS/layout tokens with Tailwind so switching between English (LTR) and Arabic (RTL) preserves spacing and alignment.",
      "Persisted bookings and service packages via Drizzle ORM with server-side validation before generating customer reference IDs."
    ],
    nextImprovement:
      "Add automated WhatsApp/email booking confirmation notifications and automated end-to-end tests for the RTL booking flow.",
    tech: ["React", "TypeScript", "Express", "tRPC", "Drizzle ORM", "Tailwind CSS"],
    image: "/wahat-alyarmook-banner.png",
    github: "https://github.com/muradbzuneh/wahat-alyarmook",
    live: "https://wahat-alyarmook.vercel.app",
    accent: "teal"
  },
  {
    slug: "proshe",
    title: "Proshe",
    category: "Fintech & Impact Concept",
    status: "Prototype",
    role: "Solo developer — product concept, UI, and full-stack prototype.",
    problem:
      "Diaspora investors looking to fund local workers often lack transparent, Riba-free (interest-free) investment structures and clear milestone tracking.",
    description:
      "A full-stack prototype exploring how diaspora investors can fund verified local workers through transparent, Riba-free profit-sharing startup packages.",
    highlights: [
      "Models transparent profit-sharing workflows around Riba-free startup packages.",
      "Structures investor and worker onboarding flows with clear package breakdowns.",
      "Built with a type-safe React and TypeScript frontend backed by Express and Neon PostgreSQL."
    ],
    architectureDecisions: [
      "Separated package modeling and profit-sharing calculation logic in Express API routes backed by Neon PostgreSQL.",
      "Used TypeScript across the React frontend to keep investment package states and form inputs predictable."
    ],
    nextImprovement:
      "Integrate a sandboxed payment/escrow API and role-based verification workflow with automated API tests.",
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
    category: "Full-Stack E-Commerce",
    status: "Internship project",
    role: "Full-stack intern (CodeAlpha) — built and deployed solo as an internship deliverable.",
    problem:
      "Built during the CodeAlpha internship to practice and deliver a complete e-commerce storefront with relational inventory, cart state, and order workflows.",
    description:
      "A full-stack cosmetics storefront with structured REST APIs, relational PostgreSQL product persistence, and responsive browsing and simulated checkout flows.",
    highlights: [
      "Pairs an Express REST API with PostgreSQL product and order persistence.",
      "Provides responsive product filtering, detail views, and cart management in React and Tailwind CSS.",
      "Deployed as a separated client-server architecture."
    ],
    architectureDecisions: [
      "Structured RESTful Express endpoints with relational PostgreSQL tables for products, categories, and simulated orders.",
      "Kept client cart state synchronized with backend product availability checks."
    ],
    nextImprovement:
      "Add Stripe/test-mode payment webhooks, image optimization, and integration tests for checkout validation.",
    tech: ["React", "Express", "PostgreSQL", "Tailwind CSS"],
    image: "/cosmot-banner.png",
    gallery: ["/cosmot-banner.png", "/cosmot-logo-dark.png", "/cosmot-logo-light.png"],
    github: "https://github.com/muradbzuneh/codeAlpha_Cosmot_app",
    live: "https://cosmot-app.vercel.app",
    accent: "amber"
  }
];

export const additionalProjects: Project[] = [
  {
    slug: "enj",
    title: "Enj.",
    category: "Social Media Platform",
    status: "Internship project",
    role: "Full-stack intern (CodeAlpha) — built and deployed solo as an internship deliverable.",
    problem:
      "Built during the CodeAlpha internship to implement authenticated social feeds, post interactions, and containerized backend deployment.",
    description:
      "A full-stack social platform for creators and communities to post, share, and connect, powered by an Express and TypeScript backend.",
    highlights: [
      "Supports authenticated creator accounts, community posts, and feed interactions.",
      "Uses Better Auth and TanStack Query for session management and optimistic client data synchronization.",
      "Includes a Docker-based setup alongside the Express and TypeScript backend."
    ],
    architectureDecisions: [
      "Adopted TanStack Query for server-state caching and smooth feed updates without manual state boilerplate.",
      "Integrated Better Auth for session handling and containerized the backend service with Docker for consistent environments."
    ],
    nextImprovement:
      "Add cursor-based feed pagination, media upload size limits, and automated auth flow tests.",
    tech: ["React", "TypeScript", "TanStack Query", "Better Auth", "Express", "Docker"],
    image: "/enj-mobile-view.jpg",
    gallery: ["/enj-mobile-view.jpg", "/enj.jpg", "/enj-emojt.png"],
    github: "https://github.com/muradbzuneh/codeAlpha-Enj",
    live: "https://code-alpha-enj-web.vercel.app/",
    accent: "rose"
  },
  {
    slug: "drug-tracker",
    title: "Medication & Prescription Tracker",
    category: "Healthcare & Medication Concept",
    status: "Prototype",
    role: "Solo developer — designed and built the full-stack Next.js prototype.",
    problem:
      "Patients managing multiple daily medications often struggle to track dosage schedules and keep prescription notes organized in one place.",
    description:
      "A medication management and health-tracking prototype for searching medicines, managing schedules, tracking doses, and organizing prescription requests.",
    highlights: [
      "Combines a searchable medicine catalogue with medication schedules and dose tracking.",
      "Includes prototype prescription request, pharmacist communication, and health education workflows.",
      "Built with Next.js, TypeScript, Prisma, PostgreSQL, NextAuth.js, and Cloudinary."
    ],
    architectureDecisions: [
      "Used Next.js App Router with Prisma and PostgreSQL to model users, medication schedules, and dose logs relationally.",
      "Integrated NextAuth.js for protected user routes and Cloudinary for prescription image uploads."
    ],
    nextImprovement:
      "Add strict role-based access control for pharmacist accounts, audit logging, and reminder notifications.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Cloudinary"],
    image: "/drug-rukker-banner.png",
    github: "https://github.com/muradbzuneh/MB_Drug_Tracker",
    live: "https://mb-drug.vercel.app",
    accent: "teal"
  },
  {
    slug: "bekise",
    title: "Bekise",
    category: "Campus Student Marketplace",
    status: "Live personal product",
    role: "Solo developer — built the web platform and companion mobile app.",
    problem:
      "University students often rely on scattered group chats to buy or sell second-hand items and report lost belongings on campus.",
    description:
      "A full-stack student marketplace that makes everyday campus shopping more affordable by connecting students to buy, sell, and exchange new and second-hand products, alongside a Lost & Found board.",
    highlights: [
      "Enables students to buy, sell, and exchange affordable new and second-hand products.",
      "Provides a dedicated Lost & Found service to help students recover misplaced belongings.",
      "Built with Next.js, Express, React, and Tailwind CSS, alongside a companion React Native (TypeScript) mobile app."
    ],
    architectureDecisions: [
      "Shared API contracts between the Next.js web storefront and the React Native TypeScript mobile client.",
      "Used Neon PostgreSQL for structured product listings, categories, and Lost & Found entries."
    ],
    nextImprovement:
      "Add university email verification and in-app buyer/seller messaging.",
    tech: ["React", "Next.js", "Express", "Neon", "Tailwind CSS"],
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
    from: "Oct 2026",
    to: "Present",
    kind: "Certification Track",
    title: "Microsoft AI-200 Specialisation (In Progress)",
    organisation: "AppFactory Academy × Microsoft",
    description:
      "Enrolled in the Microsoft AI-200 track (Developing AI Cloud Solutions on Azure) with dedicated Azure lab environments, focused on integrating AI services into web applications.",
    tags: ["Microsoft AI-200", "Azure AI", "In Progress"],
    badge: "In Progress",
    active: true,
    featured: true,
  },
  {
    from: "2025",
    to: "Present",
    kind: "Freelance & Independent",
    title: "Full-Stack Developer — Client & Product Builds",
    organisation: "Independent · Remote (UTC+3)",
    description:
      "Delivered the bilingual Wahat Alyarmook platform for a UAE cleaning business alongside independent full-stack products (Bekise, Proshe, Medication Tracker) with public source and live deployments.",
    tags: ["Next.js", "TypeScript", "tRPC", "Drizzle ORM", "PostgreSQL"],
    badge: "Active",
    active: true,
    featured: false,
  },
  {
    from: "2025",
    to: "3 Months",
    kind: "Internship",
    title: "Full-Stack Web Development Intern",
    organisation: "CodeAlpha (Remote)",
    description:
      "Completed a 3-month remote full-stack internship; built and deployed two full-stack projects (Cosmot e-commerce and Enj. social platform) with REST APIs, Better Auth, PostgreSQL, and Docker.",
    tags: ["Full-Stack", "React", "Express", "PostgreSQL", "Docker"],
    badge: "3 Months",
    active: false,
    featured: true,
  },
  {
    from: "2023",
    to: "Present",
    kind: "Education",
    title: "B.Sc. Software Engineering Student",
    organisation: "Wollo University · Kombolcha, Ethiopia",
    description:
      "Pursuing formal software engineering studies alongside part-time/remote project work, open-source builds, and competitive university hackathons.",
    tags: ["Software Engineering", "Algorithms", "Systems"],
    badge: "Ongoing",
    active: true,
    featured: true,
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
    id: "android-cert",
    badge: "Certificate",
    period: "Mobile Track",
    title: "Android Development Certification",
    organisation: "Mobile Engineering & App Architecture",
    description:
      "Structured Android application development training covering mobile UI layouts, lifecycle management, and cross-platform mobile patterns.",
    image: "/cert-android-preview.svg",
    link: { label: "View PDF", href: "/android development certification.pdf" },
    featured: true,
  },
  {
    id: "microsoft-ai200",
    badge: "In Progress",
    period: "Started Oct 2026",
    title: "Microsoft AI-200 Specialisation Track",
    organisation: "AppFactory Academy — Azure AI Cloud",
    description:
      "Currently completing the Microsoft AI-200 Azure AI Cloud Solutions track with dedicated lab environments (in progress, not yet certified).",
    image: "/microsoft-ai-200.png",
    link: { label: "View track allocation", href: "/microsoft-ai-200.png" },
    featured: true,
  },
  {
    id: "github-consistency",
    badge: "Open Source Activity",
    period: "Last 12 Months",
    title: "Consistent GitHub Engineering",
    organisation: "github.com/muradbzuneh",
    description:
      "Public commit activity across personal, internship, and client repositories including Wahat Alyarmook, Bekise, Cosmot, Enj., and Proshe.",
    image: "/github-achievements.png",
    link: { label: "View GitHub", href: "https://github.com/muradbzuneh" },
    featured: false,
  },
];
