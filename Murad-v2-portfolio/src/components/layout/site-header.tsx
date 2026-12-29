"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, List, Moon, Sun, X } from "@phosphor-icons/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "@/components/providers/theme-provider";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Achievements", id: "achievements" },
  { label: "Beyond code", id: "beyond-code" },
  { label: "Contact", id: "contact" }
];

function getRouteActiveId(pathname: string): string | null {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/experience")) return "experience";
  if (pathname.startsWith("/achievements")) return "achievements";
  if (pathname.startsWith("/contact")) return "contact";
  return null;
}

const emptySubscribe = () => () => {};

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollActiveId, setScrollActiveId] = useState("home");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setScrollActiveId(visible.target.id);
      },
      { rootMargin: "-30% 0px -60%", threshold: 0 }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const activeId = getRouteActiveId(pathname) ?? scrollActiveId;
  const effectiveTheme = mounted ? theme : "dark";

  const navigation = (mobile = false) => (
    <nav
      aria-label={mobile ? "Mobile navigation" : "Primary navigation"}
      className={mobile ? "grid gap-1" : "hidden lg:flex lg:items-center lg:gap-1"}
    >
      {navItems.map((item) => (
        <a
          key={item.id}
          href={`/#${item.id}`}
          onClick={() => setMenuOpen(false)}
          aria-current={activeId === item.id ? "page" : undefined}
          className={`rounded-full px-3 py-2 text-sm transition-colors ${
            activeId === item.id
              ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
              : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
          } ${mobile ? "px-4 py-3" : ""}`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#090b10]/85 lg:left-[22rem]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="/#home"
          className="font-display text-base font-semibold tracking-tight text-slate-950 dark:text-white lg:hidden"
        >
          MB<span className="text-amber-600 dark:text-amber-500">.</span>
        </a>
        {navigation()}
        <div className="flex items-center gap-2 lg:ml-auto">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:border-amber-600 hover:text-amber-800 dark:border-white/10 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-amber-300"
            aria-label={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} theme`}
          >
            {effectiveTheme === "dark" ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
          </button>
          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:inline-flex dark:bg-white dark:text-slate-950"
          >
            Connect <ArrowUpRight size={14} weight="bold" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200 lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#090b10] lg:hidden">
          {navigation(true)}
        </div>
      )}
    </header>
  );
}
