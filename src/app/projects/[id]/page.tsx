"use client";

import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { projects, VORTEX_META } from "@/components/Projects";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Play, Code } from "lucide-react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/EditorialMotion";

export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useLanguage();
  const cs = t.ui.caseStudy;
  const id = params?.id as string;

  const rawProject = projects.find((p) => p.id === id);
  if (!rawProject) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center space-y-3">
          <h1 className="font-display text-2xl font-bold">{cs.notFound}</h1>
          <Link href="/" className="text-sm text-accent hover:underline">
            {cs.returnHome}
          </Link>
        </div>
      </div>
    );
  }

  const projectIdx = projects.findIndex((p) => p.id === id);
  const specId = rawProject.id as keyof typeof t.ui.projectSpecs;
  const localizedSpec = t.ui.projectSpecs[specId];
  const meta = VORTEX_META[rawProject.id] || {
    shortTitle: rawProject.title,
    accent: "#2563EB",
    posterInk: "#FFFFFF",
    posterSlogan: rawProject.metric,
    layout: "top-band" as const,
    year: "2026",
    category: "systems" as const,
    hasSandbox: false,
  };

  const project = {
    ...rawProject,
    indexStr: String(projectIdx + 1).padStart(2, "0"),
    title: t.projects.items[projectIdx]?.title || rawProject.title,
    desc: t.projects.items[projectIdx]?.desc || rawProject.desc,
    metrics: localizedSpec?.metrics || rawProject.metrics,
    architecture: localizedSpec?.architecture || rawProject.architecture,
    techDeepDive: t.projects.items[projectIdx]?.techDeepDive,
    roadmap: t.projects.items[projectIdx]?.roadmap,
  };

  const hasLiveLink = project.live && project.live !== "#";
  const hasGithubLink = project.github && project.github !== "#";
  const isInternalLive = project.live === "/internship";

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <div className="max-w-[1160px] w-full mx-auto px-5 sm:px-8 pt-10 pb-24 flex-grow">
        {/* Back Row */}
        <div className="flex items-center justify-between gap-4 pb-8 border-b border-border mb-10">
          <button
            type="button"
            onClick={() => router.push("/#projects")}
            className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-foreground transition-colors cursor-pointer group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>{cs.backToLedger}</span>
          </button>

          <span className="font-mono-tech text-xs text-subtle tabular-nums">
            {t.ui.ledger.colNo}{" "}
            <strong className="text-foreground">{project.indexStr}</strong> /{" "}
            {String(projects.length).padStart(2, "0")} · {meta.year}
          </span>
        </div>

        {/* Title & Actions */}
        <div className="space-y-5 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech text-[11px] px-2.5 py-1 rounded border border-border bg-surface text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.032em] leading-[1.06] text-foreground max-w-4xl">
            {project.title}
          </h1>

          <p className="text-muted text-base sm:text-[17px] leading-[1.72] max-w-3xl">
            {project.desc}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {hasLiveLink && (
              <Link
                href={
                  isInternalLive ? "/internship" : `/projects/${project.id}/demo`
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent text-white text-xs sm:text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                <Play size={12} fill="currentColor" />
                <span>
                  {isInternalLive ? cs.openCoop : cs.launchSandbox}
                </span>
                <ArrowUpRight size={14} />
              </Link>
            )}
            {hasGithubLink && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border-strong bg-surface hover:bg-background-alt text-xs sm:text-[13px] font-semibold text-foreground transition-colors"
              >
                <Code size={14} />
                <span>{cs.sourceCode}</span>
                <ArrowUpRight size={13} className="text-muted" />
              </a>
            )}
          </div>
        </div>

        {/* Crisp Framed Preview */}
        <FadeIn className="mb-10">
          <div className="rounded-lg overflow-hidden border border-border-strong bg-surface p-2">
            <div className="relative aspect-[16/9] rounded-md overflow-hidden bg-background-alt">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1200px) 100vw, 1120px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </FadeIn>

        {/* Ruled Spec Strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border mb-14 bg-surface">
          {project.metrics?.map((m, i) => (
            <div key={`${m.label}-${i}`} className="p-5">
              <dt className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-subtle mb-1">
                {m.label}
              </dt>
              <dd className="font-display text-base font-bold text-foreground">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* System Architecture */}
        {project.architecture && (
          <div className="mb-14 space-y-5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-accent">
              {cs.architecture}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.architecture.map((arch, idx) => (
                <div
                  key={idx}
                  className="bg-surface border border-border rounded-lg p-6 space-y-2"
                >
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-secondary font-medium">
                    {arch.type}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {arch.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {arch.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Decisions & Roadmap */}
        {project.techDeepDive && project.roadmap && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                {t.projects.techDecisions}
              </h2>

              <div className="divide-y divide-border border-y border-border bg-surface">
                {project.techDeepDive.map(
                  (
                    item: { tech: string; how: string; why: string },
                    idx: number
                  ) => (
                    <div key={idx} className="p-6 space-y-2.5">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-xs text-accent font-semibold">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-lg font-bold text-foreground">
                          {item.tech}
                        </h3>
                      </div>

                      <p className="text-sm text-muted leading-relaxed">
                        {item.how}
                      </p>

                      <p className="font-serif-editorial italic text-lg text-foreground/90 leading-snug pt-1">
                        {item.why}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                {t.projects.futureRoadmap}
              </h2>

              <div className="bg-surface border border-border rounded-lg p-6 divide-y divide-border">
                {project.roadmap.map((step: string, idx: number) => (
                  <div
                    key={idx}
                    className="py-3.5 first:pt-0 last:pb-0 flex gap-3"
                  >
                    <span className="font-mono-tech text-xs text-secondary font-semibold shrink-0 pt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-muted leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sandbox Disclaimer */}
        {hasLiveLink && t.projects.disclaimer && (
          <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
            <div>
              <h3 className="font-display text-sm font-bold text-foreground">
                {t.projects.disclaimer.title}
              </h3>
              <p className="text-xs text-muted mt-0.5">
                {t.projects.disclaimer.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-border text-xs text-muted leading-relaxed">
              <div>
                <div className="font-semibold text-foreground mb-1">
                  {t.projects.disclaimer.scopeTitle}
                </div>
                <p>{t.projects.disclaimer.scopeDesc}</p>
              </div>
              <div>
                <div className="font-semibold text-foreground mb-1">
                  {t.projects.disclaimer.privacyTitle}
                </div>
                <p>{t.projects.disclaimer.privacyDesc}</p>
              </div>
              <div>
                <div className="font-semibold text-foreground mb-1">
                  {t.projects.disclaimer.nonCommercialTitle}
                </div>
                <p>{t.projects.disclaimer.nonCommercialDesc}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
