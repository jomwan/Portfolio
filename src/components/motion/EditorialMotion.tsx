"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/* ============================================================
   1. MaskedTextReveal (Quiet Spatial Line Clip Reveal)
   ============================================================ */
interface MaskedTextRevealProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}

export function MaskedTextReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.075,
}: MaskedTextRevealProps) {
  return (
    <span className={cn("flex flex-col", className)}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="overflow-hidden block pb-[0.09em] -mb-[0.09em]"
        >
          <motion.span
            initial={{ y: "106%", opacity: 0.001 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{
              duration: 0.7,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn("block will-change-transform", lineClassName)}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ============================================================
   2. ScrubTextReveal (Pure Monochrome Scroll-Scrubbed Essay)
   ============================================================ */
interface ScrubWordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  emphasize?: boolean;
}

function ScrubWord({ word, range, progress, emphasize }: ScrubWordProps) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [8, 0]);

  return (
    <span className="relative inline-block mr-[0.26em] mb-[0.06em]">
      <motion.span
        style={{ opacity, y }}
        className={cn(
          "inline-block will-change-[opacity,transform]",
          emphasize
            ? "font-serif-editorial italic font-normal text-accent"
            : "text-foreground"
        )}
      >
        {word}
      </motion.span>
    </span>
  );
}

interface ScrubTextRevealProps {
  text: string;
  emphasizeWords?: string[];
  className?: string;
}

export function ScrubTextReveal({
  text,
  emphasizeWords = [],
  className,
}: ScrubTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 86%", "end 48%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.25,
  });

  const words = text.split(/\s+/).filter(Boolean);
  const emphasizeSet = new Set(emphasizeWords.map((w) => w.toLowerCase()));

  return (
    <p
      ref={containerRef}
      className={cn("flex flex-wrap leading-[1.35]", className)}
    >
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = start + 1 / words.length;
        const clean = word.replace(/[.,!?()"'’]/g, "").toLowerCase();
        return (
          <ScrubWord
            key={`${idx}-${word}`}
            word={word}
            range={[start, Math.min(end + 0.04, 1)]}
            progress={smoothProgress}
            emphasize={emphasizeSet.has(clean)}
          />
        );
      })}
    </p>
  );
}

/* ============================================================
   3. NumberTicker (Crisp Hardware Metric Counter)
   ============================================================ */
interface NumberTickerProps {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function NumberTicker({
  value,
  suffix = "",
  decimals = 0,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 750;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

/* ============================================================
   4. FadeIn (Subtle Spring Entrance — Emil Kowalski style)
   ============================================================ */
interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  y = 14,
  className,
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   5. ScrollDriftHeading (Horizontal scroll-linked text glide)
   ============================================================ */
interface ScrollDriftHeadingProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  distance?: number;
  className?: string;
}

export function ScrollDriftHeading({
  children,
  direction = "left",
  distance = 28,
  className,
}: ScrollDriftHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  const fromX = direction === "left" ? distance : -distance;
  const toX = direction === "left" ? -distance * 0.6 : distance * 0.6;
  const x = useTransform(smooth, [0, 1], [fromX, toX]);
  const opacity = useTransform(smooth, [0, 0.22, 0.85, 1], [0.25, 1, 1, 0.72]);

  return (
    <div ref={ref} className="overflow-x-clip">
      <motion.div
        style={{ x, opacity }}
        className={cn("will-change-transform", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ============================================================
   6. ClipRevealBlock (Sharp drafting clip-path text wipe)
   ============================================================ */
interface ClipRevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ClipRevealBlock({
  children,
  delay = 0,
  className,
}: ClipRevealBlockProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 100% 0)", y: 18, opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("will-change-[clip-path,transform,opacity]", className)}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   7. ScrollCardReveal (Architectural card / row scroll entrance)
   ============================================================ */
interface ScrollCardRevealProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
  y?: number;
}

export function ScrollCardReveal({
  children,
  index = 0,
  className,
  y = 22,
}: ScrollCardRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-36px" }}
      transition={{
        duration: 0.52,
        delay: Math.min(index * 0.06, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   8. SpotlightSurface (Subtle cursor-tracking blueprint highlight)
   ============================================================ */
interface SpotlightSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightSurface({
  children,
  className,
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "relative overflow-hidden transition-colors duration-200 hover:border-border-strong",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, var(--accent-soft), transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* ============================================================
   9. SectionScrollDeck (Viral Depth-Deck + Curtain Seam Transition)
   - Outgoing section scales down, tilts back slightly in 3D, and dims
   - Incoming section sweeps smoothly up with a crisp elevated seam
   - Works reliably for any section height (never traps sticky scroll)
   ============================================================ */
interface SectionScrollDeckProps {
  children: React.ReactNode;
  className?: string;
  isFirst?: boolean;
  isLast?: boolean;
}

export function SectionScrollDeck({
  children,
  className,
  isFirst = false,
  isLast = false,
}: SectionScrollDeckProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  // Entrance: lift smoothly as the section enters the viewport
  // Exit: gently recede into depth as the next section passes over
  const scale = useTransform(
    smooth,
    [0, 0.2, 0.78, 1],
    isFirst ? [1, 1, 1, 0.945] : isLast ? [0.955, 1, 1, 1] : [0.955, 1, 1, 0.945]
  );

  const y = useTransform(
    smooth,
    [0, 0.2, 0.8, 1],
    isFirst ? [0, 0, 0, -28] : isLast ? [40, 0, 0, 0] : [40, 0, 0, -28]
  );

  const rotateX = useTransform(
    smooth,
    [0, 0.22, 0.78, 1],
    isFirst ? [0, 0, 0, 3.2] : isLast ? [-2.5, 0, 0, 0] : [-2.5, 0, 0, 3.2]
  );

  const borderRadius = useTransform(
    smooth,
    [0, 0.16, 0.84, 1],
    isFirst ? [0, 0, 0, 22] : isLast ? [22, 0, 0, 0] : [22, 0, 0, 22]
  );

  const dimOpacity = useTransform(
    smooth,
    [0, 0.18, 0.8, 1],
    isFirst ? [0, 0, 0, 0.18] : isLast ? [0.14, 0, 0, 0] : [0.14, 0, 0, 0.18]
  );

  return (
    <div
      ref={ref}
      className={cn("relative overflow-x-clip", className)}
      style={{ perspective: "1400px" }}
    >
      <motion.div
        style={{
          scale,
          y,
          rotateX,
          borderRadius,
          transformOrigin: "center top",
        }}
        className="relative overflow-x-clip will-change-transform shadow-[0_-18px_50px_-24px_rgba(20,23,26,0.22)] dark:shadow-[0_-18px_50px_-24px_rgba(0,0,0,0.65)]"
      >
        {children}
        {/* Subtle depth veil as section recedes behind incoming sheet */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[#0F1216] z-30"
        />
      </motion.div>
    </div>
  );
}
