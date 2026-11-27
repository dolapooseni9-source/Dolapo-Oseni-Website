"use client";

import { useCallback, useEffect, useState } from "react";
import { DoMonogram } from "@/components/DoMonogram";

export const SPLASH_KEY = "do_portfolio_splash_seen";
export const SPLASH_DURATION_MS = 5000;

/**
 * Lightweight, CSS-driven entrance splash showcasing the connected DO monogram.
 * - Lasts 5 seconds (5000 ms) on first visit per browser session.
 * - Includes an interactive Skip button (and Escape shortcut).
 * - Respects prefers-reduced-motion and marks sessionStorage so it appears once per session.
 */
export function SplashScreen() {
  const [visible, setVisible] = useState(true);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing contexts.
    }
    document.documentElement.dataset.splash = "skip";
    setVisible(false);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const alreadySkipped =
      document.documentElement.dataset.splash === "skip" || mediaQuery.matches;

    if (alreadySkipped) {
      const immediate = window.setTimeout(dismiss, 0);
      return () => window.clearTimeout(immediate);
    }

    try {
      window.sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing contexts.
    }

    const timer = window.setTimeout(dismiss, SPLASH_DURATION_MS);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, [dismiss]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dolapo Oseni intro screen"
      data-testid="splash-screen"
      className="splash-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#070709] px-6"
    >
      <div className="splash-mark flex flex-col items-center gap-5">
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[#101015] p-6 shadow-[0_0_60px_rgba(255,59,139,0.22)]">
          <DoMonogram size={72} decorative />
          <div
            aria-hidden="true"
            className="mt-5 h-0.5 w-24 overflow-hidden rounded-full bg-white/10"
          >
            <div className="splash-progress h-full w-full origin-left bg-gradient-to-r from-[#FF3B8B] to-[#FF88BC]" />
          </div>
        </div>

        <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#B8B8C4]">
          Dolapo Oseni
        </span>

        <button
          type="button"
          onClick={dismiss}
          className="mt-1 inline-flex items-center justify-center rounded-full border border-white/20 bg-[#14141C] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F7] transition-colors hover:border-[#FF4794] hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
