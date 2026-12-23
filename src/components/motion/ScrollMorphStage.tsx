"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Database, Cpu, Layers } from "lucide-react";
import { PERSONAL } from "@/lib/constants";

/**
 * ScrollMorphStage
 * A single continuous DOM card that physically morphs across 3 roles as you scroll:
 *   0% - 35%  : Square Personal Identity Card (Portrait + Name)
 *  35% - 68%  : Landscape Blueprint Spec Card (Portrait shifts left -> System Metrics reveal)
 *  68% - 100% : Full-Width Index Banner leading directly into the Case-Study Ledger
 */
export default function ScrollMorphStage() {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.28,
  });

  // ── Outer Morphing Card Geometry (single continuous element) ──
  const cardWidth = useTransform(p, [0, 0.42, 0.82, 1], ["340px", "780px", "1120px", "1216px"]);
  const cardHeight = useTransform(p, [0, 0.42, 0.82, 1], ["400px", "360px", "220px", "176px"]);
  const cardRadius = useTransform(p, [0, 0.45, 0.9, 1], [24, 16, 12, 8]);
  const cardRotateX = useTransform(p, [0, 0.25, 0.55, 0.9, 1], [7, 2, -2, 0, 0]);
  const cardRotateY = useTransform(p, [0, 0.3, 0.6, 1], [-8, 4, 0, 0]);

  // ── Portrait Image Morph inside the SAME card ──
  const imgWidth = useTransform(p, [0, 0.42, 0.82, 1], ["100%", "38%", "15%", "11%"]);
  const imgHeight = useTransform(p, [0, 0.42, 0.82, 1], ["76%", "100%", "100%", "100%"]);
  const imgOpacity = useTransform(p, [0, 0.85, 1], [1, 0.92, 0.85]);

  // ── Stage 1 Content: Identity Caption (Bottom of square card) ──
  const stage1Opacity = useTransform(p, [0, 0.22, 0.34], [1, 1, 0]);
  const stage1Y = useTransform(p, [0, 0.28], [0, -18]);

  // ── Stage 2 Content: Blueprint System Spec (Reveals on right as card widens) ──
  const stage2Opacity = useTransform(p, [0.28, 0.42, 0.64, 0.76], [0, 1, 1, 0]);
  const stage2X = useTransform(p, [0.28, 0.44, 0.74], [32, 0, -24]);

  // ── Stage 3 Content: Full-Width Ledger Transition Banner ──
  const stage3Opacity = useTransform(p, [0.7, 0.86, 1], [0, 1, 1]);
  const stage3Y = useTransform(p, [0.7, 0.88], [20, 0]);

  // ── Animated Drafting Rule Progress Bar inside the morphing card ──
  const barScaleX = useTransform(p, [0, 1], [0.18, 1]);

  // ── Background label crossfade ──
  const eyebrow1 = useTransform(p, [0, 0.3], [1, 0]);
  const eyebrow2 = useTransform(p, [0.3, 0.48, 0.68], [0, 1, 0]);
  const eyebrow3 = useTransform(p, [0.7, 0.86], [0, 1]);

  return (
    <section
      ref={trackRef}
      aria-label="Scroll morph showcase"
      className="relative h-[165vh] hidden md:block"
    >
      {/* Sticky Viewport Stage */}
      <div
        className="sticky top-14 h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-6 overflow-hidden"
        style={{ perspective: "1300px" }}
      >
        {/* Top Stage Indicator */}
        <div className="relative h-6 w-full max-w-[1216px] mb-5 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.12em] text-subtle">
          <div className="relative h-5 w-72">
            <motion.span
              style={{ opacity: eyebrow1 }}
              className="absolute inset-0 text-accent"
            >
              01 / The Engineer
            </motion.span>
            <motion.span
              style={{ opacity: eyebrow2 }}
              className="absolute inset-0 text-secondary"
            >
              02 / Becomes The System Blueprint
            </motion.span>
            <motion.span
              style={{ opacity: eyebrow3 }}
              className="absolute inset-0 text-accent"
            >
              03 / Opens The Case-Study Ledger
            </motion.span>
          </div>
          <span>Scroll to morph</span>
        </div>

        {/* SINGLE CONTINUOUS MORPHING CARD */}
        <motion.div
          style={{
            width: cardWidth,
            height: cardHeight,
            borderRadius: cardRadius,
            rotateX: cardRotateX,
            rotateY: cardRotateY,
            maxWidth: "100%",
          }}
          className="relative bg-surface border border-border-strong overflow-hidden will-change-transform shadow-[0_24px_70px_-28px_rgba(20,23,26,0.22)] dark:shadow-[0_24px_70px_-28px_rgba(0,0,0,0.75)] flex flex-col sm:flex-row"
        >
          {/* Living Blueprint Progress Hairline along top edge */}
          <motion.div
            style={{ scaleX: barScaleX }}
            className="absolute top-0 left-0 right-0 h-[3px] bg-accent origin-left z-30"
          />

          {/* Shared Portrait Image (morphs from full card top → left panel → compact badge) */}
          <motion.div
            style={{
              width: imgWidth,
              height: imgHeight,
              opacity: imgOpacity,
            }}
            className="relative shrink-0 bg-background-alt overflow-hidden border-b sm:border-b-0 sm:border-r border-border"
          >
            <Image
              src="/images/profile.jpg"
              alt={`${PERSONAL.name} (${PERSONAL.nickname})`}
              fill
              sizes="(max-width: 1280px) 50vw, 420px"
              className="object-cover"
            />
          </motion.div>

          {/* STAGE 1 CONTENT: Personal Identity Caption */}
          <motion.div
            style={{ opacity: stage1Opacity, y: stage1Y }}
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[24%] px-5 bg-surface flex flex-col justify-center"
          >
            <div className="font-display font-bold text-lg text-foreground leading-tight">
              {PERSONAL.name}
            </div>
            <div className="font-mono-tech text-[11px] text-muted mt-1">
              {PERSONAL.nickname} · Data &amp; Software Engineer · Bangkok
            </div>
          </motion.div>

          {/* STAGE 2 CONTENT: Engineering Blueprint Spec */}
          <motion.div
            style={{ opacity: stage2Opacity, x: stage2X }}
            className="absolute inset-y-0 right-0 w-[62%] p-8 flex flex-col justify-between bg-surface"
          >
            <div className="space-y-3">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-secondary">
                From Person → Architecture
              </div>
              <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground leading-tight">
                One engineer,{" "}
                <span className="font-serif-editorial italic font-normal text-accent">
                  end-to-end systems.
                </span>
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Designing multi-tenant async databases, distributed pipelines, and live interactive simulations you can inspect directly in the browser.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-border">
              <div className="space-y-1">
                <Database size={15} className="text-accent" />
                <div className="font-display font-bold text-lg text-foreground">
                  Async ERP
                </div>
                <div className="font-mono-tech text-[10px] text-subtle">
                  PostgreSQL · FastAPI
                </div>
              </div>
              <div className="space-y-1">
                <Layers size={15} className="text-secondary" />
                <div className="font-display font-bold text-lg text-foreground">
                  3× HDFS
                </div>
                <div className="font-mono-tech text-[10px] text-subtle">
                  Delta Lake · Spark
                </div>
              </div>
              <div className="space-y-1">
                <Cpu size={15} className="text-accent" />
                <div className="font-display font-bold text-lg text-foreground">
                  &lt; 150ms
                </div>
                <div className="font-mono-tech text-[10px] text-subtle">
                  RAG · YOLOE Vision
                </div>
              </div>
            </div>
          </motion.div>

          {/* STAGE 3 CONTENT: Full-Width Case-Study Ledger Header */}
          <motion.div
            style={{ opacity: stage3Opacity, y: stage3Y }}
            className="absolute inset-y-0 right-0 w-[88%] px-8 lg:px-10 flex items-center justify-between gap-6 bg-surface"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-accent">
                Archive Ready · 01 — 07 Systems
              </div>
              <div className="font-display text-2xl lg:text-3xl font-bold tracking-[-0.03em] text-foreground truncate">
                Explore the Case-Study Ledger below
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/internship"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-border-strong bg-background hover:bg-background-alt text-xs font-semibold text-foreground transition-colors"
              >
                <span>Co-op Journal</span>
                <ArrowUpRight size={13} />
              </Link>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>View Index</span>
                <ArrowDown size={13} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom subtle scroll hint */}
        <div className="mt-6 flex items-center gap-2 font-mono-tech text-[11px] text-subtle">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>One card morphs continuously from portrait → blueprint → index header</span>
        </div>
      </div>
    </section>
  );
}
