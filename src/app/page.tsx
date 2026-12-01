import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MailIcon,
} from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { ProfileCards } from "@/components/ProfileCards";
import { ProjectCard } from "@/components/ProjectCard";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  siteContent,
} from "@/data/siteContent";

export default function HomePage() {
  const hasProjects = siteContent.projects.length > 0;
  const hasReviews = siteContent.reviews.length > 0;

  return (
    <>
      {/* 1. Kinetic Editorial Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden="true"
          className="ambient-drift pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[820px] -translate-x-1/2 rounded-full bg-[#FF3B8B]/16 blur-[145px]"
        />
        {/* Additive aurora sweep + subtle kinetic scanline */}
        <div
          aria-hidden="true"
          className="aurora-sweep pointer-events-none absolute -left-32 top-16 h-[240px] w-[760px] rounded-full bg-gradient-to-r from-[#FF3B8B]/20 via-[#FF88BC]/10 to-transparent blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="hero-scanline pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF3B8B]/55 to-transparent"
        />

        {/* Counter-rotating geometric orbital rings (+ inner fast orbit node) */}
        <div
          aria-hidden="true"
          className="orbit-slow pointer-events-none absolute -right-24 top-10 hidden h-[420px] w-[420px] rounded-full border border-[#FF3B8B]/15 lg:block"
        >
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4794] shadow-[0_0_16px_#FF4794]" />
        </div>
        <div
          aria-hidden="true"
          className="orbit-reverse pointer-events-none absolute -right-10 top-24 hidden h-[300px] w-[300px] rounded-full border border-dashed border-white/10 lg:block"
        />
        <div
          aria-hidden="true"
          className="orbit-fast pointer-events-none absolute right-6 top-40 hidden h-[175px] w-[175px] rounded-full border border-[#FF88BC]/20 lg:block"
        >
          <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#FFC2DD] shadow-[0_0_12px_#FFC2DD]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32">
          <div className="animate-fade-rise inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/14 bg-[#101016]/90 px-4 py-1.5 text-xs font-medium text-[#D6D6E0] backdrop-blur-md">
            <span className="inline-flex items-center gap-2 text-[#FF88BC]">
              <span
                aria-hidden="true"
                className="radar-ping relative inline-flex h-2 w-2 rounded-full bg-[#FF3B8B] shadow-[0_0_12px_#FF3B8B]"
              />
              {siteContent.hero.eyebrow}
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>{siteContent.owner.availabilityLabel}</span>
          </div>

          <h1 className="animate-fade-rise animate-delay-1 mt-8 max-w-5xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#F6F6F9] sm:text-6xl lg:text-[4.65rem]">
            <span>{siteContent.hero.headlinePrefix}</span>
            <span className="text-gradient-pink">
              {siteContent.hero.headlineAccent}
            </span>
          </h1>

          <p className="animate-fade-rise animate-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-[#B9B9C7] sm:text-xl sm:leading-relaxed">
            {siteContent.hero.subheadline}
          </p>

          <div className="animate-fade-rise animate-delay-3 mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href={siteContent.googleDrive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer cta-pulse-halo inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_32px_rgba(255,71,148,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF63A4] hover:shadow-[0_0_44px_rgba(255,71,148,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{siteContent.googleDrive.buttonLabel}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#111117]/90 px-6 py-3.5 text-sm font-medium text-[#F6F6F9] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>{siteContent.hero.primaryCtaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[#C4C4D2] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>About Dolapo</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/why-choose-me"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FF3B8B]/30 bg-[#141018]/90 px-4 py-3 text-sm font-medium text-[#FF88BC] transition-colors hover:border-[#FF3B8B]/65 hover:text-[#FFB4D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>Why work with me</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Bottom Hero Editorial Index Strip */}
          <div className="animate-fade-rise animate-delay-4 mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            <a
              href="#services"
              className="group rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/5"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">01</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Services
              </p>
            </a>
            <a
              href="#portfolio-samples"
              className="group rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/5"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">02</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Portfolio &amp; Samples
              </p>
            </a>
            <a
              href="#testimonials"
              className="group rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/5"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">03</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Client Testimonials
              </p>
            </a>
            <a
              href="#profiles"
              className="group rounded-xl p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/5"
            >
              <p className="font-mono text-[11px] text-[#FF88BC]">04</p>
              <p className="mt-1 text-sm font-medium text-[#E4E4EC] group-hover:text-white">
                Platforms &amp; Contact
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Continuous Kinetic Services Ticker */}
      <ServicesMarquee />

      {/* 2. Services Section (Strictly the 13 supplied services) */}
      <section
        id="services"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-[#08080C]/85"
      >
        <div
          aria-hidden="true"
          className="seam-pulse pointer-events-none absolute left-0 top-0 h-px w-56 bg-gradient-to-r from-transparent via-[#FF4794] to-transparent"
        />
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
              <div className="flex max-w-md flex-col items-start gap-3">
                <p className="text-sm leading-relaxed text-[#B9B9C7]">
                  {siteContent.services.lead}
                </p>
                <Link
                  href="/why-choose-me"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB4D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>See how these services fit together</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </MotionReveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {siteContent.services.groups.map((group, index) => {
              const floatClass =
                index === 0
                  ? "float-stagger-1"
                  : index === 1
                    ? "float-stagger-2"
                    : "float-stagger-3";
              return (
                <MotionReveal key={group.id} delayMs={index * 110}>
                  <div className={`h-full ${floatClass}`}>
                    <SpotlightCard className="card-aura-frame h-full rounded-3xl border border-white/10 bg-[#101016]/90 p-7 hover:border-[#FF3B8B]/50 hover:shadow-[0_20px_55px_rgba(255,59,139,0.12)]">
                      <div className="flex h-full flex-col justify-between">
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
                                className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#16161F]/90 px-3.5 py-2.5 text-sm font-medium text-[#ECECF2] transition-all duration-200 hover:translate-x-1 hover:border-[#FF3B8B]/35 group-hover:border-white/12"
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
                    </SpotlightCard>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Google Drive Portfolio Samples Showcase (replaces removed Self-initiated concepts section) */}
      <section
        id="portfolio-samples"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="seam-pulse pointer-events-none absolute left-0 top-0 h-px w-56 bg-gradient-to-r from-transparent via-[#FF88BC] to-transparent"
        />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <MotionReveal>
            <SpotlightCard className="card-aura-frame rounded-3xl border border-[#FF3B8B]/32 bg-gradient-to-br from-[#16101B]/95 via-[#101016]/95 to-[#0C0C11]/95 p-8 sm:p-12">
              <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                    Portfolio &amp; Work Samples
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
                    Explore shared work samples on Google Drive
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4C4D2] sm:text-base">
                    Open my shared Google Drive portfolio folder directly in a
                    new tab or visit the Portfolio page to see all available
                    links.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <a
                      href={siteContent.googleDrive.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shimmer cta-pulse-halo inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_28px_rgba(255,71,148,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{siteContent.googleDrive.buttonLabel}</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>

                    <Link
                      href="/work"
                      className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#16161F] px-6 py-3.5 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                    >
                      <span>Open Portfolio page</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="relative hidden shrink-0 items-center justify-center md:flex">
                  <div
                    aria-hidden="true"
                    className="orbit-slow pointer-events-none absolute -inset-6 rounded-full border border-[#FF3B8B]/20"
                  >
                    <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4794] shadow-[0_0_12px_#FF4794]" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="orbit-fast pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-white/15"
                  />
                  <div className="float-gentle relative rounded-3xl border border-white/12 bg-[#09090E] p-7 shadow-[0_0_50px_rgba(255,59,139,0.18)]">
                    <DoMonogram size={76} decorative />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </MotionReveal>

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
          className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-[#08080C]/85"
        >
          <div
            aria-hidden="true"
            className="seam-pulse pointer-events-none absolute left-0 top-0 h-px w-56 bg-gradient-to-r from-transparent via-[#FF4794] to-transparent"
          />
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

            <MotionReveal delayMs={90} className="mt-10">
              <TestimonialsSection
                reviews={siteContent.reviews}
                initialVisibleCount={6}
              />
            </MotionReveal>
          </div>
        </section>
      ) : null}

      {/* 5. Freelance Profiles Section */}
      <section
        id="profiles"
        className="relative scroll-mt-24 overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="seam-pulse pointer-events-none absolute left-0 top-0 h-px w-56 bg-gradient-to-r from-transparent via-[#FF88BC] to-transparent"
        />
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
      <section className="relative overflow-hidden bg-[#060608]/90">
        <div
          aria-hidden="true"
          className="seam-pulse pointer-events-none absolute left-0 top-0 h-px w-56 bg-gradient-to-r from-transparent via-[#FF4794] to-transparent"
        />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <MotionReveal>
            <SpotlightCard className="card-aura-frame rounded-3xl border border-[#FF3B8B]/30 bg-gradient-to-br from-[#16111B]/95 via-[#101016]/95 to-[#0C0C11]/95 p-8 sm:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                    Direct Inquiry
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-3xl">
                    Ready to discuss your next project?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4C4D2] sm:text-base">
                    Write directly via{" "}
                    <a
                      href={buildMailtoUrl("Project Inquiry — Dolapo Oseni")}
                      className="font-mono text-[#F6F6F9] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FF88BC] hover:decoration-[#FF88BC]"
                    >
                      {siteContent.owner.email}
                    </a>{" "}
                    or visit the Contact page for Gmail compose and call-request
                    options.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildGmailComposeUrl("Project Inquiry — Dolapo Oseni")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer cta-pulse-halo inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Open Gmail</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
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
            </SpotlightCard>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
