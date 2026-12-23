"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Maximize2,
  Play,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PERSONAL, SOCIAL_LINKS } from "@/lib/constants";

function DeskLoader() {
  const { t } = useLanguage();
  return (
    <div className="h-[540px] flex flex-col items-center justify-center gap-3 bg-surface text-muted">
      <Loader2 size={20} className="animate-spin text-accent" />
      <span className="font-mono-tech text-xs">{t.ui.desk.loadingEngine}</span>
    </div>
  );
}

const HDFSSimulator = dynamic(
  () => import("@/components/simulators/HDFSSimulator"),
  { ssr: false, loading: DeskLoader }
);
const GolfSimulator = dynamic(
  () => import("@/components/simulators/GolfSimulator"),
  { ssr: false, loading: DeskLoader }
);
const FraudSimulator = dynamic(
  () => import("@/components/simulators/FraudSimulator"),
  { ssr: false, loading: DeskLoader }
);
const TikTokSimulator = dynamic(
  () => import("@/components/simulators/TikTokSimulator"),
  { ssr: false, loading: DeskLoader }
);
const AuraVisionSimulator = dynamic(
  () => import("@/components/simulators/AuraVisionSimulator"),
  { ssr: false, loading: DeskLoader }
);

type DeskId = "hdfs" | "golf" | "fraud" | "tiktok" | "auravision";

const DESK_BASES: {
  id: DeskId;
  code: string;
  image: string;
  stack: string[];
  renderSim: () => React.ReactNode;
}[] = [
  {
    id: "hdfs",
    code: "01",
    image: "/projects/etl.png",
    stack: ["Distributed Systems", "JSON Replication", "JavaScript"],
    renderSim: () => <HDFSSimulator />,
  },
  {
    id: "golf",
    code: "02",
    image: "/projects/golf_preview.png",
    stack: ["Relational DB", "SQL Transactions", "Concurrency"],
    renderSim: () => <GolfSimulator />,
  },
  {
    id: "fraud",
    code: "03",
    image: "/projects/fraud.png",
    stack: ["Python", "Scikit-Learn", "Pandas", "SMOTE"],
    renderSim: () => <FraudSimulator />,
  },
  {
    id: "tiktok",
    code: "04",
    image: "/projects/llm.png",
    stack: ["Python", "NetworkX", "Pandas", "Matplotlib"],
    renderSim: () => <TikTokSimulator />,
  },
  {
    id: "auravision",
    code: "05",
    image: "/projects/auravision_preview.png",
    stack: ["FastAPI", "YOLOE-26N-seg", "LlamaIndex", "ChromaDB"],
    renderSim: () => <AuraVisionSimulator />,
  },
];

