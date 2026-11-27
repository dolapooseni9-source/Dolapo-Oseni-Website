import Image from "next/image";
import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  MailIcon,
} from "@/components/Icons";
import { ProfileCards } from "@/components/ProfileCards";
import { ProjectCard } from "@/components/ProjectCard";
import { ReviewCard } from "@/components/ReviewCard";
import {
  buildMailtoUrl,
  hasRealCalendlyUrl,
  siteContent,
} from "@/data/siteContent";

export default function HomePage() {
  const hasProjects = siteContent.projects.length > 0;
  const hasReviews = siteContent.reviews.length > 0;
  const portraitSrc = siteContent.about.portrait.src.trim();
  const hasPortrait = portraitSrc.length > 0;
  const isCalendlyReady = hasRealCalendlyUrl();
  const callHref = isCalendlyReady
    ? siteContent.owner.calendlyUrl.trim()
    : buildMailtoUrl(
        siteContent.contact.callRequestSubject,
        siteContent.contact.callRequestBody,
      );

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF3B8B]/14 blur-[130px]"
        />

        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="animate-fade-rise inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/12 bg-[#111116]/90 px-3.5 py-1.5 text-xs font-medium text-[#D6D6E0]">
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

              <h1 className="animate-fade-rise animate-delay-1 mt-7 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
                {siteContent.hero.headline}
              </h1>

              <p className="animate-fade-rise animate-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-[#B8B8C4] sm:text-xl sm:leading-relaxed">
                {siteContent.hero.subheadline}
              </p>

              <div className="animate-fade-rise animate-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_30px_rgba(255,71,148,0.34)] transition-all duration-200 hover:bg-[#FF63A4] hover:shadow-[0_0_38px_rgba(255,71,148,0.48)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{siteContent.hero.primaryCtaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                <a
                  href="#profiles"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-6 py-3.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>{siteContent.hero.secondaryCtaLabel}</span>
                </a>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[#C4C4D0] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>About me</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Portrait & Monogram Showcase Card */}
            <div className="animate-fade-rise animate-delay-2 lg:col-span-4">
              <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#14141B] to-[#0C0C10] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.65)] sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FF3B8B]/20 blur-3xl"
                />

                {hasPortrait ? (
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#09090D]">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src={portraitSrc}
                        alt={
                          siteContent.about.portrait.alt ||
                          `Portrait of ${siteContent.owner.name}`
                        }
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 380px"
                        className="object-cover object-[50%_20%]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/80 via-transparent to-transparent"
                      />
                    </div>
                    <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#09090D]/85 backdrop-blur-md">
                      <DoMonogram size={26} decorative />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="relative flex items-center justify-between border-b border-white/8 pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A1A1B2]">
                      <span>Monogram</span>
                      <span className="text-[#FF88BC]">DO</span>
                    </div>

                    <div className="relative my-8 flex justify-center">
                      <div className="flex h-36 w-36 items-center justify-center rounded-2xl border border-white/10 bg-[#09090D] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                        <DoMonogram
                          size={96}
                          title="Dolapo Oseni interlocking DO monogram"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="relative mt-4 space-y-2.5 border-t border-white/8 pt-4">
                  <a
                    href={buildMailtoUrl("Inquiry — Dolapo Oseni")}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121218] px-4 py-3 text-xs font-medium text-[#E4E4EC] transition-colors hover:border-[#FF3B8B]/55 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <MailIcon className="h-3.5 w-3.5 shrink-0 text-[#FF88BC]" />
                      <span className="truncate">{siteContent.owner.email}</span>
                    </span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#A1A1B2]" />
                  </a>

                  <a
                    href={callHref}
                    target={isCalendlyReady ? "_blank" : undefined}
                    rel={isCalendlyReady ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-between rounded-xl border border-[#FF3B8B]/30 bg-[#FF3B8B]/10 px-4 py-3 text-xs font-semibold text-[#FF88BC] transition-colors hover:border-[#FF3B8B]/60 hover:bg-[#FF3B8B]/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      <span>
                        {isCalendlyReady
                          ? siteContent.contact.callConfiguredLabel
                          : siteContent.contact.callFallbackLabel}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="border-b border-white/10 bg-[#0A0A0D]">
        <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                Introduction
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
                {siteContent.intro.heading}
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB1D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>Read more on About</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {siteContent.intro.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-[#C4C4D0] sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <Link
                  href="/work"
                  className="group rounded-2xl border border-white/10 bg-[#111116] p-5 transition-colors hover:border-[#FF3B8B]/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#F5F5F7]">
                      Portfolio
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-[#A1A1B2] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF88BC]" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1B2]">
                    Case studies and sample work space.
                  </p>
                </Link>

                <Link
                  href="/contact"
                  className="group rounded-2xl border border-white/10 bg-[#111116] p-5 transition-colors hover:border-[#FF3B8B]/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#F5F5F7]">
                      Direct Contact
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-[#A1A1B2] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF88BC]" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1B2]">
                    Email directly or request an introductory call.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work (only shown when real project items exist) */}
      {hasProjects ? (
        <section className="border-b border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                  {siteContent.work.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
                  {siteContent.work.heading}
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB1D3]"
              >
                <span>View all work</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {siteContent.projects.slice(0, 4).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Verified Reviews (only shown when real review items exist) */}
      {hasReviews ? (
        <section className="border-b border-white/10 bg-[#0A0A0D]">
          <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                  {siteContent.reviewsMeta.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
                  {siteContent.reviewsMeta.heading}
                </h2>
              </div>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB1D3]"
              >
                <span>Read all reviews</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {siteContent.reviews.slice(0, 4).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Freelance Profiles Section */}
      <section id="profiles" className="scroll-mt-24 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
              Verified Profiles
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
              Connect across freelance platforms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B8B8C4] sm:text-base">
              Visit any of my external profiles directly. Every link below opens
              the platform page in a new tab.
            </p>
          </div>

          <div className="mt-10">
            <ProfileCards profiles={siteContent.profiles} />
          </div>
        </div>
      </section>

      {/* Closing Call-to-Action Band */}
      <section className="bg-[#070709]">
        <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 sm:py-24">
          <div className="relative overflow-hidden rounded-3xl border border-[#FF3B8B]/30 bg-gradient-to-br from-[#16121A] via-[#111116] to-[#0D0D12] p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#FF3B8B]/16 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                  Direct Inquiry
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl">
                  Ready to discuss your next project?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C4C4D0] sm:text-base">
                  Send an email directly to{" "}
                  <span className="font-mono text-[#F5F5F7]">
                    {siteContent.owner.email}
                  </span>{" "}
                  or request an introductory call.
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161E] px-6 py-3.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
                >
                  <span>All contact options</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
