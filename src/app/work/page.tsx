import type { Metadata } from "next";
import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowRightIcon, MailIcon } from "@/components/Icons";
import { ProfileCards } from "@/components/ProfileCards";
import { ProjectCard } from "@/components/ProjectCard";
import { buildMailtoUrl, siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Portfolio and case study space for ${siteContent.owner.name}.`,
};

export default function WorkPage() {
  const hasProjects = siteContent.projects.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.work.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-5xl">
          {siteContent.work.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B8B8C4] sm:text-lg">
          {siteContent.work.lead}
        </p>
      </div>

      {hasProjects ? (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteContent.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <section
          aria-label="Portfolio status"
          className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#131319] to-[#0D0D12] p-8 sm:p-12"
        >
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#191923] px-3.5 py-1.5 text-xs font-medium text-[#FF88BC]">
                <span>Case studies upcoming</span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
                {siteContent.work.emptyStateTitle}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#B8B8C4] sm:text-base">
                {siteContent.work.emptyStateDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildMailtoUrl(
                    "Work Sample Request — Dolapo Oseni",
                    "Hi Dolapo,\n\nI would love to see relevant work samples for an upcoming project.\n",
                  )}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-5 py-3 text-sm font-semibold text-[#070709] shadow-[0_0_24px_rgba(255,71,148,0.28)] transition-all hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>Request work samples</span>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161F] px-5 py-3 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>Contact options</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-[#09090D] p-6 md:block">
              <DoMonogram size={76} decorative />
            </div>
          </div>
        </section>
      )}

      {/* Platform Profiles Reference */}
      <section className="mt-16 border-t border-white/10 pt-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
            External Profiles
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7]">
            Explore profiles on freelance marketplaces
          </h2>
        </div>

        <ProfileCards profiles={siteContent.profiles} />
      </section>
    </div>
  );
}
