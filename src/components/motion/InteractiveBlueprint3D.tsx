"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";

/**
 * Interactive 3D Blueprint Topographic Surface
 * - A calm, architectural Three.js wireframe terrain + floating vertex nodes
 * - Reacts smoothly to cursor hover (gentle gravitational elevation & ripple)
 * - Tilts subtly in 3D space with page scroll progress
 * - Adapts colors automatically between Daylight Paper (#F6F7F4) and Slate Dark (#0F1216)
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

    // Respect reduced motion preferences
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();

    const width = window.innerWidth;
    const height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 6.2, 12.5);
    camera.lookAt(0, -0.5, 0);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subdivided plane for the architectural topographic mesh
    const planeW = 34;
    const planeD = 26;
    const segX = 48;
    const segY = 36;

    const geometry = new THREE.PlaneGeometry(planeW, planeD, segX, segY);
    geometry.rotateX(-Math.PI / 2);

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const count = posAttr.count;
    const baseXZ = new Float32Array(count * 2);
    const heights = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      baseXZ[i * 2] = posAttr.getX(i);
      baseXZ[i * 2 + 1] = posAttr.getZ(i);
    }

    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Clean wireframe lines
    const wireMaterial = new THREE.MeshBasicMaterial({
      wireframe: true,
      transparent: true,
      opacity: 0.22,
      vertexColors: true,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, wireMaterial);
    mesh.position.y = -2.2;
    scene.add(mesh);

    // Crisp vertex points for depth perception (subtle architectural nodes)
    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.095,
      transparent: true,
      opacity: 0.55,
      vertexColors: true,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, pointsMaterial);
    points.position.y = -2.19;
    scene.add(points);

    // Pointer tracking mapped onto the 3D ground plane via raycasting
    const pointerNDC = new THREE.Vector2(99, 99);
    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.2);
    const targetHit = new THREE.Vector3(99, -2.2, 99);
    const smoothHit = new THREE.Vector3(0, -2.2, 0);
    let hoverStrength = 0;
    let targetHover = 0;

    let scrollProgress = 0;
    let smoothScroll = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetHover = 1;
    };

    const handlePointerLeave = () => {
      targetHover = 0;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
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

    // Reusable colors for light & dark themes
    const baseColor = new THREE.Color();
    const blueColor = new THREE.Color();
    const amberColor = new THREE.Color();
    const tmpColor = new THREE.Color();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = prefersReduced ? 0 : clock.getElapsedTime();

      // Smooth pointer ground intersection
      raycaster.setFromCamera(pointerNDC, camera);
      const intersected = raycaster.ray.intersectPlane(groundPlane, targetHit);
      if (intersected) {
        smoothHit.x += (targetHit.x - smoothHit.x) * 0.085;
        smoothHit.z += (targetHit.z - smoothHit.z) * 0.085;
      }
      hoverStrength += (targetHover - hoverStrength) * 0.06;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      // Theme palette
      const dark = isDarkRef.current;
      if (dark) {
        baseColor.set("#334155");
        blueColor.set("#60A5FA");
        amberColor.set("#E89B4C");
        wireMaterial.opacity = 0.28;
        pointsMaterial.opacity = 0.62;
      } else {
        baseColor.set("#94A3B8");
        blueColor.set("#2563EB");
        amberColor.set("#C26D1F");
        wireMaterial.opacity = 0.26;
        pointsMaterial.opacity = 0.58;
      }

      // Subtle camera drift + scroll perspective shift
      camera.position.x = smoothHit.x * 0.065 * hoverStrength;
      camera.position.y = 6.2 - smoothScroll * 1.4;
      camera.position.z = 12.5 - smoothScroll * 2.1;
      camera.lookAt(
        smoothHit.x * 0.03 * hoverStrength,
        -0.5 - smoothScroll * 0.8,
        0
      );

      // Update mesh vertex heights and colors
      const colAttr = geometry.attributes.color as THREE.BufferAttribute;

      for (let i = 0; i < count; i++) {
        const x = baseXZ[i * 2];
        const z = baseXZ[i * 2 + 1];

        // Gentle topographic base waves + scroll phase shift
        const wave =
          Math.sin(x * 0.28 + t * 0.42 + smoothScroll * 2.4) * 0.55 +
          Math.cos(z * 0.34 - t * 0.31) * 0.48 +
          Math.sin((x + z) * 0.16 + t * 0.22) * 0.35;

        // Cursor hover localized ripple + smooth dome lift
        const dx = x - smoothHit.x;
        const dz = z - smoothHit.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        const radius = 5.4;
        const influence = Math.max(0, 1 - dist / radius);
        const smoothInf = influence * influence * (3 - 2 * influence);
        const ripple =
          Math.sin(dist * 1.9 - t * 3.8) * 0.28 * smoothInf * hoverStrength;
        const lift = 1.65 * smoothInf * hoverStrength;

        const y = wave + lift + ripple;
        heights[i] = y;
        posAttr.setY(i, y);

        // Color blend: neutral drafting base -> blue ridge -> warm amber cursor core
        const ridgeMix = Math.min(1, Math.max(0, (y + 0.5) / 2.6));
        tmpColor.copy(baseColor).lerp(blueColor, ridgeMix * 0.7);
        tmpColor.lerp(amberColor, smoothInf * hoverStrength * 0.85);

        colAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // Subtle rotation driven by scroll
      mesh.rotation.y = smoothScroll * 0.14;
      points.rotation.y = smoothScroll * 0.14;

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
      wireMaterial.dispose();
      pointsMaterial.dispose();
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
