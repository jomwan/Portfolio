"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import {
  MaskedTextReveal,
  ScrollDriftHeading,
  ScrollCardReveal,
} from "@/components/motion/EditorialMotion";

const CAPABILITY_INDEX = [
  {
    code: "A",
    accent: "#2563EB",
    domain: "Data Engineering & Pipelines",
    summary:
      "Batch and streaming ingestion, Medallion Lakehouse layouts, ETL orchestration, and distributed replication.",
    tools: [
      "Python",
      "Apache Spark",
      "PySpark",
      "Delta Lake",
      "Apache Kafka",
      "Pandas",
      "MLflow",
    ],
    proof: [
      { label: "Databricks Lakehouse", href: "/projects/databricks-fraud" },
      { label: "HDFS Explorer", href: "/projects/hdfs" },
    ],
  },
  {
    code: "B",
    accent: "#C26D1F",
    domain: "Databases & Multi-Tenant Architecture",
    summary:
      "Normalized relational modeling, row-level tenant isolation, non-blocking async drivers, and concurrency control.",
    tools: [
      "PostgreSQL (asyncpg)",
      "Async SQLAlchemy 2.0",
      "Alembic",
      "MySQL",
      "SQLite",
      "ChromaDB",
    ],
    proof: [
      { label: "School Intranet ERP", href: "/projects/intranet" },
      { label: "golf-bookr", href: "/projects/golf" },
    ],
  },
  {
    code: "C",
    accent: "#2563EB",
    domain: "Backend APIs & Web Interfaces",
    summary:
      "Typed REST services, bilingual localization, webhook automation, and calm interactive front-end engineering.",
    tools: [
      "FastAPI",
      "Astral uv",
      "TypeScript",
      "Next.js",
      "React",
      "Docker",
      "Tailwind CSS",
    ],
    proof: [
      { label: "School Intranet ERP", href: "/projects/intranet" },
      { label: "16-Week Co-op Logbook", href: "/internship" },
    ],
  },
  {
    code: "D",
    accent: "#C26D1F",
    domain: "Machine Learning, Vision & ABM",
    summary:
      "Imbalanced classification ensembles, retrieval-augmented generation, real-time object segmentation, and graph simulation.",
    tools: [
      "Scikit-Learn",
      "PyTorch",
      "LlamaIndex (RAG)",
      "YOLOE-26N-seg",
      "NetworkX",
      "Matplotlib",
    ],
    proof: [
      { label: "AuraVision (SmartAV)", href: "/projects/auravision" },
      { label: "Fraud Classifier", href: "/projects/fraud" },
      { label: "TikTok ABM", href: "/projects/tiktok" },
    ],
  },
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-background/72 backdrop-blur-[2px] border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-border">
          <div className="space-y-2">
            <ScrollDriftHeading direction="right" distance={18}>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
                {t.skills.section}
              </div>
            </ScrollDriftHeading>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground">
              <MaskedTextReveal lines={["Stack tied to shipped work"]} />
            </h2>
          </div>
          <p className="text-sm text-muted max-w-md md:text-right">
            Every skill below links directly to the project where it was designed, tested, and shipped.
          </p>
        </div>

        {/* Clean Two-Column Capability Index (No logo soup marquee) */}
        <div className="divide-y divide-border border-b border-border">
          {CAPABILITY_INDEX.map((row, idx) => (
            <ScrollCardReveal key={row.code} index={idx} y={18}>
              <div className="group py-8 px-3 -mx-3 rounded-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-colors duration-200 hover:bg-surface/75">
                <div className="lg:col-span-4 flex items-baseline gap-3">
                  <span
                    style={{ color: row.accent }}
                    className="font-mono-tech text-xs font-semibold shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    {row.code}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">
                      {row.domain}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {row.summary}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-wrap gap-1.5 lg:pt-0.5">
                  {row.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono-tech text-xs px-2.5 py-1 rounded border border-border bg-surface text-foreground transition-all duration-200 hover:border-accent hover:-translate-y-0.5"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="lg:col-span-3 flex flex-col gap-1.5 lg:items-end lg:pt-0.5">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-subtle">
                    Used in
                  </span>
                  <div className="flex flex-wrap lg:flex-col lg:items-end gap-x-4 gap-y-1">
                    {row.proof.map((p) => (
                      <Link
                        key={p.label}
                        href={p.href}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        <span>{p.label}</span>
                        <ArrowUpRight size={12} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollCardReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
