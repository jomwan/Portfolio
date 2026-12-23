"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PERSONAL } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const isHome = pathname === "/";

  const links = [
    { label: t.ui.navbar.desk, href: isHome ? "#desk" : "/#desk" },
    { label: t.navbar.projects, href: isHome ? "#projects" : "/#projects" },
    { label: t.navbar.about, href: isHome ? "#about" : "/#about" },
    { label: t.navbar.skills, href: isHome ? "#skills" : "/#skills" },
    { label: t.navbar.educations, href: isHome ? "#educations" : "/#educations" },
    { label: t.navbar.internship, href: "/internship" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      {/* Scroll-linked blueprint progress hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left pointer-events-none"
      />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Plain Wordmark + Role */}
        <Link
          href={isHome ? "#home" : "/"}
          className="flex items-baseline gap-2.5 shrink-0 group"
        >
          <span className="font-display font-bold text-sm sm:text-[15px] tracking-[-0.02em] text-foreground">
            {PERSONAL.name}
          </span>
          <span className="hidden md:inline font-mono-tech text-[11px] text-subtle">
            {PERSONAL.nickname} · {t.ui.navbar.location}
          </span>
        </Link>

        {/* Center: Clean Horizontal Text Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {links.map((item) => {
            const isActive =
              item.href === "/internship" && pathname === "/internship";
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Minimal Utility Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "th" : "en")}
            aria-label="Switch language"
            className="h-8 px-2.5 rounded-md border border-border hover:border-border-strong bg-surface font-mono-tech text-[11px] font-medium text-foreground transition-colors cursor-pointer"
          >
            {language.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
            className="w-8 h-8 rounded-md border border-border hover:border-border-strong bg-surface flex items-center justify-center text-foreground transition-colors cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun size={14} />
            ) : (
              <Moon size={14} />
            )}
          </button>

          <Link
            href={isHome ? "#contact" : "/#contact"}
            className="hidden sm:inline-flex h-8 px-3.5 rounded-md bg-primary text-primary-fg items-center text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            {t.navbar.contact}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Open navigation menu"
            className="lg:hidden w-8 h-8 rounded-md border border-border bg-surface flex items-center justify-center text-foreground cursor-pointer"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="lg:hidden border-t border-border bg-surface overflow-hidden"
          >
            <div className="px-5 py-3 flex flex-col divide-y divide-border">
              {links.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-sm font-medium text-foreground hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={isHome ? "#contact" : "/#contact"}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-semibold text-accent"
              >
                {t.navbar.contact}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
