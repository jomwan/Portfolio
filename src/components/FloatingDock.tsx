"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from "framer-motion";
import {
  Home,
  User,
  FolderKanban,
  Layers,
  GraduationCap,
  Briefcase,
  Mail,
  Command,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface DockItemProps {
  mouseX: MotionValue<number>;
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

function DockIcon({
  mouseX,
  label,
  active,
  href,
  onClick,
  children,
}: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-110, 0, 110], [36, 50, 36]);
  const size = useSpring(sizeSync, {
    mass: 0.12,
    stiffness: 230,
    damping: 17,
  });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex items-center justify-center border transition-colors cursor-pointer select-none",
        active
          ? "bg-primary text-primary-fg border-primary"
          : "bg-surface/90 text-muted hover:text-foreground border-border hover:border-border-strong"
      )}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.13 }}
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-primary text-primary-fg font-mono-tech text-[10px] uppercase tracking-wider whitespace-nowrap"
          >
            [{label}]
          </motion.span>
        )}
      </AnimatePresence>

      {children}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={label}>
      {inner}
    </button>
  );
}

export function FloatingDock() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState("home");
  const mouseX = useMotionValue(Infinity);

  useEffect(() => {
    if (pathname === "/internship") {
      setActiveSection("internship");
      return;
    }
    if (pathname?.startsWith("/projects")) {
      setActiveSection("projects");
      return;
    }

    const ids = [
      "home",
      "projects",
      "about",
      "skills",
      "educations",
      "activity",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.15, rootMargin: "-15% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  if (pathname?.endsWith("/demo")) return null;

  const isHome = pathname === "/";

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]">
      <motion.nav
        aria-label="Spatial Dock"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-end gap-1.5 px-2 py-1.5 border border-border-strong bg-background/85 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]"
      >
        <DockIcon
          mouseX={mouseX}
          label={t.navbar.home}
          href={isHome ? "#home" : "/"}
          active={activeSection === "home"}
        >
          <Home size={15} strokeWidth={1.6} />
        </DockIcon>

        <DockIcon
          mouseX={mouseX}
          label={t.navbar.projects}
          href={isHome ? "#projects" : "/#projects"}
          active={activeSection === "projects"}
        >
          <FolderKanban size={15} strokeWidth={1.6} />
        </DockIcon>

        <DockIcon
          mouseX={mouseX}
          label={t.navbar.about}
          href={isHome ? "#about" : "/#about"}
          active={activeSection === "about"}
        >
          <User size={15} strokeWidth={1.6} />
        </DockIcon>

        <DockIcon
          mouseX={mouseX}
          label={t.navbar.skills}
          href={isHome ? "#skills" : "/#skills"}
          active={activeSection === "skills"}
        >
          <Layers size={15} strokeWidth={1.6} />
        </DockIcon>

        <DockIcon
          mouseX={mouseX}
          label={t.navbar.educations}
          href={isHome ? "#educations" : "/#educations"}
          active={activeSection === "educations"}
        >
          <GraduationCap size={15} strokeWidth={1.6} />
        </DockIcon>

        <DockIcon
          mouseX={mouseX}
          label={t.navbar.internship}
          href="/internship"
          active={activeSection === "internship"}
        >
          <Briefcase size={15} strokeWidth={1.6} />
        </DockIcon>

        <DockIcon
          mouseX={mouseX}
          label={t.navbar.contact}
          href={isHome ? "#contact" : "/#contact"}
          active={activeSection === "contact"}
        >
          <Mail size={15} strokeWidth={1.6} />
        </DockIcon>

        <div className="w-[1px] h-5 bg-border-strong self-center mx-0.5 shrink-0" />

        <DockIcon
          mouseX={mouseX}
          label="Command ⌘K"
          onClick={openCommandPalette}
        >
          <Command size={14} strokeWidth={1.6} />
        </DockIcon>
      </motion.nav>
    </div>
  );
}
