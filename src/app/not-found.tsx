import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/12 bg-[#121218]">
        <DoMonogram size={52} decorative />
      </div>

      <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8B8C4] sm:text-base">
        The link you followed may be outdated or unavailable. Return to the home
        page to explore Dolapo Oseni&apos;s portfolio.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span>Back to home</span>
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
