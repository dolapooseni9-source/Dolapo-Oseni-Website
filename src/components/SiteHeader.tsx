"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/Icons";
import {
  buildMailtoUrl,
  hasRealCalendlyUrl,
  siteContent,
} from "@/data/siteContent";
import { getNavItems } from "@/lib/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const navItems = getNavItems();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const menuId = useId();
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const callHref = hasRealCalendlyUrl()
    ? siteContent.owner.calendlyUrl.trim()
    : buildMailtoUrl(
        siteContent.contact.callRequestSubject,
        siteContent.contact.callRequestBody,
      );
  const callIsExternal = hasRealCalendlyUrl();
  const callLabel = callIsExternal
    ? siteContent.contact.callConfiguredLabel
    : siteContent.contact.callFallbackLabel;

  // Close on Escape and return focus to toggle button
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

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5EA0]"
          aria-label={`${siteContent.owner.name} — Home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#121218] transition-colors duration-200 group-hover:border-[#FF3B8B]/60">
            <DoMonogram size={30} decorative />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#F5F5F7] sm:text-[15px]">
              {siteContent.owner.name}
            </span>
            <span className="text-[11px] font-medium tracking-[0.06em] text-[#A1A1B2]">
              {siteContent.owner.roleLine}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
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
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                  isActive
                    ? "bg-white/8 text-[#F5F5F7]"
                    : "text-[#B8B8C4] hover:bg-white/5 hover:text-[#F5F5F7]"
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-1 h-px bg-gradient-to-r from-transparent via-[#FF3B8B] to-transparent"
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
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF4794] px-4 py-2 text-sm font-semibold text-[#070709] shadow-[0_0_24px_rgba(255,71,148,0.28)] transition-all duration-200 hover:bg-[#FF63A4] hover:shadow-[0_0_32px_rgba(255,71,148,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{callLabel}</span>
            {callIsExternal ? <ArrowUpRightIcon className="h-3.5 w-3.5" /> : null}
          </a>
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#121218] text-[#F5F5F7] transition-colors hover:border-[#FF3B8B]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] md:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Accessible mobile menu */}
      {mobileOpen ? (
        <div
          id={menuId}
          className="border-t border-white/10 bg-[#0B0B0F] px-5 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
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
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                    isActive
                      ? "border border-[#FF3B8B]/40 bg-[#16161D] text-[#F5F5F7]"
                      : "border border-transparent text-[#C4C4D0] hover:bg-white/5 hover:text-[#F5F5F7]"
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

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={callHref}
              target={callIsExternal ? "_blank" : undefined}
              rel={callIsExternal ? "noopener noreferrer" : undefined}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4794] px-5 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{callLabel}</span>
              {callIsExternal ? <ArrowUpRightIcon className="h-4 w-4" /> : null}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
