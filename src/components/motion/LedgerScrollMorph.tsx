"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const FEATURED_CARDS = [
  {
    id: "intranet",
    code: "01",
    title: "School Intranet ERP",
    metric: "Multi-Tenant Async Engine",
    stack: "FastAPI · PostgreSQL · Next.js",
    image: "/projects/predictive.png",
    accent: "#2563EB",
  },
  {
    id: "auravision",
    code: "02",
    title: "AuraVision (SmartAV)",
    metric: "98.4% Spatial AI · <150ms RAG",
    stack: "YOLOE · LlamaIndex · ChromaDB",
    image: "/projects/auravision_preview.png",
    accent: "#C26D1F",
  },
  {
    id: "golf",
    code: "03",
    title: "golf-bookr",
    metric: "ACID Transaction Booking Schema",
    stack: "Relational DB · SQL · Concurrency",
    image: "/projects/golf_preview.png",
    accent: "#2563EB",
  },
];

/**
 * LedgerScrollMorph
 * A distinct scroll-morph style for the Case-Study Ledger:
 *   Desktop (md+): Fanned 3D Deck -> 3-Col Showcase Strip -> 3 Horizontal Ledger Rows
 *   Mobile (<md):  Fanned 3D Deck -> Un-stacks cleanly into 3 Horizontal Ledger Rows
 */
