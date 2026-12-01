"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/Icons";
import {
  buildGmailComposeUrl,
  hasRealCalendlyUrl,
  siteContent,
} from "@/data/siteContent";
import { getNavItems } from "@/lib/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const navItems = getNavItems();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const mobileOpen = openForPath === pathname;
  const menuId = useId();
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const isCalendlyReady = hasRealCalendlyUrl();
  const callHref = isCalendlyReady
    ? siteContent.owner.calendlyUrl.trim()
    : buildGmailComposeUrl(
        siteContent.contact.callRequestSubject,
        siteContent.contact.callRequestBody,
      );
  const callIsExternal = true;
  const callLabel = isCalendlyReady
    ? siteContent.contact.callConfiguredLabel
    : siteContent.contact.callFallbackLabel;

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const ringRadius = 17;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollProgress);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#060608]/88 backdrop-blur-xl"
          : "border-b border-white/6 bg-[#060608]/65 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5EA0]"
          aria-label={`${siteContent.owner.name} — Home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#111117] transition-all duration-200 group-hover:border-[#FF3B8B]/65 group-hover:shadow-[0_0_20px_rgba(255,59,139,0.2)]">
            <DoMonogram size={30} decorative />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#F6F6F9] sm:text-[15px]">
              {siteContent.owner.name}
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.04em] text-[#A1A1B2] sm:block">
              {siteContent.owner.roleLine}
            </span>
          </span>
        </Link>

        {/* Desktop navigation — condenses into frosted pill on scroll */}
        <nav
          aria-label="Primary"
          className={`hidden items-center gap-1 rounded-full px-1.5 py-1 transition-all duration-300 md:flex ${
            scrolled
              ? "border border-white/12 bg-[#111117]/90 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
              : "border border-transparent bg-transparent"
          }`}
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] lg:px-3.5 lg:text-sm ${
                  isActive
                    ? "bg-white/10 text-[#F6F6F9]"
                    : "text-[#B9B9C7] hover:bg-white/5 hover:text-[#F6F6F9]"
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#FF3B8B] to-transparent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={callHref}
            target={callIsExternal ? "_blank" : undefined}
            rel={callIsExternal ? "noopener noreferrer" : undefined}
            className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-[#FF4794] px-4 py-2 text-sm font-semibold text-[#070709] shadow-[0_0_24px_rgba(255,71,148,0.28)] transition-all duration-200 hover:bg-[#FF63A4] hover:shadow-[0_0_32px_rgba(255,71,148,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{callLabel}</span>
            {callIsExternal ? <ArrowUpRightIcon className="h-3.5 w-3.5" /> : null}
          </a>

          {/* Subtle scroll progress ring on desktop */}
          <div
            aria-hidden="true"
            className="relative hidden h-9 w-9 items-center justify-center lg:flex"
            title="Scroll progress"
          >
            <svg className="h-9 w-9 -rotate-90" viewBox="0 0 40 40">
              <circle
                cx="20"
                cy="20"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <circle
                cx="20"
                cy="20"
                r={ringRadius}
                fill="none"
                stroke="#FF4794"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <span className="absolute h-1.5 w-1.5 rounded-full bg-[#FF88BC]" />
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() =>
            setOpenForPath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#111117] text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] md:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Frosted mobile navigation panel */}
      {mobileOpen ? (
        <div
          id={menuId}
          className="border-t border-white/10 bg-[#08080D]/98 px-5 pb-7 pt-5 backdrop-blur-2xl md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenForPath(null)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                    isActive
                      ? "border border-[#FF3B8B]/45 bg-[#15151E] text-[#F6F6F9]"
                      : "border border-transparent text-[#C4C4D2] hover:bg-white/5 hover:text-[#F6F6F9]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#FF3B8B]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#FF3B8B]/40 to-transparent" />

          <div className="space-y-3">
            <a
              href={callHref}
              target={callIsExternal ? "_blank" : undefined}
              rel={callIsExternal ? "noopener noreferrer" : undefined}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4794] px-5 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{callLabel}</span>
              {callIsExternal ? <ArrowUpRightIcon className="h-4 w-4" /> : null}
            </a>

            <div className="text-center">
              <a
                href={buildGmailComposeUrl("Portfolio Inquiry — Dolapo Oseni")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1B2] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#FF88BC]"
              >
                <span>{siteContent.owner.email}</span>
                <ArrowUpRightIcon className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
      {/* Scroll progress laser hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#FF3B8B] via-[#FF88BC] to-[#FF3B8B] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
