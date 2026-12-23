"use client";

import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { projects } from "@/components/Projects";
import dynamic from "next/dynamic";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Suspense, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AuraVisionSimulator = dynamic(
  () => import("@/components/simulators/AuraVisionSimulator"),
  {
    ssr: false,
    loading: () => (
      <SimulatorLoader name="AuraVision Spatial Perception Simulation" />
    ),
  }
);

const GolfSimulator = dynamic(
  () => import("@/components/simulators/GolfSimulator"),
  {
    ssr: false,
    loading: () => <SimulatorLoader name="Reservation Engine Simulation" />,
  }
);

const TikTokSimulator = dynamic(
  () => import("@/components/simulators/TikTokSimulator"),
  {
    ssr: false,
    loading: () => <SimulatorLoader name="TikTok ABM Network Simulation" />,
  }
);

const HDFSSimulator = dynamic(
  () => import("@/components/simulators/HDFSSimulator"),
  {
    ssr: false,
    loading: () => (
      <SimulatorLoader name="Distributed HDFS Replication Simulation" />
    ),
  }
);

const FraudSimulator = dynamic(
  () => import("@/components/simulators/FraudSimulator"),
  {
    ssr: false,
    loading: () => (
      <SimulatorLoader name="Transaction Anomaly ML Pipeline Simulation" />
    ),
  }
);

function SimulatorLoader({ name }: { name: string }) {
  const { t } = useLanguage();
  return (
    <div className="flex-grow flex flex-col items-center justify-center bg-background text-foreground space-y-4">
      <div className="w-8 h-8 rounded-full border-2 border-border-strong border-t-foreground animate-spin" />
      <div className="text-center space-y-1">
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-subtle">
          {t.ui.caseStudy.initSandbox}
        </p>
        <h3 className="text-sm font-medium text-foreground">{name}</h3>
      </div>
    </div>
  );
}

export default function ProjectDemoPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useLanguage();
  const cs = t.ui.caseStudy;
  const id = params?.id as string;
  const [hasAccepted, setHasAccepted] = useState(false);

  const rawProject = projects.find((p) => p.id === id);
  if (!rawProject) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center space-y-3">
          <h1 className="text-xl font-semibold">{cs.notFound}</h1>
          <Link href="/" className="text-xs text-muted hover:text-foreground underline">
            {cs.returnHome}
          </Link>
        </div>
      </div>
    );
  }

  const projectIdx = projects.findIndex((p) => p.id === id);
  const projectTitle = t.projects.items[projectIdx]?.title || rawProject.title;

  const renderSimulator = () => {
    switch (id) {
      case "auravision":
        return <AuraVisionSimulator />;
      case "golf":
        return <GolfSimulator />;
      case "tiktok":
        return <TikTokSimulator />;
      case "hdfs":
        return <HDFSSimulator />;
      case "fraud":
      case "databricks-fraud":
        return <FraudSimulator />;
      default:
        return (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-6 space-y-3 bg-background">
            <AlertTriangle className="text-muted" size={32} />
            <h2 className="text-lg font-semibold">{cs.simUnavailable}</h2>
            <p className="text-xs text-muted max-w-md">
              {cs.simUnavailableDesc}
            </p>
          </div>
        );
    }
  };

  return (
    <main className="w-screen h-screen overflow-hidden flex flex-col bg-background text-foreground relative z-50">
      <header className="h-12 px-5 border-b border-border bg-background/90 backdrop-blur-md flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={() => router.push(`/projects/${id}`)}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-foreground transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft size={14} />
            <span>{cs.exit}</span>
          </button>
          <div className="w-[1px] h-4 bg-border" />
          <span className="text-xs font-medium text-foreground truncate">
            {projectTitle}
          </span>
        </div>

        <span className="hidden sm:inline font-mono-tech text-[10px] uppercase tracking-[0.14em] text-subtle">
          {cs.interactiveSandbox}
        </span>
      </header>

      <div className="flex-grow overflow-auto lg:overflow-hidden bg-background relative flex flex-col lg:h-[calc(100vh-3rem)] min-h-0">
        <Suspense fallback={<SimulatorLoader name={projectTitle} />}>
          {renderSimulator()}
        </Suspense>
      </div>

      <AnimatePresence>
        {!hasAccepted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md editorial-card p-7 rounded-lg space-y-5 text-center select-none"
            >
              <div className="space-y-1.5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-subtle block">
                  {t.projects.demoDisclaimer.subtitle}
                </span>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {t.projects.demoDisclaimer.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {t.projects.demoDisclaimer.text}
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => router.push(`/projects/${id}`)}
                  className="flex-1 py-2.5 px-4 rounded-md border border-border-strong bg-surface hover:bg-surface-elevated text-foreground text-xs font-medium transition-colors cursor-pointer"
                >
                  {t.projects.demoDisclaimer.back}
                </button>
                <button
                  type="button"
                  onClick={() => setHasAccepted(true)}
                  className="flex-1 py-2.5 px-4 rounded-md bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {t.projects.demoDisclaimer.agree}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
