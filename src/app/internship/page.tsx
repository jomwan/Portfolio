"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Lock,
  ChevronDown,
  ChevronUp,
  FileText,
  Check,
  Info,
  Building,
  Calendar,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  MaskedTextReveal,
  NumberTicker,
} from "@/components/motion/EditorialMotion";

export default function InternshipPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [expandedWeek, setExpandedWeek] = useState<string | null>("week-6");
  const [filter, setFilter] = useState<"all" | "completed" | "upcoming">("all");
  const [showAccreditationModal, setShowAccreditationModal] = useState(false);

  const techStack = [
    "FastAPI",
    "Async SQLAlchemy 2.0",
    "asyncpg",
    "PostgreSQL",
    "Next.js",
    "Astral uv",
    "Alembic",
    "Telegram Bot API",
    "Viber Bot API",
    "Docker",
    "Pytest",
    "Tailwind CSS",
  ];

  const weeksList = t.internship.weeks || [];

  const filteredWeeks = weeksList.filter((week) => {
    if (filter === "completed")
      return week.status === "Completed" || week.status === "In Progress";
    if (filter === "upcoming") return week.status === "Upcoming";
    return true;
  });

  const toggleWeek = (id: string) => {
    setExpandedWeek((prev) => (prev === id ? null : id));
  };

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <div className="max-w-[1240px] w-full mx-auto px-5 sm:px-9 pt-28 pb-24 flex-grow">
        {/* Top Action Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full frosted-pill text-xs font-semibold text-foreground hover:scale-[1.02] transition-transform cursor-pointer group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>{t.internship.back}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAccreditationModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full frosted-pill text-xs font-semibold text-foreground hover:bg-surface-elevated transition-colors cursor-pointer"
          >
            <Info size={13} className="text-[#1C9B52]" />
            <span>{t.ui.coopExtra.accreditedBtn}</span>
          </button>
        </div>

        {/* Header */}
        <div className="mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full frosted-pill text-xs font-semibold text-muted">
            <span className="w-2 h-2 rounded-full bg-[#1C9B52]" />
            <span>{t.internship.tag}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.038em] leading-[1.02] text-foreground">
            <MaskedTextReveal
              lines={[
                <span
                  key="int-title"
                  dangerouslySetInnerHTML={{ __html: t.internship.title }}
                />,
              ]}
            />
          </h1>

          <p className="text-muted text-base sm:text-lg leading-[1.7] max-w-2xl">
            {t.internship.subtitle}
          </p>
        </div>

        {/* Warm Editorial Progress Card */}
        <div className="editorial-card rounded-3xl p-6 sm:p-8 mb-12 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C9B52]/12 text-[#1C9B52] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#1C9B52]" />
                {t.internship.statusBadge}
              </span>
              <span className="text-muted hidden sm:inline">
                · {t.internship.university}
              </span>
            </div>

            <div className="font-bold text-foreground">
              {t.internship.metrics.accumulatedHours} /{" "}
              {t.internship.metrics.targetHours} {t.ui.coopExtra.hrsUnit} (
              <span className="text-[#1C9B52]">
                {t.internship.metrics.progressPercent}
              </span>
              )
            </div>
          </div>

          <div className="w-full h-2.5 bg-background rounded-full overflow-hidden border border-border">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: t.internship.metrics.progressPercent }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="h-full bg-[#1C9B52] rounded-full"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-background border border-border">
              <div className="text-xs text-muted mb-1">
                {t.internship.metrics.hoursLabel}
              </div>
              <div className="font-display text-2xl font-extrabold text-foreground tabular-nums">
                <NumberTicker
                  value={Number(t.internship.metrics.accumulatedHours) || 240}
                />{" "}
                <span className="text-xs font-normal text-muted">
                  {t.ui.coopExtra.hrsUnit}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-background border border-border">
              <div className="text-xs text-muted mb-1">
                {t.internship.metrics.weeksLabel}
              </div>
              <div className="font-display text-2xl font-extrabold text-foreground tabular-nums">
                <NumberTicker
                  value={Number(t.internship.metrics.completedWeeks) || 6}
                />{" "}
                <span className="text-xs font-normal text-muted">
                  / {t.internship.metrics.totalWeeks}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-background border border-border">
              <div className="text-xs text-muted mb-1">
                {t.internship.metrics.targetLabel}
              </div>
              <div className="font-display text-2xl font-extrabold text-foreground tabular-nums">
                {t.internship.metrics.targetHours}{" "}
                <span className="text-xs font-normal text-muted">
                  {t.ui.coopExtra.minUnit}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-background border border-border">
              <div className="text-xs text-muted mb-1">
                {t.internship.metrics.paceLabel}
              </div>
              <div className="font-display text-2xl font-extrabold text-foreground tabular-nums">
                40{" "}
                <span className="text-xs font-normal text-muted">
                  {t.ui.coopExtra.paceUnit}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Placement Card */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="editorial-card rounded-3xl p-6 space-y-4">
              <div>
                <div className="text-xs font-semibold text-accent mb-1">
                  {t.internship.curriculum}
                </div>
                <h2 className="font-display text-xl font-extrabold text-foreground">
                  {t.internship.role}
                </h2>
              </div>

              <div className="space-y-3 pt-4 border-t border-border text-xs text-muted">
                <div className="flex items-start gap-2.5">
                  <Building size={15} className="text-foreground shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-foreground">
                      {t.internship.company}
                    </div>
                    <div className="text-[11px] text-subtle">
                      {t.internship.regNumber}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar size={14} className="text-foreground shrink-0" />
                  <span>{t.internship.duration}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={14} className="text-foreground shrink-0" />
                  <span>{t.internship.location}</span>
                </div>
              </div>
            </div>

            <div className="editorial-card rounded-3xl p-6 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#1C9B52] mb-1">
                  {t.internship.projectLabel}
                </div>
                <h3 className="font-display text-base font-extrabold text-foreground leading-snug">
                  {t.internship.projectTitle}
                </h3>
              </div>

              <p className="text-xs text-muted leading-relaxed">
                {t.internship.overviewDesc}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-background border border-border text-[11px] font-medium text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Weekly Logbook */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h2 className="font-display text-lg font-extrabold text-foreground">
                  {t.internship.weeksTitle}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {t.internship.weeksSubtitle}
                </p>
              </div>

              {/* Segmented Filter Pill */}
              <div className="inline-flex p-1 rounded-full frosted-pill self-start sm:self-auto">
                {(
                  [
                    { key: "all", label: t.internship.filterAll },
                    { key: "completed", label: t.internship.filterCompleted },
                    { key: "upcoming", label: t.internship.filterUpcoming },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setFilter(tab.key)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer",
                        active
                          ? "bg-primary text-primary-fg"
                          : "text-muted hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3.5">
              {filteredWeeks.map((week) => {
                const isExpanded = expandedWeek === week.id;
                const isCompleted = week.status === "Completed";
                const isUpcoming = week.status === "Upcoming";

                return (
                  <div
                    key={week.id}
                    className={cn(
                      "editorial-card rounded-3xl overflow-hidden transition-all",
                      isUpcoming && "opacity-60"
                    )}
                  >
                    <div
                      onClick={() => !isUpcoming && toggleWeek(week.id)}
                      className={cn(
                        "p-5 sm:p-6",
                        !isUpcoming ? "cursor-pointer" : "cursor-default"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-muted">
                        <span className="font-medium">{week.date}</span>
                        <div className="flex items-center gap-2.5">
                          <span>{week.hours}</span>
                          <span
                            className={cn(
                              "px-2.5 py-0.5 rounded-full text-[11px] font-bold",
                              isCompleted
                                ? "bg-[#1C9B52]/12 text-[#1C9B52]"
                                : "bg-background border border-border text-muted"
                            )}
                          >
                            {isCompleted
                              ? t.internship.statusCompleted
                              : isUpcoming
                              ? t.internship.statusUpcoming
                              : t.internship.statusInProgress}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-base sm:text-lg font-extrabold text-foreground leading-snug">
                          {week.title}
                        </h3>
                        {!isUpcoming ? (
                          <span className="text-muted shrink-0 pt-0.5">
                            {isExpanded ? (
                              <ChevronUp size={18} />
                            ) : (
                              <ChevronDown size={18} />
                            )}
                          </span>
                        ) : (
                          <Lock size={14} className="text-subtle shrink-0 pt-1" />
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-muted leading-relaxed mt-2">
                        {week.summary}
                      </p>
                    </div>

                    <AnimatePresence>
                      {isExpanded && !isUpcoming && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="px-5 sm:px-6 pb-6 pt-4 border-t border-border bg-background/60 space-y-5 overflow-hidden"
                        >
                          {week.tasks && week.tasks.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-xs font-bold text-foreground">
                                {t.internship.tasksTitle}
                              </div>
                              <ul className="space-y-2">
                                {week.tasks.map((task, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-muted leading-relaxed"
                                  >
                                    <Check
                                      size={14}
                                      className="text-[#1C9B52] mt-0.5 shrink-0"
                                    />
                                    <span>{task}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {week.concepts && week.concepts.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-xs font-bold text-foreground">
                                {t.internship.conceptsTitle}
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {week.concepts.map((concept, idx) => (
                                  <span
                                    key={idx}
                                    className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-foreground"
                                  >
                                    {concept}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {week.problems && week.problems.length > 0 && (
                            <div className="space-y-2.5">
                              <div className="text-xs font-bold text-foreground">
                                {t.internship.problemsTitle}
                              </div>
                              <div className="space-y-2.5">
                                {week.problems.map((prob, idx) => (
                                  <div
                                    key={idx}
                                    className="p-4 rounded-2xl border border-border bg-surface text-xs space-y-2"
                                  >
                                    <div>
                                      <span className="font-bold text-accent block mb-0.5">
                                        {t.internship.problemLabel} #{idx + 1}
                                      </span>
                                      <p className="text-foreground font-medium leading-relaxed">
                                        {prob.problem}
                                      </p>
                                    </div>
                                    <div className="pt-2 border-t border-border">
                                      <span className="font-bold text-[#1C9B52] block mb-0.5">
                                        {t.internship.solutionLabel}
                                      </span>
                                      <p className="text-muted leading-relaxed">
                                        {prob.solution}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                            <span className="font-semibold">
                              {week.cumulativeHours}
                            </span>
                            {week.weekNum <= 6 && (
                              <a
                                href={`/reports/ICTCE04%20Week-${week.weekNum}%20Progress%20Report_Sai%20Swam%20Wan%20Hline.pdf`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-fg font-semibold"
                              >
                                <FileText size={12} />
                                <span>{t.ui.coopExtra.downloadPdf}</span>
                                <ArrowUpRight size={12} />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Accreditation Modal */}
      <AnimatePresence>
        {showAccreditationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAccreditationModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md editorial-card p-7 rounded-3xl space-y-5"
            >
              <div>
                <div className="text-xs font-bold text-[#1C9B52] mb-1">
                  {t.ui.coopExtra.guidelinesTag}
                </div>
                <h3 className="font-display text-xl font-extrabold text-foreground">
                  {t.internship.accreditationModalTitle}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {t.internship.accreditationModalDesc}
              </p>

              <div className="p-4 rounded-2xl bg-background border border-border space-y-1.5 text-xs text-muted">
                <div>
                  <strong className="text-foreground">
                    {t.ui.coopExtra.studentLabel}
                  </strong>{" "}
                  Sai Swam Wan Hline (Jom)
                </div>
                <div>
                  <strong className="text-foreground">
                    {t.ui.coopExtra.programLabel}
                  </strong>{" "}
                  {t.ui.coopExtra.programValue}
                </div>
                <div>
                  <strong className="text-foreground">
                    {t.ui.coopExtra.employerLabel}
                  </strong>{" "}
                  {t.internship.company}
                </div>
                <div>
                  <strong className="text-foreground">
                    {t.ui.coopExtra.requirementLabel}
                  </strong>{" "}
                  {t.ui.coopExtra.requirementValue}
                </div>
                <div>
                  <strong className="text-foreground">
                    {t.ui.coopExtra.loggedLabel}
                  </strong>{" "}
                  {t.ui.coopExtra.loggedValue}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAccreditationModal(false)}
                className="w-full py-3 rounded-full bg-primary text-primary-fg text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
              >
                {t.internship.closeModal}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
