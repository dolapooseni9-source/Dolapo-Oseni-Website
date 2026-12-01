import type { Metadata } from "next";
import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { ProfileCards } from "@/components/ProfileCards";
import { ProjectCard } from "@/components/ProjectCard";
import { SpotlightCard } from "@/components/SpotlightCard";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Work samples and Google Drive portfolio folder for ${siteContent.owner.name}.`,
};

export default function WorkPage() {
  const hasProjects = siteContent.projects.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="animate-fade-rise max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.work.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-5xl">
          {siteContent.work.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B9B9C7] sm:text-lg">
          {siteContent.work.lead}
        </p>
      </div>

      {/* Google Drive Portfolio Folder Call to Action */}
      <MotionReveal className="mt-10">
        <SpotlightCard className="card-aura-frame rounded-3xl border border-[#FF3B8B]/32 bg-gradient-to-r from-[#17111C]/95 via-[#111117]/95 to-[#0E0E14]/95 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF88BC]">
                Shared Samples Folder
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-3xl">
                Explore work samples on Google Drive
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B9B9C7]">
                Open my shared Drive folder in a new tab to browse deliverables
                and work samples directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href={siteContent.googleDrive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer cta-pulse-halo inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{siteContent.googleDrive.buttonLabel}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161F] px-5 py-3 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>Request a custom sample</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative hidden shrink-0 items-center justify-center md:flex">
              <div
                aria-hidden="true"
                className="orbit-slow pointer-events-none absolute -inset-5 rounded-full border border-[#FF3B8B]/20"
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4794] shadow-[0_0_12px_#FF4794]" />
              </div>
              <div
                aria-hidden="true"
                className="orbit-fast pointer-events-none absolute -inset-2 rounded-full border border-dashed border-white/15"
              />
              <div className="float-gentle relative rounded-2xl border border-white/10 bg-[#09090D] p-6 shadow-[0_0_40px_rgba(255,59,139,0.16)]">
                <DoMonogram size={72} decorative />
              </div>
            </div>
          </div>
        </SpotlightCard>
      </MotionReveal>

      {hasProjects ? (
        <section className="mt-16 border-t border-white/10 pt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F6F6F9]">
            Client Projects
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {siteContent.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Platform Profiles Reference */}
      <MotionReveal className="mt-16 border-t border-white/10 pt-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
            External Profiles
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9]">
            Explore profiles on freelance marketplaces
          </h2>
        </div>

        <ProfileCards profiles={siteContent.profiles} />
      </MotionReveal>
    </div>
  );
}
