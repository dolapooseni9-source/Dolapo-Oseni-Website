import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactActionsPanel } from "@/components/ContactActionsPanel";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteContent.owner.name}, explore services, and get in touch for freelance collaborations.`,
};

export default function AboutPage() {
  const portraitSrc = siteContent.about.portrait.src.trim();
  const hasPortrait = portraitSrc.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="animate-fade-rise max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.about.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-5xl">
          {siteContent.about.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B9B9C7] sm:text-lg">
          {siteContent.about.lead}
        </p>
      </div>

      {/* Portrait Reveal + Biography Split */}
      <div className="mt-14 grid items-start gap-10 border-b border-white/10 pb-18 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-5">
          <div
            aria-hidden="true"
            className="orbit-slow pointer-events-none absolute -left-8 -top-8 hidden h-32 w-32 rounded-full border border-[#FF3B8B]/20 lg:block"
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF88BC] shadow-[0_0_12px_#FF88BC]" />
          </div>

          <div className="card-aura-frame group animate-image-reveal relative overflow-hidden rounded-3xl border border-white/14 bg-[#111117] shadow-[0_24px_75px_rgba(255,59,139,0.14)] transition-all duration-300 hover:border-[#FF3B8B]/50">
            {hasPortrait ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={portraitSrc}
                  alt={
                    siteContent.about.portrait.alt ||
                    `Portrait of ${siteContent.owner.name}`
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-[#070709]/15"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/12 bg-[#09090D]/85 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#F6F6F9]">
                      <span
                        aria-hidden="true"
                        className="radar-ping relative inline-flex h-2 w-2 rounded-full bg-[#FF3B8B]"
                      />
                      <span>{siteContent.owner.name}</span>
                    </p>
                    <p className="text-[11px] text-[#B9B9C7]">
                      {siteContent.owner.roleLine}
                    </p>
                  </div>
                  <DoMonogram size={28} decorative />
                </div>
              </div>
            ) : (
              <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#15151D] to-[#0B0B0F] p-8">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-white/12 bg-[#09090D]">
                  <DoMonogram
                    size={108}
                    title={`${siteContent.owner.name} DO monogram graphic`}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="animate-fade-rise animate-delay-1 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F6F6F9]">
            Biography
          </h2>

          <div className="mt-6 space-y-5">
            {siteContent.about.bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#C4C4D2] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3.5 border-t border-white/10 pt-8">
            <a
              href={siteContent.googleDrive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer cta-pulse-halo inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-5 py-2.5 text-sm font-semibold text-[#070709] shadow-[0_0_24px_rgba(255,71,148,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{siteContent.googleDrive.buttonLabel}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-5 py-2.5 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>Open Portfolio page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Contact Options */}
      <MotionReveal className="pt-16">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-3xl">
            Direct contact options
          </h2>
        </div>

        <ContactActionsPanel />
      </MotionReveal>
    </div>
  );
}
