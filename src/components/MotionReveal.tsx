"use client";

import { useEffect, useRef } from "react";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Progressive scroll-reveal container:
 * - Content renders visible in SSR so crawlers and no-JS visitors always see everything.
 * - Below-the-fold items subtly rise into view on scroll using IntersectionObserver,
 *   while honoring `prefers-reduced-motion: reduce`.
 */
export function MotionReveal({
  children,
  className = "",
  delayMs = 0,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.revealState = "visible";
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) {
      el.dataset.revealState = "visible";
      return;
    }

    el.dataset.revealState = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.revealState = "visible";
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}
