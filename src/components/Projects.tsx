"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Cpu,
  ShieldCheck,
  Eye,
  ArrowUpRight,
  Play,
  Code,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Project } from "@/lib/types";
import {
  ScrollCardReveal,
  SpotlightSurface,
} from "@/components/motion/EditorialMotion";

export const projects: Project[] = [
  {
    id: "intranet",
    title: "School Intranet: Multi-Tenant Academic Platform",
    desc: "An enterprise school management intranet engineered for multi-tenant data isolation, featuring an asynchronous persistence layer with Async SQLAlchemy 2.0 and PostgreSQL (asyncpg), dynamic custom attributes, bilingual i18n support (EN/MM), and automated Telegram & Viber alerts.",
    tech: [
      "FastAPI",
      "Async SQLAlchemy 2.0",
      "PostgreSQL (asyncpg)",
      "Next.js",
      "Astral uv",
      "Alembic",
      "Docker",
      "i18n",
    ],
    icons: ["py", "fastapi", "postgres", "nextjs", "docker", "git"],
    live: "/internship",
    github: "https://github.com/jomwan",
    image: "/projects/predictive.png",
    metric: "Multi-Tenant Async Engine",
    metrics: [
      { label: "Persistence Layer", value: "Async SQLAlchemy 2.0" },
      { label: "Database Driver", value: "PostgreSQL (asyncpg)" },
      { label: "Multi-Tenancy", value: "Row-Level Scoped" },
      { label: "Dependency Tool", value: "Astral uv" },
    ],
    icon: <Database size={16} />,
    featured: true,
    tags: ["Enterprise Platform", "Database Systems", "Full-Stack"],
    architecture: [
      {
        title: "Multi-Tenant Isolation & Asyncpg",
        desc: "Enforces strict school_id row-level tenant boundary scoping across all queries using Async SQLAlchemy 2.0 and non-blocking asyncpg connections.",
        type: "database",
      },
      {
        title: "Full-Stack Bilingual i18n & Webhooks",
        desc: "Coordinates English & Myanmar Unicode translations with localized schema fields, automated Telegram/Viber bot webhooks, and A4 printable dossiers.",
        type: "pipeline",
      },
    ],
  },
  {
    id: "auravision",
    title: "AuraVision: Advanced Assistive Vision System (SmartAV)",
    desc: "A real-time assistive technology for visually impaired users. Leverages AI-driven Computer Vision (YOLOE-26N-seg, FaceNet) and LlamaIndex RAG over ChromaDB to provide environmental awareness, hazard tracking, and temporal spatial memory.",
    tech: [
      "FastAPI",
      "Gemini 3 Flash",
      "LlamaIndex",
      "ChromaDB",
      "Computer Vision",
      "Real-time Processing",
    ],
    icons: ["py", "fastapi", "huggingface", "git"],
    live: "/projects/auravision/demo",
    github: "https://github.com/TayZa9/SmartAV",
    image: "/projects/auravision_preview.png",
    metric: "Spatial AI Engine",
    metrics: [
      { label: "Spatial Awareness", value: "98.4% Acc." },
      { label: "RAG Recall Speed", value: "<150ms" },
      { label: "Neural Model", value: "YOLOE + FaceNet" },
      { label: "Memory Retention", value: "Temporal Vector" },
    ],
    icon: <Eye size={16} />,
    featured: true,
    tags: ["Computer Vision", "RAG & LLMs", "Assistive AI"],
    architecture: [
      {
        title: "Environmental Perception Engine",
        desc: "Performs low-latency object detection, segmentation, and face recognition via optimized local models to track spatial hazards and landmarks.",
        type: "model",
      },
      {
        title: "Temporal-Spatial Memory (RAG)",
        desc: "Constructs a vector space representing the user's historical movements and observed surroundings, queried via LlamaIndex RAG over ChromaDB.",
        type: "pipeline",
      },
    ],
  },
  {
    id: "golf",
    title: "golf-bookr: Schema & Reservation Engine",
    desc: "An interactive reservation platform designed with a highly optimized database schema, managing real-time booking availability, relational user associations, and robust transaction concurrency.",
    tech: [
      "Relational DB",
      "SQL / State Management",
      "JavaScript",
      "Data Integrity",
    ],
    icons: ["mysql", "sqlite", "js", "git"],
    live: "https://github.com/jomwan/golf-bookr",
    github: "https://github.com/jomwan/golf-bookr",
    image: "/projects/golf_preview.png",
    metric: "Relational Schema",
    metrics: [
      { label: "Database Design", value: "Relational" },
      { label: "Concurrency Control", value: "Transaction-safe" },
      { label: "Search Optimization", value: "Indexed Querying" },
      { label: "State Synchronization", value: "Real-time" },
    ],
    icon: <Database size={16} />,
    featured: true,
    tags: ["Database Design", "Data Systems"],
    architecture: [
      {
        title: "Relational Database Schema",
        desc: "Designed structured tables with primary/foreign key relationships and appropriate constraints to model course inventory, users, and bookings.",
        type: "database",
      },
      {
        title: "Transaction Concurrency",
        desc: "Implemented atomic slot validation logic to prevent race conditions and dual-bookings during high-traffic booking windows.",
        type: "pipeline",
      },
    ],
  },
  {
    id: "tiktok",
    title: "TikTok ABM: Agent-Based Data Simulator",
    desc: "A simulation framework built in Python to model and analyze user interactions, content recommendation algorithms, and viral network dynamics on the TikTok platform.",
    tech: ["Python", "Pandas", "NetworkX", "Matplotlib"],
    icons: ["py", "pandas", "matplotlib"],
    live: "https://github.com/jomwan/TikTok_ABM",
    github: "https://github.com/jomwan/TikTok_ABM",
    image: "/projects/llm.png",
    metric: "Network ABM Modeling",
    metrics: [
      { label: "Modeling Paradigm", value: "Agent-Based" },
      { label: "Data Structure", value: "Network Graph" },
      { label: "Data Pipeline", value: "Pandas" },
      { label: "Simulation Speed", value: "Optimized" },
    ],
    icon: <Cpu size={16} />,
    featured: false,
    tags: ["Data Modeling", "Simulation"],
    architecture: [
      {
        title: "Agent-Based Engine",
        desc: "Constructed dynamic behavioral state machines for individual user agents to simulate content consumption and sharing patterns.",
        type: "model",
      },
      {
        title: "Network Graph Analysis",
        desc: "Analyzed network clustering, information cascades, and virality thresholds using directed graph structures in NetworkX.",
        type: "analytics",
      },
    ],
  },
  {
    id: "hdfs",
    title: "HDFS: Distributed Storage Explorer",
    desc: "An interactive web framework integration designed to visualize, manage, and interact with HDFS components, simulating distributed data operations.",
    tech: [
      "Distributed Systems",
      "JSON Replication",
      "JavaScript",
      "Storage Simulation",
    ],
    icons: ["html", "css", "js"],
    live: "https://github.com/jomwan/HDFS",
    github: "https://github.com/jomwan/HDFS",
    image: "/projects/etl.png",
    metric: "Distributed Storage Hub",
    metrics: [
      { label: "Storage Architecture", value: "Distributed" },
      { label: "Simulation State", value: "Multi-Node" },
      { label: "Replication Factor", value: "3x Simulated" },
      { label: "Data Visualizer", value: "Real-time Node" },
    ],
    icon: <Database size={16} />,
    featured: false,
    tags: ["Data Engineering", "Distributed Systems"],
    architecture: [
      {
        title: "Distributed Replication Model",
        desc: "Simulated HDFS chunk division, block replication across multiple DataNodes, and automatic failover handling mechanisms.",
        type: "storage",
      },
      {
        title: "Analytical Operations Panel",
        desc: "Created a visual simulation mapping client read/write operations to Active/Standby NameNodes and corresponding DataNode maps.",
        type: "database",
      },
    ],
  },
  {
    id: "fraud",
    title: "Fraud-Detection: Transaction Anomaly Classifier",
    desc: "A machine learning pipeline built with Python to detect anomalies and identify fraudulent financial transactions with high precision.",
    tech: ["Python", "Scikit-Learn", "Pandas", "Feature Engineering"],
    icons: ["py", "sklearn", "pandas"],
    live: "https://github.com/jomwan/Fraud-Detection",
    github: "https://github.com/jomwan/Fraud-Detection",
    image: "/projects/fraud.png",
    metric: "High-Precision Pipeline",
    metrics: [
      { label: "Target Metric", value: "F1-Score / Precision" },
      { label: "Data Pipeline", value: "Feature Scaled" },
      { label: "Classification", value: "Supervised ML" },
      { label: "Model Type", value: "Anomaly Ensemble" },
    ],
    icon: <ShieldCheck size={16} />,
    featured: false,
    tags: ["Machine Learning", "Data Science"],
    architecture: [
      {
        title: "ML Training Pipeline",
        desc: "Constructed complete data pipelines from raw financial ingestion to feature engineering, SMOTE oversampling, and scaling.",
        type: "pipeline",
      },
      {
        title: "Anomaly Ensemble",
        desc: "Developed and tuned Isolation Forest and Random Forest classifiers to maximize precision and recall under extreme class imbalance.",
        type: "model",
      },
    ],
  },
  {
    id: "databricks-fraud",
    title: "Databricks-Fraud: Distributed Transaction Anomaly Pipeline",
    desc: "A cloud-native, distributed fraud detection system engineered on Databricks. Implements a Medallion Lakehouse architecture using Spark Structured Streaming and Delta Lake, featuring automated model tracking and lifecycle management through MLflow.",
    tech: [
      "Databricks",
      "Apache Spark",
      "Delta Lake",
      "MLflow",
      "PySpark",
      "Machine Learning",
    ],
    icons: ["py", "spark", "databricks", "git"],
    live: "https://github.com/jomwan/databrick-fraud-detection",
    github: "https://github.com/jomwan/databrick-fraud-detection",
    image: "/projects/databricks_preview.png",
    metric: "Databricks Medallion Hub",
    metrics: [
      { label: "Infrastructure", value: "Databricks Cloud" },
      { label: "Storage Layout", value: "Delta Lake (Medallion)" },
      { label: "ML Lifecycle", value: "MLflow Registry" },
      { label: "Engine", value: "PySpark Streaming" },
    ],
    icon: <ShieldCheck size={16} />,
    featured: false,
    tags: ["Cloud Data Lake", "Data Engineering", "Machine Learning"],
    architecture: [
      {
        title: "Medallion Lakehouse Structure",
        desc: "Ingests raw JSON transactions into Bronze Delta tables, runs validations and joins to form Silver cleaned tables, and aggregates fraud KPI dimensions into Gold analytics tables.",
        type: "pipeline",
      },
      {
        title: "Distributed MLflow Pipeline",
        desc: "Uses PySpark for parallel feature preprocessing and model training, logging metrics and registering the champion model inside the Databricks MLflow workspace.",
        type: "model",
      },
    ],
  },
];

