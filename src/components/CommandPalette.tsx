"use client";

import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  Sun,
  Moon,
  Languages,
  Briefcase,
  FolderKanban,
  Home,
  Terminal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { projects } from "@/components/Projects";
import { PERSONAL } from "@/lib/constants";

interface CommandItem {
  id: string;
  group: "Navigation" | "Projects" | "Actions";
  label: string;
  meta?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home",
        meta: "/",
        icon: <Home size={14} />,
        run: () => router.push("/"),
      },
      {
        id: "nav-internship",
        group: "Navigation",
        label: "Internship Co-op Journal (RSU ICTCE04)",
        meta: "/internship",
        icon: <Briefcase size={14} />,
        run: () => router.push("/internship"),
      },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: "Projects" as const,
        label: p.title,
        meta: p.metric,
        icon: <FolderKanban size={14} />,
        run: () => router.push(`/projects/${p.id}`),
      })),
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Email Copied" : `Copy Email (${PERSONAL.email})`,
        meta: "Clipboard",
        icon: copied ? <Check size={14} /> : <Copy size={14} />,
        run: () => {
          navigator.clipboard?.writeText(PERSONAL.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        meta: "Appearance",
        icon: theme === "dark" ? <Sun size={14} /> : <Moon size={14} />,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "act-lang",
        group: "Actions",
        label: language === "en" ? "Switch Language to Thai (TH)" : "Switch Language to English (EN)",
        meta: "Locale",
        icon: <Languages size={14} />,
        run: () => setLanguage(language === "en" ? "th" : "en"),
      },
      {
        id: "act-sim-auravision",
        group: "Actions",
        label: "Launch AuraVision Live Sandbox",
        meta: "Simulator",
        icon: <Terminal size={14} />,
        run: () => router.push("/projects/auravision/demo"),
      },
    ],
    [router, theme, setTheme, language, setLanguage, copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        (it.meta && it.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
      setOpen(false);
      setQuery("");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] bg-background/70 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-border-strong bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
              <Search size={16} className="text-muted shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to project, section, or action..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <kbd className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded border border-border text-muted">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto custom-scrollbar p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-muted">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        item.run();
                        if (item.id !== "act-email") {
                          setOpen(false);
                          setQuery("");
                        }
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-surface-elevated text-foreground"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={active ? "text-foreground" : "text-muted"}>
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium truncate">
                          {item.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-2 shrink-0">
                        {item.meta && (
                          <span className="font-mono-tech text-[10px] text-subtle hidden sm:inline">
                            {item.meta}
                          </span>
                        )}
                        {active && <ArrowUpRight size={13} className="text-muted" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-border bg-surface-elevated/50 flex items-center justify-between font-mono-tech text-[10px] text-muted">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>⌘K Command Menu</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
