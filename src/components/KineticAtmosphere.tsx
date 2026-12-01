"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

/**
 * Additive interactive kinetic canvas overlay.
 * Layers silky pointer ribbon trails and click/tap shockwave sparks on top of
 * the existing ambient 3D particle canvas without altering it.
 * Disabled automatically under `prefers-reduced-motion: reduce`.
 */
export function KineticAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const trail: TrailPoint[] = [];
    const rings: ShockwaveRing[] = [];
    const sparks: BurstSpark[] = [];
    const sparkPalette = ["#FF3B8B", "#FF88BC", "#FFC2DD", "#F6F6F9"];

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

    const spawnBurst = (x: number, y: number) => {
      rings.push({
        x,
        y,
        radius: 6,
        maxRadius: 72,
        alpha: 0.85,
      });

      const sparkCount = 12;
      for (let i = 0; i < sparkCount; i += 1) {
        const angle = (i / sparkCount) * Math.PI * 2 + Math.random() * 0.35;
        const speed = 1.6 + Math.random() * 3.1;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 1.8,
          life: 1,
          color: sparkPalette[i % sparkPalette.length],
        });
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      trail.push({
        x: event.clientX,
        y: event.clientY,
        life: 1,
      });
      if (trail.length > 26) {
        trail.shift();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      spawnBurst(event.clientX, event.clientY);
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const render = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Update & draw tapered luminous cursor ribbon
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        trail[i].life -= 0.045;
        if (trail[i].life <= 0) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 1) {
        ctx.lineCap = "round";
        for (let i = 1; i < trail.length; i += 1) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const ratio = i / trail.length;
          const alpha = Math.max(0, curr.life * ratio * 0.42);
          ctx.strokeStyle = `rgba(255, 71, 148, ${alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.8, ratio * 3.2);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }

      // Update & draw expanding shockwave rings
      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const r = rings[i];
        r.radius += (r.maxRadius - r.radius) * 0.14 + 0.9;
        r.alpha -= 0.032;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          rings.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(255, 136, 188, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Update & draw drifting spark particles
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.95;
        s.vy *= 0.95;
        s.life -= 0.034;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.cancelAnimationFrame(rafId);
        trail.length = 0;
        rings.length = 0;
        sparks.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
