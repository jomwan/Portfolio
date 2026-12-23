"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isAmber: boolean;
}

/**
 * Lightweight 2D Blueprint Particle Field
 * - Replaces the heavy Three.js topographic wireframe with pure 2D Canvas
 * - ~55 particles on desktop, ~30 on mobile (near-zero CPU/GPU cost)
 * - Gentle cursor hover deflection + faint hairline neighbor links
 * - Adapts automatically between Daylight Paper (#F6F7F4) and Slate Dark (#0F1216)
 * - Pauses when the tab is hidden & respects prefers-reduced-motion
 */
export default function InteractiveBlueprint3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(false);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === "dark";
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 28 : 56;
    const linkDist = width < 768 ? 105 : 135;
    const linkDistSq = linkDist * linkDist;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.5 + (i % 3) * 0.55,
      isAmber: i % 7 === 0,
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    const pointerRadiusSq = 150 * 150;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", resize);

    let rafId = 0;

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const dark = isDarkRef.current;
      const blueRGB = dark ? "96, 165, 250" : "37, 99, 235";
      const amberRGB = dark ? "232, 155, 76" : "194, 109, 31";
      const lineRGB = dark ? "148, 163, 184" : "100, 116, 139";

      ctx.clearRect(0, 0, width, height);

      // Update positions (minimal math, no trig per frame)
      if (!prefersReduced) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle cursor push
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < pointerRadiusSq) {
              const force = (1 - distSq / pointerRadiusSq) * 0.45;
              p.x += (dx / Math.sqrt(distSq)) * force;
              p.y += (dy / Math.sqrt(distSq)) * force;
            }
          }
        }
      }

      // Draw faint hairline links between close particles
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDistSq) {
            const alpha = (1 - distSq / linkDistSq) * (dark ? 0.16 : 0.13);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw subtle cursor connection lines
      if (pointer.active) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerRadiusSq) {
            const alpha = (1 - distSq / pointerRadiusSq) * 0.25;
            ctx.strokeStyle = `rgba(${p.isAmber ? amberRGB : blueRGB}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgba(${p.isAmber ? amberRGB : blueRGB}, ${
          dark ? 0.55 : 0.45
        })`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