export default function LedgerScrollMorph() {
  const { t } = useLanguage();
  const m = t.ui.morph2;
  const trackRef = useRef<HTMLDivElement>(null);
  const localizedCards = FEATURED_CARDS.map((card, i) => ({
    ...card,
    title: m.cards[i]?.title || card.title,
    metric: m.cards[i]?.metric || card.metric,
  }));

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.28,
  });

  // Top phase label crossfade
  const phase1 = useTransform(p, [0, 0.3], [1, 0]);
  const phase2 = useTransform(p, [0.3, 0.45, 0.65], [0, 1, 0]);
  const phase3 = useTransform(p, [0.68, 0.85], [0, 1]);

  // ── Desktop (md+) card transforms ──
  const c0X = useTransform(p, [0, 0.45, 0.88], ["-18%", "-108%", "0%"]);
  const c0Y = useTransform(p, [0, 0.45, 0.88], ["16px", "0px", "-106px"]);
  const c0Rot = useTransform(p, [0, 0.42, 0.82], [-9, 0, 0]);
  const c0Scale = useTransform(p, [0, 0.42, 0.88], [0.94, 0.98, 1]);

  const c1X = useTransform(p, [0, 0.45, 0.88], ["0%", "0%", "0%"]);
  const c1Y = useTransform(p, [0, 0.45, 0.88], ["0px", "0px", "0px"]);
  const c1Rot = useTransform(p, [0, 0.42, 0.82], [0, 0, 0]);
  const c1Scale = useTransform(p, [0, 0.42, 0.88], [1.02, 0.98, 1]);

  const c2X = useTransform(p, [0, 0.45, 0.88], ["18%", "108%", "0%"]);
  const c2Y = useTransform(p, [0, 0.45, 0.88], ["20px", "0px", "106px"]);
  const c2Rot = useTransform(p, [0, 0.42, 0.82], [9, 0, 0]);
  const c2Scale = useTransform(p, [0, 0.42, 0.88], [0.94, 0.98, 1]);

  const cardWidth = useTransform(p, [0, 0.45, 0.88], ["310px", "340px", "960px"]);
  const cardHeight = useTransform(p, [0, 0.45, 0.88], ["330px", "300px", "92px"]);
  const imgHeight = useTransform(p, [0, 0.5, 0.88], ["62%", "58%", "100%"]);
  const imgWidth = useTransform(p, [0, 0.5, 0.88], ["100%", "100%", "148px"]);

  const cardTextOpacity = useTransform(p, [0, 0.58, 0.72], [1, 1, 0]);
  const rowTextOpacity = useTransform(p, [0.72, 0.88, 1], [0, 1, 1]);

  // ── Mobile (<md) compact fan → stacked ledger rows ──
  const m0Y = useTransform(p, [0, 0.78], ["-6px", "-98px"]);
  const m0X = useTransform(p, [0, 0.78], ["-18px", "0px"]);
  const m0Rot = useTransform(p, [0, 0.65], [-8, 0]);
  const m0Scale = useTransform(p, [0, 0.78], [0.92, 1]);

  const m1Y = useTransform(p, [0, 0.78], ["0px", "0px"]);
  const m1Rot = useTransform(p, [0, 0.65], [0, 0]);
  const m1Scale = useTransform(p, [0, 0.78], [0.98, 1]);

  const m2Y = useTransform(p, [0, 0.78], ["8px", "98px"]);
  const m2X = useTransform(p, [0, 0.78], ["18px", "0px"]);
  const m2Rot = useTransform(p, [0, 0.65], [8, 0]);
  const m2Scale = useTransform(p, [0, 0.78], [0.92, 1]);

  const mCardHeight = useTransform(p, [0, 0.78], ["220px", "86px"]);
  const mImgWidth = useTransform(p, [0, 0.78], ["100%", "96px"]);
  const mImgHeight = useTransform(p, [0, 0.78], ["62%", "100%"]);
  const mCardTextOp = useTransform(p, [0, 0.45, 0.62], [1, 1, 0]);
  const mRowTextOp = useTransform(p, [0.58, 0.78, 1], [0, 1, 1]);

  const cardTransforms = [
    { x: c0X, y: c0Y, rotate: c0Rot, scale: c0Scale, zIndex: 10 },
    { x: c1X, y: c1Y, rotate: c1Rot, scale: c1Scale, zIndex: 20 },
    { x: c2X, y: c2Y, rotate: c2Rot, scale: c2Scale, zIndex: 15 },
  ];

  const mobileTransforms = [
    { x: m0X, y: m0Y, rotate: m0Rot, scale: m0Scale, zIndex: 10 },
    { x: "0px", y: m1Y, rotate: m1Rot, scale: m1Scale, zIndex: 20 },
    { x: m2X, y: m2Y, rotate: m2Rot, scale: m2Scale, zIndex: 15 },
  ];

  return (
    <section
      ref={trackRef}
      aria-label="Case-study deck morph"
      className="relative h-[160vh] md:h-[185vh]"
    >
      <div
        className="sticky top-14 h-[calc(100svh-3.5rem)] flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden"
        style={{ perspective: "1300px" }}
      >
        {/* Phase Header */}
        <div className="w-full max-w-[960px] mb-8 sm:mb-10 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.12em]">
          <div className="relative h-5 w-64 sm:w-80">
            <motion.span
              style={{ opacity: phase1 }}
              className="absolute inset-0 text-accent"
            >
              {m.phase1}
            </motion.span>
            <motion.span
              style={{ opacity: phase2 }}
              className="absolute inset-0 text-secondary"
            >
              {m.phase2}
            </motion.span>
            <motion.span
              style={{ opacity: phase3 }}
              className="absolute inset-0 text-accent"
            >
              {m.phase3}
            </motion.span>
          </div>
          <span className="hidden sm:inline text-subtle">{m.modeLabel}</span>
        </div>

        {/* ── DESKTOP (md+) CENTER STAGE ── */}
        <div className="hidden md:flex relative w-full max-w-[960px] h-[360px] items-center justify-center">
          {localizedCards.map((card, idx) => {
            const tr = cardTransforms[idx];
            return (
              <motion.div
                key={card.id}
                style={{
                  x: tr.x,
                  y: tr.y,
                  rotate: tr.rotate,
                  scale: tr.scale,
                  width: cardWidth,
                  height: cardHeight,
                  zIndex: tr.zIndex,
                  maxWidth: "100%",
                }}
                className="absolute bg-surface backdrop-blur-[5px] border border-border-strong rounded-lg overflow-hidden shadow-[0_20px_50px_-24px_rgba(20,23,26,0.22)] dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.7)] flex flex-col will-change-transform"
              >
                <Link
                  href={`/projects/${card.id}`}
                  className="relative w-full h-full flex flex-row group"
                >
                  <motion.div
                    style={{
                      width: imgWidth,
                      height: imgHeight,
                    }}
                    className="relative shrink-0 bg-background-alt overflow-hidden border-r border-border"
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 1280px) 340px, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      style={{ backgroundColor: card.accent }}
                      className="absolute top-2.5 left-2.5 font-mono-tech text-[10px] font-semibold text-white px-1.5 py-0.5 rounded"
                    >
                      {card.code}
                    </span>
                  </motion.div>

                  <motion.div
                    style={{ opacity: cardTextOpacity }}
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[40%] p-4 bg-transparent flex flex-col justify-between border-t border-border"
                  >
                    <div>
                      <div className="font-display font-bold text-base text-foreground leading-snug truncate">
                        {card.title}
                      </div>
                      <div className="text-xs text-muted mt-0.5 truncate">
                        {card.metric}
                      </div>
                    </div>
                    <div className="font-mono-tech text-[10px] text-subtle flex items-center justify-between">
                      <span className="truncate">{card.stack}</span>
                      <ArrowUpRight size={13} className="text-accent shrink-0" />
                    </div>
                  </motion.div>

                  <motion.div
                    style={{ opacity: rowTextOpacity }}
                    className="pointer-events-none flex-1 px-6 flex items-center justify-between gap-6 bg-transparent min-w-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-display font-bold text-lg text-foreground truncate group-hover:text-accent transition-colors">
                        {card.title}
                      </div>
                      <div className="font-mono-tech text-[11px] text-subtle truncate">
                        {card.stack}
                      </div>
                    </div>

                    <div className="hidden lg:block text-xs text-muted shrink-0">
                      {card.metric}
                    </div>

                    <div className="flex items-center gap-1.5 font-mono-tech text-xs text-accent shrink-0">
                      <span>{m.openBtn}</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* ── MOBILE (<md) FAN → STACKED ROWS ── */}
        <div className="md:hidden relative w-full max-w-[380px] h-[300px] flex items-center justify-center">
          {localizedCards.map((card, idx) => {
            const tr = mobileTransforms[idx];
            return (
              <motion.div
                key={`m-${card.id}`}
                style={{
                  x: tr.x,
                  y: tr.y,
                  rotate: tr.rotate,
                  scale: tr.scale,
                  height: mCardHeight,
                  zIndex: tr.zIndex,
                }}
                className="absolute w-full bg-surface backdrop-blur-[5px] border border-border-strong rounded-lg overflow-hidden shadow-[0_16px_38px_-20px_rgba(20,23,26,0.28)] dark:shadow-[0_16px_38px_-20px_rgba(0,0,0,0.75)] will-change-transform"
              >
                <Link
                  href={`/projects/${card.id}`}
                  className="relative w-full h-full flex flex-row"
                >
                  <motion.div
                    style={{ width: mImgWidth, height: mImgHeight }}
                    className="relative shrink-0 bg-background-alt overflow-hidden border-r border-border"
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                    <span
                      style={{ backgroundColor: card.accent }}
                      className="absolute top-2 left-2 font-mono-tech text-[9px] font-semibold text-white px-1.5 py-0.5 rounded"
                    >
                      {card.code}
                    </span>
                  </motion.div>

                  {/* Card caption */}
                  <motion.div
                    style={{ opacity: mCardTextOp }}
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[38%] px-3.5 py-2.5 bg-transparent border-t border-border flex flex-col justify-center"
                  >
                    <div className="font-display font-bold text-sm text-foreground truncate">
                      {card.title}
                    </div>
                    <div className="text-[11px] text-muted truncate">
                      {card.metric}
                    </div>
                  </motion.div>

                  {/* Row layout */}
                  <motion.div
                    style={{ opacity: mRowTextOp }}
                    className="pointer-events-none flex-1 px-3.5 flex items-center justify-between gap-2 bg-transparent min-w-0"
                  >
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm text-foreground truncate">
                        {card.title}
                      </div>
                      <div className="font-mono-tech text-[10px] text-subtle truncate">
                        {card.stack}
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="text-accent shrink-0" />
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom hint */}
        <div className="mt-8 sm:mt-10 flex items-center gap-2 font-mono-tech text-[10px] sm:text-[11px] text-subtle text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
          <span>{m.bottomHint}</span>
        </div>
      </div>
    </section>
  );
}
