import type { Metadata } from "next";
import Link from "next/link";
import { DoMonogram } from "@/components/DoMonogram";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  MailIcon,
} from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { ReviewCard } from "@/components/ReviewCard";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  hasRealCalendlyUrl,
  siteContent,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Why Work With Me",
  description:
    "Discover how Dolapo Oseni supports businesses across websites, Shopify e-commerce, UX/UI design, mobile apps, chatbots, AI video, marketing, and digital operations.",
};

export default function WhyChooseMePage() {
  const { whyChooseMe, owner, googleDrive, contact, reviews } = siteContent;
  const isCalendlyReady = hasRealCalendlyUrl();
  const featuredReviews = reviews.filter((review) =>
    whyChooseMe.featuredReviewIds.includes(review.id),
  );

  const callHref = isCalendlyReady
    ? owner.calendlyUrl.trim()
    : buildGmailComposeUrl(contact.callRequestSubject, contact.callRequestBody);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      {/* 1. Hero / Positioning */}
      <section className="border-b border-white/10 pb-16 sm:pb-20">
        <div className="animate-fade-rise max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#101016]/90 px-4 py-1.5 text-xs font-medium text-[#FF88BC]">
            <DoMonogram size={18} decorative />
            <span>{whyChooseMe.eyebrow}</span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F6F6F9] sm:text-5xl lg:text-[3.5rem]">
            {whyChooseMe.headline}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#C4C4D2] sm:text-lg">
            {whyChooseMe.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={googleDrive.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{googleDrive.buttonLabel}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121218] px-5 py-3 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>Explore Work page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[#C4C4D2] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
            >
              <span>Go to Contact</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Clear Service Pillars */}
      <section className="border-b border-white/10 py-16 sm:py-20">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
              {whyChooseMe.pillarsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
              {whyChooseMe.pillarsHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
              {whyChooseMe.pillarsLead}
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {whyChooseMe.pillars.map((pillar, index) => (
            <MotionReveal key={pillar.id} delayMs={index * 90}>
              <SpotlightCard className="h-full rounded-3xl border border-white/10 bg-[#101016]/90 p-7 hover:border-[#FF3B8B]/45">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/8 pb-4">
                      <span className="font-mono text-xs font-semibold text-[#FF88BC]">
                        {pillar.index}
                      </span>
                      <DoMonogram size={22} decorative />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F6F6F9]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B2]">
                      {pillar.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#16161F]/90 px-3.5 py-2.5 text-sm font-medium text-[#ECECF2]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4794]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* 3. Reasons to Work With Me */}
      <section className="border-b border-white/10 py-16 sm:py-20">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
              {whyChooseMe.reasonsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
              {whyChooseMe.reasonsHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
              {whyChooseMe.reasonsLead}
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {whyChooseMe.reasons.map((reason, index) => (
            <MotionReveal
              key={reason.id}
              delayMs={index * 70}
              className={
                index < 3
                  ? "lg:col-span-2"
                  : index === 4
                    ? "md:col-span-2 lg:col-span-3"
                    : "lg:col-span-3"
              }
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#101016]/90 p-6 transition-colors duration-200 hover:border-[#FF3B8B]/45 hover:bg-[#14141D] sm:p-7">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#FF88BC]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-[#F6F6F9]">
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B9B9C7]">
                    {reason.description}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* 4. Proposed Four-Step Collaboration Approach */}
      <section className="border-b border-white/10 py-16 sm:py-20">
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
              {whyChooseMe.processEyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
              {whyChooseMe.processHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B9C7] sm:text-base">
              {whyChooseMe.processLead}
            </p>
          </div>
        </MotionReveal>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseMe.processSteps.map((step, index) => (
            <MotionReveal key={step.step} delayMs={index * 80}>
              <li className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0F0F15] p-6 transition-colors duration-200 hover:border-[#FF3B8B]/40">
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#FF3B8B]/30 bg-[#FF3B8B]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF88BC]">
                    Step {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#F6F6F9]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B9B9C7]">
                    {step.description}
                  </p>
                </div>
              </li>
            </MotionReveal>
          ))}
        </ol>
      </section>

      {/* 5. Selected Supplied Testimonials */}
      {featuredReviews.length > 0 ? (
        <section className="border-b border-white/10 py-16 sm:py-20">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                  Client Testimonials
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-3xl">
                  Shared feedback from past projects
                </h2>
              </div>

              <Link
                href="/reviews"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FF88BC] transition-colors hover:text-[#FFB4D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                <span>View all {reviews.length} testimonials</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delayMs={80} className="mt-9">
            <div className="grid gap-5 md:grid-cols-3">
              {featuredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </MotionReveal>
        </section>
      ) : null}

      {/* 6. Calls to Action */}
      <section className="pt-16 sm:pt-20">
        <MotionReveal>
          <SpotlightCard className="rounded-3xl border border-[#FF3B8B]/32 bg-gradient-to-br from-[#16111B]/95 via-[#101016]/95 to-[#0C0C11]/95 p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
                Next Step
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9] sm:text-4xl">
                {whyChooseMe.ctaHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C4C4D2] sm:text-base">
                {whyChooseMe.ctaLead}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={googleDrive.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3.5 text-sm font-semibold text-[#070709] shadow-[0_0_26px_rgba(255,71,148,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{googleDrive.buttonLabel}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>

              <a
                href={buildMailtoUrl("Project Inquiry — Dolapo Oseni")}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161F] px-5 py-3.5 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                <MailIcon className="h-4 w-4 text-[#FF88BC]" />
                <span>Email {owner.email}</span>
              </a>

              <a
                href={callHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FF3B8B]/35 bg-[#19121B] px-5 py-3.5 text-sm font-medium text-[#FF88BC] transition-colors hover:border-[#FF3B8B]/70 hover:text-[#FFB4D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                <CalendarIcon className="h-4 w-4" />
                <span>
                  {isCalendlyReady
                    ? contact.callConfiguredLabel
                    : contact.callFallbackLabel}
                </span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>

              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[#C4C4D2] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                <span>View Work page</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[#C4C4D2] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                <span>All contact options</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </SpotlightCard>
        </MotionReveal>
      </section>
    </div>
  );
}
