"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";

const PARTICLE_COUNT = 5000;

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uPixelRatio;

  attribute vec3 aPosSphere;
  attribute vec3 aPosHelix;
  attribute vec3 aPosLattice;
  attribute float aSize;
  attribute float aPhase;
  attribute float aGlyph;

  varying float vHover;
  varying float vGlyph;
  varying float vMix;

  mat2 rot2d(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    // 4 sculpted 3D formations morphed continuously by page scroll (0.0 -> 1.0):
    //   0.00 : Twisted Torus Knot (position)
    //   0.33 : Fibonacci Geodesic Sphere (aPosSphere)
    //   0.66 : Double-Helix Data Ribbon (aPosHelix)
    //   1.00 : 3D Blueprint Lattice Cube (aPosLattice)
    float s = clamp(uScroll, 0.0, 1.0) * 3.0;

    float t1 = smoothstep(0.0, 1.0, clamp(s, 0.0, 1.0));
    float t2 = smoothstep(0.0, 1.0, clamp(s - 1.0, 0.0, 1.0));
    float t3 = smoothstep(0.0, 1.0, clamp(s - 2.0, 0.0, 1.0));

    vec3 pos = mix(position, aPosSphere, t1);
    pos = mix(pos, aPosHelix, t2);
    pos = mix(pos, aPosLattice, t3);

    // Subtle organic breathing motion on GPU
    pos.x += sin(uTime * 0.45 + aPhase) * 0.11;
    pos.y += cos(uTime * 0.38 + aPhase * 1.2) * 0.11;
    pos.z += sin(uTime * 0.32 + aPhase * 0.8) * 0.11;

    // Gentle 3D rotation driven by time + scroll
    float yaw = uTime * 0.11 + uScroll * 2.3;
    float pitch = sin(uTime * 0.14) * 0.22 + (uScroll - 0.5) * 0.65;
    pos.xz = rot2d(yaw) * pos.xz;
    pos.yz = rot2d(pitch) * pos.yz;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(clipPos.w, 0.001);

    // Cursor hover magnetic swirl + radial scatter in screen space
    vec2 toMouse = ndc - uMouse;
    float dist = length(toMouse);
    float radius = 0.32;
    float hover = smoothstep(radius, 0.0, dist) * uMouseActive;

    vec2 radial = dist > 0.0001 ? toMouse / dist : vec2(0.0);
    vec2 tangent = vec2(-radial.y, radial.x);
    mvPosition.xy += (radial * 0.82 + tangent * 0.55) * hover;
    mvPosition.z += hover * 1.15;

    vHover = hover;
    vGlyph = aGlyph;
    vMix = fract(aPhase * 0.3183);

    gl_Position = projectionMatrix * mvPosition;
    float size = (aSize + hover * 2.8) * uPixelRatio;
    gl_PointSize = clamp(size * (13.5 / max(-mvPosition.z, 1.0)), 2.2, 12.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform vec3 uHoverColor;
  uniform float uOpacity;

  varying float vHover;
  varying float vGlyph;
  varying float vMix;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float alphaShape = 0.0;

    // 4 crisp architectural micro-shapes per particle:
    //   0 : Diamond (rotated square)
    //   1 : Blueprint Crosshair (+)
    //   2 : Hollow Micro-Ring (o)
    //   3 : Crisp Rounded Square
    if (vGlyph < 0.5) {
      // Diamond
      float manhattan = abs(uv.x) + abs(uv.y);
      alphaShape = 1.0 - smoothstep(0.38, 0.48, manhattan);
    } else if (vGlyph < 1.5) {
      // Crosshair (+)
      float armX = (1.0 - smoothstep(0.08, 0.14, abs(uv.y))) * (1.0 - smoothstep(0.38, 0.46, abs(uv.x)));
      float armY = (1.0 - smoothstep(0.08, 0.14, abs(uv.x))) * (1.0 - smoothstep(0.38, 0.46, abs(uv.y)));
      alphaShape = max(armX, armY);
    } else if (vGlyph < 2.5) {
      // Hollow Ring
      float r = length(uv);
      alphaShape = smoothstep(0.20, 0.28, r) * (1.0 - smoothstep(0.40, 0.48, r));
    } else {
      // Crisp Square
      float box = max(abs(uv.x), abs(uv.y));
      alphaShape = 1.0 - smoothstep(0.32, 0.42, box);
    }

    if (alphaShape < 0.03) discard;

    vec3 color = mix(uBaseColor, uAccentColor, vMix * 0.85);
    color = mix(color, uHoverColor, vHover * 0.95);

    float alpha = alphaShape * (uOpacity + vHover * 0.48);
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * GPU-Accelerated 5,000-Particle Multi-Shape Morph & Architectural Micro-Glyphs
 * - Particles render as 4 crisp blueprint glyphs (diamond, + crosshair, ring, square)
 * - Collectively morph across 4 sculpted 3D formations as you scroll:
 *     1. Twisted Torus Knot  ->  2. Fibonacci Sphere  ->  3. Double Helix  ->  4. 3D Lattice Cube
 * - Cursor hover creates a smooth magnetic swirl + warm amber illumination
 * - 100% GPU shader interpolation (zero per-frame CPU particle loops)
 */
export default function InteractiveBlueprint3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(false);

  useEffect(() => {
    isDarkRef.current = resolvedTheme === "dark";
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const width = window.innerWidth;
    const height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 60);
    camera.position.set(0, 0, 14.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Precompute 4 distinct 3D target formations once at startup
    const posTorus = new Float32Array(PARTICLE_COUNT * 3);
    const posSphere = new Float32Array(PARTICLE_COUNT * 3);
    const posHelix = new Float32Array(PARTICLE_COUNT * 3);
    const posLattice = new Float32Array(PARTICLE_COUNT * 3);

    const sizes = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);
    const glyphs = new Float32Array(PARTICLE_COUNT);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const gridSide = Math.ceil(Math.cbrt(PARTICLE_COUNT)); // 18

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const u = i / PARTICLE_COUNT;

      // 1. Twisted Torus Knot + ambient halo
      const pAngle = u * Math.PI * 2 * 3;
      const qAngle = u * Math.PI * 2 * 7;
      const tubeSpread = 0.55 + Math.random() * 0.65;
      const rKnot = 4.2 + Math.cos(qAngle) * 1.35;
      posTorus[i3] =
        rKnot * Math.cos(pAngle) + (Math.random() - 0.5) * tubeSpread;
      posTorus[i3 + 1] =
        rKnot * Math.sin(pAngle) * 0.78 + (Math.random() - 0.5) * tubeSpread;
      posTorus[i3 + 2] =
        Math.sin(qAngle) * 2.1 + (Math.random() - 0.5) * tubeSpread;

      // 2. Fibonacci Geodesic Sphere (layered dual shell)
      const shell = i % 5 === 0 ? 3.1 : 5.3;
      const yNorm = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = goldenAngle * i;
      const jitter = (Math.random() - 0.5) * 0.24;
      posSphere[i3] = Math.cos(theta) * radAtY * shell + jitter;
      posSphere[i3 + 1] = yNorm * shell + jitter;
      posSphere[i3 + 2] = Math.sin(theta) * radAtY * shell + jitter;

      // 3. Double-Helix Architectural Wave
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const hT = (u - 0.5) * 15.5;
      const hAngle = u * Math.PI * 8 + strand;
      const rungMix = i % 9 === 0 ? Math.random() : 1;
      const hRad = 3.2 * rungMix;
      posHelix[i3] = hT;
      posHelix[i3 + 1] =
        Math.cos(hAngle) * hRad + (Math.random() - 0.5) * 0.32;
      posHelix[i3 + 2] =
        Math.sin(hAngle) * hRad + (Math.random() - 0.5) * 0.32;

      // 4. 3D Isometric Blueprint Lattice Cube
      const gx = i % gridSide;
      const gy = Math.floor(i / gridSide) % gridSide;
      const gz = Math.floor(i / (gridSide * gridSide));
      const spacing = 0.62;
      const half = ((gridSide - 1) * spacing) / 2;
      posLattice[i3] = gx * spacing - half + (Math.random() - 0.5) * 0.08;
      posLattice[i3 + 1] = gy * spacing - half + (Math.random() - 0.5) * 0.08;
      posLattice[i3 + 2] = gz * spacing - half + (Math.random() - 0.5) * 0.08;

      sizes[i] = 2.6 + Math.random() * 2.6;
      phases[i] = Math.random() * Math.PI * 2;
      glyphs[i] = i % 4; // 0: diamond, 1: +, 2: ring, 3: square
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(posTorus, 3));
    geometry.setAttribute(
      "aPosSphere",
      new THREE.BufferAttribute(posSphere, 3)
    );
    geometry.setAttribute("aPosHelix", new THREE.BufferAttribute(posHelix, 3));
    geometry.setAttribute(
      "aPosLattice",
      new THREE.BufferAttribute(posLattice, 3)
    );
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aGlyph", new THREE.BufferAttribute(glyphs, 1));

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uMouseActive: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uBaseColor: { value: new THREE.Color("#64748B") },
      uAccentColor: { value: new THREE.Color("#2563EB") },
      uHoverColor: { value: new THREE.Color("#C26D1F") },
      uOpacity: { value: 0.52 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const targetMouse = new THREE.Vector2(99, 99);
    const smoothMouse = new THREE.Vector2(0, 0);
    let targetActive = 0;
    let smoothActive = 0;
    let targetScroll = 0;
    let smoothScroll = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetActive = 1;
    };

    const handlePointerLeave = () => {
      targetActive = 0;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = prefersReduced ? 0 : clock.getElapsedTime();

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.12;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.12;
      smoothActive += (targetActive - smoothActive) * 0.08;
      smoothScroll += (targetScroll - smoothScroll) * 0.065;

      uniforms.uTime.value = t;
      uniforms.uScroll.value = smoothScroll;
      uniforms.uMouse.value.copy(smoothMouse);
      uniforms.uMouseActive.value = smoothActive;

      const dark = isDarkRef.current;
      if (dark) {
        uniforms.uBaseColor.value.set("#64748B");
        uniforms.uAccentColor.value.set("#60A5FA");
        uniforms.uHoverColor.value.set("#F59E0B");
        uniforms.uOpacity.value = 0.58;
      } else {
        uniforms.uBaseColor.value.set("#64748B");
        uniforms.uAccentColor.value.set("#2563EB");
        uniforms.uHoverColor.value.set("#C26D1F");
        uniforms.uOpacity.value = 0.5;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    />
  );
}
