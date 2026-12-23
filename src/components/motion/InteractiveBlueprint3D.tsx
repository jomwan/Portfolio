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

  attribute float aSize;
  attribute float aPhase;
  attribute float aLayer;

  varying float vHover;
  varying float vLayer;

  void main() {
    vec3 pos = position;

    // Gentle floating drift on GPU
    pos.x += sin(uTime * 0.25 + aPhase) * 0.22;
    pos.y += cos(uTime * 0.22 + aPhase * 1.3) * 0.18;

    // Scroll-linked parallax & subtle harmonic wave
    pos.y += uScroll * (2.6 + aLayer * 3.8);
    pos.y = mod(pos.y + 9.0, 18.0) - 9.0;
    pos.z += sin(pos.x * 0.35 + uScroll * 5.0 + aPhase) * 0.45 * aLayer;

    // Soft orbital twist as you scroll down
    float angle = uScroll * 0.35 * (aLayer - 0.5);
    float cs = cos(angle);
    float sn = sin(angle);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(clipPos.w, 0.001);

    // Cursor hover interaction in normalized screen space
    vec2 toMouse = ndc - uMouse;
    float dist = length(toMouse);
    float radius = 0.28;
    float hover = smoothstep(radius, 0.0, dist) * uMouseActive;

    // Gentle radial push + forward lift on hover
    vec2 pushDir = dist > 0.0001 ? toMouse / dist : vec2(0.0);
    mvPosition.xy += pushDir * hover * 0.85;
    mvPosition.z += hover * 0.9;

    vHover = hover;
    vLayer = aLayer;

    gl_Position = projectionMatrix * mvPosition;
    float size = (aSize + hover * 2.2) * uPixelRatio;
    gl_PointSize = clamp(size * (12.0 / max(-mvPosition.z, 1.0)), 1.2, 8.5);
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform vec3 uHoverColor;
  uniform float uOpacity;

  varying float vHover;
  varying float vLayer;

  void main() {
    // Crisp soft circle
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.12, d);

    vec3 color = mix(uBaseColor, uAccentColor, vLayer * 0.72);
    color = mix(color, uHoverColor, vHover * 0.95);

    float alpha = soft * (uOpacity + vHover * 0.45);
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * GPU-Accelerated 5,000-Particle Blueprint Field
 * - Zero CPU per-frame vertex loops (everything runs in GLSL shaders)
 * - Smooth cursor hover push & warm amber highlight
 * - Continuous scroll parallax, depth wave & gentle orbital twist
 * - Syncs with Light (#F6F7F4) and Dark (#0F1216) themes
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

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 60);
    camera.position.set(0, 0, 12.5);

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

    // Precompute 5,000 particle attributes once
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);
    const layers = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      sizes[i] = 1.6 + Math.random() * 2.2;
      phases[i] = Math.random() * Math.PI * 2;
      layers[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aLayer", new THREE.BufferAttribute(layers, 1));

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uMouseActive: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uBaseColor: { value: new THREE.Color("#94A3B8") },
      uAccentColor: { value: new THREE.Color("#2563EB") },
      uHoverColor: { value: new THREE.Color("#C26D1F") },
      uOpacity: { value: 0.42 },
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

    // Smooth input targets (only 3 scalar values updated on CPU per frame)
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

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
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
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      uniforms.uTime.value = t;
      uniforms.uScroll.value = smoothScroll;
      uniforms.uMouse.value.copy(smoothMouse);
      uniforms.uMouseActive.value = smoothActive;

      const dark = isDarkRef.current;
      if (dark) {
        uniforms.uBaseColor.value.set("#475569");
        uniforms.uAccentColor.value.set("#60A5FA");
        uniforms.uHoverColor.value.set("#E89B4C");
        uniforms.uOpacity.value = 0.5;
      } else {
        uniforms.uBaseColor.value.set("#94A3B8");
        uniforms.uAccentColor.value.set("#2563EB");
        uniforms.uHoverColor.value.set("#C26D1F");
        uniforms.uOpacity.value = 0.44;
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
