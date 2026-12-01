"use client";

import { useEffect, useRef } from "react";

/**
 * Glowing pink precision ring cursor for fine-pointer desktop screens.
 * - Expands gently over interactive elements (links, buttons).
 * - Automatically disabled on touch devices and when `prefers-reduced-motion: reduce` is enabled.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let activeHover = false;
    let rafId = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!visible) {
        visible = true;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
      }

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, summary"),
      );
      if (interactive !== activeHover) {
        activeHover = interactive;
        ring.dataset.hover = interactive ? "true" : "false";
      }
    };

    const onMouseLeave = () => {
      visible = false;
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
        activeHover ? 1.55 : 1
      })`;

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        data-hover="false"
        className="custom-cursor-ring pointer-events-none fixed left-0 top-0 z-50 h-8 w-8 rounded-full border border-[#FF4794]/70 opacity-0 shadow-[0_0_18px_rgba(255,71,148,0.3)] transition-[width,height,border-color,opacity,background-color] duration-200 data-[hover=true]:border-[#FF88BC] data-[hover=true]:bg-[#FF3B8B]/10"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-1.5 w-1.5 rounded-full bg-[#FF88BC] opacity-0 transition-opacity duration-200"
      />
    </>
  );
}