/* Metadata shared with /projects/[id] case-study pages */
export interface ProjectBrandMeta {
  shortTitle: string;
  accent: string;
  posterInk: string;
  posterSlogan: string;
  layout: "top-band" | "left-band" | "overlay";
  year: string;
  category: "systems" | "data" | "ai";
  hasSandbox: boolean;
}

export const VORTEX_META: Record<string, ProjectBrandMeta> = {
  intranet: {
    shortTitle: "School Intranet ERP",
    accent: "#2563EB",
    posterInk: "#FFFFFF",
    posterSlogan: "Multi-tenant academic ERP",
    layout: "top-band",
    year: "2026",
    category: "systems",
    hasSandbox: false,
  },
  auravision: {
    shortTitle: "AuraVision (SmartAV)",
    accent: "#2563EB",
    posterInk: "#FFFFFF",
    posterSlogan: "Spatial AI built for sight",
    layout: "top-band",
    year: "2026",
    category: "ai",
    hasSandbox: true,
  },
  golf: {
    shortTitle: "golf-bookr",
    accent: "#C26D1F",
    posterInk: "#FFFFFF",
    posterSlogan: "Relational booking engine",
    layout: "left-band",
    year: "2026",
    category: "systems",
    hasSandbox: true,
  },
  tiktok: {
    shortTitle: "TikTok ABM",
    accent: "#C26D1F",
    posterInk: "#FFFFFF",
    posterSlogan: "Agent-based viral graph",
    layout: "left-band",
    year: "2025",
    category: "ai",
    hasSandbox: true,
  },
  hdfs: {
    shortTitle: "HDFS Explorer",
    accent: "#2563EB",
    posterInk: "#FFFFFF",
    posterSlogan: "3x distributed replication",
    layout: "overlay",
    year: "2025",
    category: "systems",
    hasSandbox: true,
  },
  fraud: {
    shortTitle: "Fraud Classifier",
    accent: "#2563EB",
    posterInk: "#FFFFFF",
    posterSlogan: "Transaction anomaly ML",
    layout: "top-band",
    year: "2025",
    category: "data",
    hasSandbox: true,
  },
  "databricks-fraud": {
    shortTitle: "Databricks Lakehouse",
    accent: "#C26D1F",
    posterInk: "#FFFFFF",
    posterSlogan: "Medallion streaming pipeline",
    layout: "top-band",
    year: "2026",
    category: "data",
    hasSandbox: true,
  },
};

