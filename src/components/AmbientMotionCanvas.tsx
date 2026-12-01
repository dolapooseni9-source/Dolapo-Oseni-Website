"use client";

import { useEffect, useRef } from "react";

interface Particle {
  u: number;
  v: number;
  speed: number;
  size: number;
  color: string;
}

/**
 * Interactive 3D-projected particle ribbon field rendered on an ambient fixed canvas.
 * - Reacts smoothly to scroll depth and pointer parallax.
 * - Automatically disables when `prefers-reduced-motion: reduce` is active
 *   or when the browser tab is hidden.
 */
export function AmbientMotionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = width < 768;
    const count = isMobile ? 75 : 150;
    const palette = [
      "rgba(255, 59, 139, 0.72)",
      "rgba(255, 136, 188, 0.62)",
      "rgba(246, 246, 249, 0.42)",
    ];

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      u: (i / count) * Math.PI * 2,
      v: ((i * 7) % count) * ((Math.PI * 2) / count),
      speed: 0.0028 + (i % 5) * 0.00045,
      size: 1.1 + (i % 3) * 0.65,
      color: palette[i % palette.length],
    }));

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let scrollFactor = 0;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / width - 0.5) * 2;
      targetMouseY = (event.clientY / height - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollFactor = window.scrollY / maxScroll;
    };

    handleResize();
    handleScroll();

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    let time = 0;

    const render = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      time += 0.014;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width * (isMobile ? 0.5 : 0.68) + mouseX * 26;
      const cy = height * 0.44 + mouseY * 18 - scrollFactor * 65;
      const majorR = Math.min(width, height) * (isMobile ? 0.28 : 0.25);
      const minorR = majorR * (0.42 + Math.sin(time * 0.6 + scrollFactor * 3) * 0.08);

      const rotY = time * 0.35 + mouseX * 0.45 + scrollFactor * 2.2;
      const rotX = 0.55 + Math.sin(time * 0.28) * 0.22 + mouseY * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected: Array<{ x: number; y: number; depth: number; size: number; color: string }> =
        [];

      for (const p of particles) {
        const u = p.u + time * p.speed * 18;
        const v = p.v + time * 0.7;

        // Twisted ribbon / torus mathematical curve
        const x0 = (majorR + minorR * Math.cos(v)) * Math.cos(u);
        const y0 = (majorR + minorR * Math.cos(v)) * Math.sin(u);
        const z0 = minorR * Math.sin(v) + Math.sin(u * 2 + time) * 28;

        // Rotate around Y then X
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const fov = 560;
        const scale = fov / (fov + z2 + 220);

        projected.push({
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          depth: scale,
          size: p.size * scale * 1.35,
          color: p.color,
        });
      }

      // Subtle connective filaments between adjacent ribbon particles
      ctx.lineWidth = 0.65;
      for (let i = 0; i < projected.length - 1; i += 1) {
        const a = projected[i];
        const b = projected[i + 1];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 5400) {
          const alpha = (1 - distSq / 5400) * 0.24 * a.depth;
          ctx.strokeStyle = `rgba(255, 71, 148, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const pt of projected) {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(0.7, pt.size), 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, width, height);
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}