export default function Hero() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<DeskId>("hdfs");
  const [liveMode, setLiveMode] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const introY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);
  const deskY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const deskScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const deskRotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);

  const systems = useMemo(
    () =>
      DESK_BASES.map((base) => ({
        ...base,
        ...t.ui.desk.systems[base.id],
      })),
    [t.ui.desk.systems]
  );

  const active = systems.find((s) => s.id === activeId) || systems[0];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative border-b border-border overflow-x-clip"
      style={{ perspective: "1200px" }}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        {/* Top Row: Calm Human Identity */}
        <motion.div
          style={{ y: introY, opacity: introOpacity }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-12 border-b border-border"
        >
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border border-border-strong bg-background-alt shrink-0">
                <Image
                  src="/images/profile.jpg"
                  alt={`${PERSONAL.name} (${PERSONAL.nickname})`}
                  fill
                  sizes="64px"
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <div className="font-display font-bold text-base sm:text-lg text-foreground leading-tight">
                  {PERSONAL.name}{" "}
                  <span className="font-normal text-muted">
                    ({PERSONAL.nickname})
                  </span>
                </div>
                <div className="text-xs sm:text-[13px] text-muted mt-0.5">
                  {t.ui.hero.roleMeta} ·{" "}
                  <span className="text-secondary font-medium">
                    {t.ui.hero.internMeta}
                  </span>
                </div>
              </div>
            </div>

            <h1 className="font-display font-bold tracking-[-0.032em] leading-[1.06] text-[clamp(2rem,4vw,3.35rem)] text-foreground max-w-3xl">
              {t.ui.hero.headlineStart}{" "}
              <span className="font-serif-editorial italic font-normal text-accent">
                {t.ui.hero.headlineHighlight}
              </span>{" "}
              {t.ui.hero.headlineEnd}
            </h1>

            <p className="text-muted text-[15px] sm:text-base leading-[1.68] max-w-2xl">
              {t.hero.description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-primary-fg text-xs sm:text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                <span>{t.ui.hero.allProjectsBtn}</span>
                <ArrowDown size={14} />
              </a>
              <Link
                href="/internship"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-border-strong bg-surface hover:bg-surface-elevated text-xs sm:text-[13px] font-semibold text-foreground transition-colors"
              >
                <span>{t.ui.hero.coopLogbookBtn}</span>
                <ArrowUpRight size={14} className="text-muted" />
              </Link>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <social.icon size={14} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Centerpiece: Interactive Data & Systems Desk */}
        <motion.div
          id="desk"
          style={{ y: deskY, scale: deskScale, rotateX: deskRotateX }}
          className="pt-10 scroll-mt-20 origin-top will-change-transform"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                {t.ui.desk.tag}
              </span>
              <span className="text-xs text-muted">{t.ui.desk.subtitle}</span>
            </div>
            <span className="font-mono-tech text-[11px] text-subtle">
              {t.ui.desk.hint}
            </span>
          </div>

          <div className="bg-surface backdrop-blur-[5px] border border-border-strong rounded-lg overflow-hidden">
            {/* Desk Tab Bar */}
            <div className="flex items-center justify-between border-b border-border bg-background-alt/60 overflow-x-auto custom-scrollbar">
              <div className="flex items-stretch shrink-0">
                {systems.map((sys) => {
                  const isActive = sys.id === active.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setActiveId(sys.id)}
                      className={`relative px-4 py-3 text-left flex items-center gap-2 border-r border-border text-xs transition-colors cursor-pointer shrink-0 ${
                        isActive
                          ? "bg-surface text-foreground font-semibold"
                          : "text-muted hover:text-foreground hover:bg-surface/60"
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-[11px] ${
                          isActive ? "text-accent" : "text-subtle"
                        }`}
                      >
                        {sys.code}
                      </span>
                      <span>{sys.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="desk-active-line"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-2 px-3 shrink-0">
                {liveMode && (
                  <button
                    type="button"
                    onClick={() => setLiveMode(false)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium text-muted hover:text-foreground hover:bg-surface transition-colors cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>{t.ui.desk.blueprintBtn}</span>
                  </button>
                )}
                <Link
                  href={`/projects/${active.id}/demo`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium text-muted hover:text-foreground hover:bg-surface transition-colors"
                >
                  <Maximize2 size={12} />
                  <span>{t.ui.desk.fullscreenBtn}</span>
                </Link>
              </div>
            </div>

            {/* Desk Canvas: Blueprint Overview ↔ Live Interactive Simulator */}
            <AnimatePresence mode="wait">
              {liveMode ? (
                <motion.div
                  key={`sim-${active.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="relative bg-background"
                >
                  <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />
                      <span className="font-mono-tech text-[11px] text-foreground truncate">
                        {t.ui.desk.runningPrefix} {active.label} — {active.note}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 ml-3 md:hidden">
                      <button
                        type="button"
                        onClick={() => setLiveMode(false)}
                        className="text-[11px] font-medium text-muted hover:text-foreground cursor-pointer"
                      >
                        {t.ui.desk.blueprintBtn}
                      </button>
                      <Link
                        href={`/projects/${active.id}/demo`}
                        className="text-[11px] font-medium text-accent"
                      >
                        {t.ui.desk.fullscreenBtn} ↗
                      </Link>
                    </div>
                  </div>
                  <div className="h-[560px] overflow-auto custom-scrollbar">
                    {active.renderSim()}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`spec-${active.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 lg:grid-cols-12"
                >
                  {/* Left: Architectural Brief & Controls */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-border">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] text-accent font-medium">
                          {t.ui.desk.specPrefix} {active.code} · {active.domain}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-foreground leading-tight">
                        {active.label}
                      </h2>

                      <p className="text-sm text-muted leading-[1.68]">
                        {active.summary}
                      </p>

                      <dl className="pt-2 divide-y divide-border border-y border-border text-xs">
                        {active.metrics.map((m) => (
                          <div
                            key={m.k}
                            className="py-2.5 flex items-center justify-between gap-4"
                          >
                            <dt className="text-subtle">{m.k}</dt>
                            <dd className="font-mono-tech font-medium text-foreground text-right">
                              {m.v}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <p className="text-xs text-muted leading-relaxed bg-secondary-soft border-l-2 border-secondary px-3 py-2">
                        {active.note}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {active.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-background-alt text-foreground/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setLiveMode(true)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          <Play size={13} fill="currentColor" />
                          <span>{t.ui.desk.runInlineBtn}</span>
                        </button>
                        <Link
                          href={`/projects/${active.id}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md border border-border hover:border-border-strong text-xs font-semibold text-foreground transition-colors"
                        >
                          <span>{t.ui.desk.caseStudyBtn}</span>
                          <ArrowUpRight size={13} className="text-muted" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Right: Clean Real Screenshot Frame */}
                  <div className="lg:col-span-7 p-5 sm:p-7 bg-background-alt/40 flex flex-col justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setLiveMode(true)}
                      className="group relative aspect-[16/10] w-full rounded-md overflow-hidden border border-border bg-surface text-left cursor-pointer"
                    >
                      <Image
                        src={active.image}
                        alt={active.label}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        priority={active.id === "hdfs"}
                      />
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/15 transition-colors flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-fg text-xs font-semibold opacity-95 group-hover:scale-105 transition-transform shadow-sm">
                          <Play size={12} fill="currentColor" />
                          <span>
                            {t.ui.desk.launchPrefix} {active.label}
                          </span>
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center justify-between text-[11px] font-mono-tech text-subtle">
                      <span>{t.ui.desk.previewHint}</span>
                      <Link
                        href={`/projects/${active.id}/demo`}
                        className="text-accent hover:underline"
                      >
                        /projects/{active.id}/demo ↗
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