type FilterKey = "all" | "systems" | "data" | "ai";
type ProjectSpecId = keyof typeof VORTEX_META &
  ("intranet" | "auravision" | "golf" | "tiktok" | "hdfs" | "fraud" | "databricks-fraud");

export default function Projects() {
  const { t } = useLanguage();
  const l = t.ui.ledger;
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: l.filters.all },
    { key: "systems", label: l.filters.systems },
    { key: "data", label: l.filters.data },
    { key: "ai", label: l.filters.ai },
  ];

  const enriched = useMemo(() => {
    return projects.map((proj, idx) => {
      const pid = proj.id as ProjectSpecId;
      const meta = VORTEX_META[proj.id];
      const spec = t.ui.projectSpecs[pid];
      return {
        ...proj,
        indexStr: String(idx + 1).padStart(2, "0"),
        title: t.projects.items[idx]?.title || proj.title,
        desc: t.projects.items[idx]?.desc || proj.desc,
        shortTitle: l.shortTitles[pid] || meta.shortTitle,
        focusLabel: l.focusLabels[pid] || proj.metric,
        primaryTag: spec?.tag || proj.tags[0],
        metrics: spec?.metrics || proj.metrics,
        meta,
      };
    });
  }, [t.projects.items, t.ui.projectSpecs, l.shortTitles, l.focusLabels]);

  const filtered = useMemo(() => {
    if (filter === "all") return enriched;
    return enriched.filter((p) => p.meta.category === filter);
  }, [enriched, filter]);

  const active =
    filtered.find((p) => p.id === selectedId) || filtered[0] || enriched[0];

  const isInternalLive = active.live === "/internship";

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-background/30 border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div className="space-y-2">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
              {l.eyebrow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground">
              {l.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {filters.map((f) => {
              const isSelected = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    setFilter(f.key);
                    const first =
                      f.key === "all"
                        ? enriched[0]
                        : enriched.find((p) => p.meta.category === f.key);
                    if (first) setSelectedId(first.id);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-fg border-primary"
                      : "bg-surface text-muted border-border hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Ledger + Sticky Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-2">
          {/* Left 7 Cols: Crisp Table Rows */}
          <div className="lg:col-span-7">
            <div className="hidden sm:grid grid-cols-12 gap-3 py-3 border-b border-border font-mono-tech text-[10px] uppercase tracking-[0.1em] text-subtle">
              <div className="col-span-1">{l.colNo}</div>
              <div className="col-span-5">{l.colSystem}</div>
              <div className="col-span-4">{l.colFocus}</div>
              <div className="col-span-2 text-right">{l.colYear}</div>
            </div>

            <div className="divide-y divide-border border-b border-border">
              {filtered.map((item, rowIdx) => {
                const isActive = item.id === active.id;
                return (
                  <ScrollCardReveal key={item.id} index={rowIdx} y={14}>
                    <div
                      onMouseEnter={() => setSelectedId(item.id)}
                      onClick={() => setSelectedId(item.id)}
                      className={`relative group grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-3 py-4 sm:py-5 px-3 -mx-3 rounded-md transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-accent-soft"
                          : "hover:bg-background-alt/70 hover:translate-x-1"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="ledger-active-bar"
                          transition={{ type: "spring", stiffness: 320, damping: 32 }}
                          className="hidden sm:block absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-accent"
                        />
                      )}
                      <div className="sm:col-span-1 font-mono-tech text-xs text-subtle pt-0.5 pl-1">
                        {item.indexStr}
                      </div>

                      <div className="sm:col-span-5 space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-display font-bold text-[15px] tracking-[-0.015em] transition-colors ${
                              isActive ? "text-accent" : "text-foreground"
                            }`}
                          >
                            {item.shortTitle}
                          </span>
                          {item.meta.hasSandbox && (
                            <span className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-secondary-soft text-secondary">
                              {l.sandboxBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted line-clamp-1 sm:hidden">
                          {item.focusLabel}
                        </p>
                      </div>

                      <div className="sm:col-span-4 text-xs text-muted flex items-center">
                        <span>{item.focusLabel}</span>
                      </div>

                      <div className="sm:col-span-2 flex sm:justify-end items-center gap-2 font-mono-tech text-xs text-subtle">
                        <span>{item.meta.year}</span>
                        <Link
                          href={`/projects/${item.id}`}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${item.shortTitle}`}
                          className="text-muted hover:text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </ScrollCardReveal>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Live Inspector Panel */}
          <div className="lg:col-span-5 lg:pt-6">
            <SpotlightSurface className="lg:sticky lg:top-20 bg-surface backdrop-blur-[5px] border border-border rounded-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link
                    href={`/projects/${active.id}`}
                    className="block relative aspect-[16/10] bg-background-alt border-b border-border overflow-hidden group"
                  >
                    <Image
                      src={active.image}
                      alt={active.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] text-subtle">
                      <span>
                        {l.colNo} {active.indexStr} · {active.meta.year}
                      </span>
                      <span className="text-accent font-medium">
                        {active.primaryTag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-foreground leading-snug">
                      {active.title}
                    </h3>

                    <p className="text-sm text-muted leading-relaxed line-clamp-3">
                      {active.desc}
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 py-3 border-y border-border text-xs">
                      {active.metrics?.slice(0, 4).map((m) => (
                        <div key={m.label}>
                          <div className="text-[11px] text-subtle">
                            {m.label}
                          </div>
                          <div className="font-mono-tech font-medium text-foreground truncate">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {active.tech.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-background-alt text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href={`/projects/${active.id}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-primary text-primary-fg text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <span>{l.readCaseStudy}</span>
                        <ArrowUpRight size={13} />
                      </Link>

                      {active.meta.hasSandbox ? (
                        <Link
                          href={`/projects/${active.id}/demo`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border-strong bg-surface hover:bg-background-alt text-xs font-semibold text-foreground transition-colors"
                        >
                          <Play size={11} />
                          <span>{l.liveSandbox}</span>
                        </Link>
                      ) : isInternalLive ? (
                        <Link
                          href="/internship"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border-strong bg-surface hover:bg-background-alt text-xs font-semibold text-foreground transition-colors"
                        >
                          <span>{l.coopLogbook}</span>
                          <ArrowUpRight size={12} />
                        </Link>
                      ) : null}

                      {active.github && (
                        <a
                          href={active.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={l.codeBtn}
                          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-xs text-muted hover:text-foreground transition-colors ml-auto"
                        >
                          <Code size={14} />
                          <span>{l.codeBtn}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
