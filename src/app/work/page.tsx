import type { Metadata } from "next";
import Link from "next/link";
import { ConceptCard } from "@/components/ConceptCard";
import { DoMonogram } from "@/components/DoMonogram";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { ProfileCards } from "@/components/ProfileCards";
import { ProjectCard } from "@/components/ProjectCard";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Work samples, Google Drive portfolio folder, and self-initiated concept projects by ${siteContent.owner.name}.`,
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
        <section
          aria-label="External Google Drive portfolio samples"
          className="relative overflow-hidden rounded-3xl border border-[#FF3B8B]/30 bg-gradient-to-r from-[#17111C] via-[#111117] to-[#0E0E14] p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#FF3B8B]/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF88BC]">
                Shared Samples Folder
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9]">
                Explore additional work samples on Google Drive
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B9B9C7]">
                Open my shared Drive folder in a new tab to browse additional
                deliverables and samples directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href={siteContent.googleDrive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.3)] transition-all hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

            <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-[#09090D] p-5 md:block">
              <DoMonogram size={68} decorative />
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Self-Initiated Concept Studies */}
      <section className="mt-16 border-t border-white/10 pt-14">
        <MotionReveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
              {siteContent.work.conceptsEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-3xl">
              {siteContent.work.conceptsHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
              {siteContent.work.conceptsLead}
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {siteContent.concepts.map((concept, index) => (
            <MotionReveal key={concept.id} delayMs={index * 90}>
              <ConceptCard concept={concept} />
            </MotionReveal>
          ))}
        </div>
      </section>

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
      <section className="mt-16 border-t border-white/10 pt-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
            External Profiles
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9]">
            Explore profiles on freelance marketplaces
          </h2>
        </div>

        <ProfileCards profiles={siteContent.profiles} />
      </section>
    </div>
  );
}
