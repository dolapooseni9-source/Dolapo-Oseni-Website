import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactActionsPanel } from "@/components/ContactActionsPanel";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowRightIcon } from "@/components/Icons";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteContent.owner.name} and how to get in touch for freelance collaborations.`,
};

export default function AboutPage() {
  const portraitSrc = siteContent.about.portrait.src.trim();
  const hasPortrait = portraitSrc.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      {/* Page Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.about.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-5xl">
          {siteContent.about.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B8B8C4] sm:text-lg">
          {siteContent.about.lead}
        </p>
      </div>

      {/* Portrait + Biography Split */}
      <div className="mt-14 grid items-start gap-10 border-b border-white/10 pb-18 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#111116] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            {hasPortrait ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={portraitSrc}
                  alt={siteContent.about.portrait.alt || `Portrait of ${siteContent.owner.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_20%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-[#070709]/15"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/12 bg-[#09090D]/80 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F7]">
                      {siteContent.owner.name}
                    </p>
                    <p className="text-[11px] text-[#B8B8C4]">
                      {siteContent.owner.roleLine}
                    </p>
                  </div>
                  <DoMonogram size={28} decorative />
                </div>
              </div>
            ) : (
              <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#15151D] to-[#0B0B0F] p-8">
                <div
                  aria-hidden="true"
                  className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#FF3B8B]/16 blur-3xl"
                />

                <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-white/12 bg-[#09090D] shadow-[0_0_50px_rgba(255,59,139,0.16)]">
                  <DoMonogram
                    size={108}
                    title={`${siteContent.owner.name} DO monogram graphic`}
                  />
                </div>

                <div className="relative mt-6 text-center">
                  <p className="text-sm font-semibold tracking-tight text-[#F5F5F7]">
                    {siteContent.owner.name}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1B2]">
                    {siteContent.owner.roleLine}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F7]">
            Biography
          </h2>

          <div className="mt-6 space-y-5">
            {siteContent.about.bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#C4C4D0] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/10 pt-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-5 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>Explore portfolio</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB1D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>View all freelance profiles</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Contact Options */}
      <section className="pt-16">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
            Direct contact options
          </h2>
        </div>

        <ContactActionsPanel />
      </section>
    </div>
  );
}
