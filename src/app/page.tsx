import Link from "next/link";
import { ConceptCard } from "@/components/ConceptCard";
import { DoMonogram } from "@/components/DoMonogram";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MailIcon,
} from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { ProfileCards } from "@/components/ProfileCards";
import { ProjectCard } from "@/components/ProjectCard";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { buildMailtoUrl, siteContent } from "@/data/siteContent";

export default function HomePage() {
  const hasProjects = siteContent.projects.length > 0;
  const hasReviews = siteContent.reviews.length > 0;

  return (
    <>
      {/* 1. Expressive Editorial Hero (no portrait/contact sidebar box per user screenshot) */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-55"
        />
        <div
          aria-hidden="true"
          className="ambient-drift pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#FF3B8B]/14 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#FF3B8B]/8 blur-[120px]"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32">
          <div className="animate-fade-rise inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/12 bg-[#101016]/90 px-4 py-1.5 text-xs font-medium text-[#D6D6E0]">
            <span className="inline-flex items-center gap-2 text-[#FF88BC]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FF3B8B] shadow-[0_0_10px_#FF3B8B]"
              />
              {siteContent.hero.eyebrow}
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>{siteContent.owner.availabilityLabel}</span>
          </div>

          <h1 className="animate-fade-rise animate-delay-1 mt-8 max-w-5xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#F6F6F9] sm:text-6xl lg:text-[4.5rem]">
            <span>{siteContent.hero.headlinePrefix}</span>
            <span className="text-gradient-pink">
              {siteContent.hero.headlineAccent}
            </span>
          </h1>

          <p className="animate-fade-rise animate-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-[#B9B9C7] sm:text-xl sm:leading-relaxed">
            {siteContent.hero.subheadline}
          </p>

          <div className="animate-fade-rise animate-delay-3 mt-10 flex flex-wrap items-center gap-3.5">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_32px_rgba(255,71,148,0.34)] transition-all duration-200 hover:bg-[#FF63A4] hover:shadow-[0_0_40px_rgba(255,71,148,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{siteContent.hero.primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <a
              href={siteContent.googleDrive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#111117] px-6 py-3.5 text-sm font-medium text-[#F6F6F9] transition-all duration-200 hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>{siteContent.googleDrive.buttonLabel}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[#C4C4D2] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>About Dolapo</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Bottom Hero Editorial Index Strip */}
          <div className="animate-fade-rise animate-delay-4 mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            <a
              href="#services"
              className="group rounded-xl p-2 transition-colors hover:bg-white/4"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">01</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Services
              </p>
            </a>
            <a
              href="#concepts"
              className="group rounded-xl p-2 transition-colors hover:bg-white/4"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">02</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Portfolio &amp; Concepts
              </p>
            </a>
            <a
              href="#testimonials"
              className="group rounded-xl p-2 transition-colors hover:bg-white/4"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">03</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Client Testimonials
              </p>
            </a>
            <a
              href="#profiles"
              className="group rounded-xl p-2 transition-colors hover:bg-white/4"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">04</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Platforms &amp; Contact
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Services Section (Strictly the 13 supplied services) */}
      <section id="services" className="scroll-mt-24 border-b border-white/10 bg-[#0A0A0E]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                  {siteContent.services.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
                  {siteContent.services.heading}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#B9B9C7]">
                {siteContent.services.lead}
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {siteContent.services.groups.map((group, index) => (
              <MotionReveal key={group.id} delayMs={index * 90}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#101016] p-7 transition-colors duration-200 hover:border-[#FF3B8B]/45">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/8 pb-4">
                      <span className="font-mono text-xs font-semibold text-[#FF88BC]">
                        {group.index}
                      </span>
                      <DoMonogram size={22} decorative />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F6F6F9]">
                      {group.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B2]">
                      {group.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {group.items.map((service) => (
                        <li
                          key={service}
                          className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#16161F] px-3.5 py-2.5 text-sm font-medium text-[#ECECF2]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4794]"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Original Concept Showcase & Google Drive Samples */}
      <section id="concepts" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                  {siteContent.work.conceptsEyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
                  {siteContent.work.conceptsHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
                  {siteContent.work.conceptsLead}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 lg:items-end">
                <a
                  href={siteContent.googleDrive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.28)] transition-all hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{siteContent.googleDrive.buttonLabel}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <span className="text-xs text-[#A1A1B2]">
                  {siteContent.googleDrive.shortNote}
                </span>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {siteContent.concepts.map((concept, index) => (
              <MotionReveal key={concept.id} delayMs={index * 90}>
                <ConceptCard concept={concept} />
              </MotionReveal>
            ))}
          </div>

          {hasProjects ? (
            <div className="mt-14 border-t border-white/10 pt-14">
              <h3 className="font-display text-2xl font-semibold text-[#F6F6F9]">
                Client Case Studies
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {siteContent.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. Client Testimonials Section */}
      {hasReviews ? (
        <section
          id="testimonials"
          className="scroll-mt-24 border-b border-white/10 bg-[#0A0A0E]"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <MotionReveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                    {siteContent.reviewsMeta.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
                    {siteContent.reviewsMeta.heading}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
                    {siteContent.reviewsMeta.lead}
                  </p>
                </div>

                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB4D5]"
                >
                  <span>Full testimonials page</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>

            <div className="mt-10">
              <TestimonialsSection
                reviews={siteContent.reviews}
                initialVisibleCount={6}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. Freelance Profiles Section */}
      <section id="profiles" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                Profiles &amp; Marketplaces
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
                Connect across freelance platforms
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
                Visit any of my external profiles directly. Every link below opens
                in a new tab.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delayMs={100} className="mt-10">
            <ProfileCards profiles={siteContent.profiles} />
          </MotionReveal>
        </div>
      </section>

      {/* 6. Closing Direct Contact Callout */}
      <section className="bg-[#060608]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <MotionReveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#FF3B8B]/30 bg-gradient-to-br from-[#16111B] via-[#101016] to-[#0C0C11] p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#FF3B8B]/16 blur-3xl"
              />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                    Direct Inquiry
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-3xl">
                    Ready to discuss your next project?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4C4D2] sm:text-base">
                    Write directly to{" "}
                    <span className="font-mono text-[#F6F6F9]">
                      {siteContent.owner.email}
                    </span>{" "}
                    or visit the Contact page for Gmail compose and call-request
                    options.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildMailtoUrl("Project Inquiry — Dolapo Oseni")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.3)] transition-all hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Send an email</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161F] px-6 py-3.5 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                  >
                    <span>All contact options</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
