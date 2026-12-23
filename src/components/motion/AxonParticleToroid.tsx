"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePathname } from "next/navigation";

/**
 * Axon-inspired Three.js GPU Fluid-Turbulence 3D Particle Toroid:
 * ~7,200 particles sculpted into a twisted harmonic toroid ring that swirls
 * with real-time fluid vortex turbulence under the cursor and tilts/attenuates
 * smoothly with scroll depth. Adapts automatically between dark (#f4f1ea) and
 * light (#141416) themes.
 */
export function AxonParticleToroid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isDemo = pathname?.endsWith("/demo");

  useEffect(() => {
    if (isDemo) return;
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const COUNT = 7200;
    const basePos = new Float32Array(COUNT * 3);
    const currPos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    const phases = new Float32Array(COUNT);

    // Deterministic pseudo-random helper
    const hash = (n: number) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };

    // Sculpted Axon twisted harmonic toroid cloud
    const R = 2.15; // major radius
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const u = (i / COUNT) * Math.PI * 2 + hash(i * 1.1) * 0.08;
      const v = hash(i * 2.3) * Math.PI * 2;

      // Twisted ribbon modulation (3-lobe Mobius ridge + volumetric shell thickness)
      const twist = u * 1.5;
      const ridge = 1 + 0.34 * Math.cos(3 * u + v);
      const radialShell = Math.pow(hash(i * 3.7), 0.45);
      const r = (0.64 * ridge * radialShell) + 0.06;

      // Elliptical cross-section rotated along u
      const localX = r * Math.cos(v);
      const localY = r * 0.58 * Math.sin(v);
      const rotX = localX * Math.cos(twist) - localY * Math.sin(twist);
      const rotY = localX * Math.sin(twist) + localY * Math.cos(twist);

      const x = (R + rotX) * Math.cos(u);
      const y = (R + rotX) * Math.sin(u) * 0.88;
      const z = rotY * 1.35 + 0.28 * Math.sin(2 * u);

      basePos[i3] = x;
      basePos[i3 + 1] = y;
      basePos[i3 + 2] = z;

      currPos[i3] = x;
      currPos[i3 + 1] = y;
      currPos[i3 + 2] = z;

      phases[i] = hash(i * 5.9) * Math.PI * 2;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(currPos, 3));

    // Soft circular procedural sprite texture
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const sCtx = spriteCanvas.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.45, "rgba(255,255,255,0.75)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 32, 32);
    }
    const spriteTex = new THREE.CanvasTexture(spriteCanvas);

    const isDark = () => document.documentElement.classList.contains("dark");

    const material = new THREE.PointsMaterial({
      size: 0.036,
      map: spriteTex,
      transparent: true,
      opacity: isDark() ? 0.72 : 0.45,
      depthWrite: false,
      blending: isDark() ? THREE.AdditiveBlending : THREE.NormalBlending,
      color: new THREE.Color(isDark() ? 0xf4f1ea : 0x141416),
    });

    const points = new THREE.Points(geometry, material);
    points.rotation.x = -0.34;
    points.rotation.y = 0.28;
    scene.add(points);

    // Watch theme toggles cleanly
    const themeObserver = new MutationObserver(() => {
      const dark = isDark();
      material.color.setHex(dark ? 0xf4f1ea : 0x141416);
      material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      material.needsUpdate = true;
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Cursor fluid state in world-plane coordinates
    const pointer = {
      x: 999,
      y: 999,
      vx: 0,
      vy: 0,
      normX: 0,
      normY: 0,
      active: false,
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;

      // Project onto z=0 plane in world units
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      const halfW = halfH * camera.aspect;
      const wx = nx * halfW;
      const wy = ny * halfH;

      if (pointer.active) {
        pointer.vx = THREE.MathUtils.clamp((wx - pointer.x) * 0.85, -1.5, 1.5);
        pointer.vy = THREE.MathUtils.clamp((wy - pointer.y) * 0.85, -1.5, 1.5);
      }
      pointer.x = wx;
      pointer.y = wy;
      pointer.normX = nx;
      pointer.normY = ny;
      pointer.active = true;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let smoothScroll = 0;
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const invMatrix = new THREE.Matrix4();
    const localCursor = new THREE.Vector3();
    const localVel = new THREE.Vector3();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const vh = Math.max(window.innerHeight, 1);
      const targetScroll = window.scrollY / vh;
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      // Rotate sculpture gently + respond to scroll & subtle cursor parallax
      if (!prefersReducedMotion) {
        points.rotation.z = t * 0.09 + smoothScroll * 0.45;
        points.rotation.x =
          -0.34 + Math.sin(t * 0.25) * 0.08 + pointer.normY * 0.14 + Math.min(smoothScroll, 2) * 0.22;
        points.rotation.y =
          0.28 + Math.cos(t * 0.22) * 0.08 + pointer.normX * 0.18;
      }

      const scaleFactor = 1 + Math.min(smoothScroll, 1.6) * 0.18;
      points.scale.setScalar(scaleFactor);

      // Attenuate opacity gently below the Hero so cards/text stay ultra-crisp
      const dark = isDark();
      const heroFade = THREE.MathUtils.clamp(1 - smoothScroll * 0.52, 0.22, 1);
      material.opacity = (dark ? 0.74 : 0.46) * heroFade;

      if (!prefersReducedMotion) {
        points.updateMatrixWorld();
        invMatrix.copy(points.matrixWorld).invert();
        localCursor.set(pointer.x, pointer.y, 0).applyMatrix4(invMatrix);
        localVel
          .set(pointer.vx, pointer.vy, 0)
          .transformDirection(invMatrix);

        // Decay cursor impulse
        pointer.vx *= 0.9;
        pointer.vy *= 0.9;

        const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const radiusSq = 1.45 * 1.45;

        for (let i = 0; i < COUNT; i++) {
          const i3 = i * 3;
          const ph = phases[i];

          // Subtle organic breathing wave on base position
          const bx = basePos[i3] + Math.sin(t * 0.9 + ph) * 0.025;
          const by = basePos[i3 + 1] + Math.cos(t * 0.8 + ph) * 0.025;
          const bz = basePos[i3 + 2] + Math.sin(t * 1.1 + ph) * 0.03;

          let px = arr[i3];
          let py = arr[i3 + 1];
          let pz = arr[i3 + 2];

          let vx = vel[i3];
          let vy = vel[i3 + 1];
          let vz = vel[i3 + 2];

          if (pointer.active) {
            const dx = px - localCursor.x;
            const dy = py - localCursor.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < radiusSq && dSq > 0.0001) {
              const dist = Math.sqrt(dSq);
              const falloff = Math.pow(1 - dist / 1.45, 2);

              // Fluid vortex swirl (tangential curl + pointer drag velocity + z-wave)
              const invD = 1 / dist;
              const nx = dx * invD;
              const ny = dy * invD;

              vx += (nx * 0.018 + -ny * 0.026 + localVel.x * 0.055) * falloff;
              vy += (ny * 0.018 + nx * 0.026 + localVel.y * 0.055) * falloff;
              vz += Math.sin(dist * 4 - t * 3) * 0.022 * falloff;
            }
          }

          // Spring return toward harmonic toroid + viscous fluid damping
          vx = (vx + (bx - px) * 0.042) * 0.88;
          vy = (vy + (by - py) * 0.042) * 0.88;
          vz = (vz + (bz - pz) * 0.042) * 0.88;

          arr[i3] = px + vx;
          arr[i3 + 1] = py + vy;
          arr[i3 + 2] = pz + vz;

          vel[i3] = vx;
          vel[i3 + 1] = vy;
          vel[i3 + 2] = vz;
        }

        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      spriteTex.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDemo]);

  if (isDemo) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
}
