import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ArrowUpRightIcon, CalendarIcon, MailIcon } from "@/components/Icons";
import {
  buildGmailComposeUrl,
  buildMailtoUrl,
  hasRealCalendlyUrl,
  siteContent,
} from "@/data/siteContent";

export function ContactActionsPanel() {
  const isCalendlyReady = hasRealCalendlyUrl();
  const callHref = isCalendlyReady
    ? siteContent.owner.calendlyUrl.trim()
    : buildMailtoUrl(
        siteContent.contact.callRequestSubject,
        siteContent.contact.callRequestBody,
      );

  const generalMailto = buildMailtoUrl(
    `Inquiry for ${siteContent.owner.name}`,
    `Hi ${siteContent.owner.name},\n\n`,
  );

  const gmailUrl = buildGmailComposeUrl(
    `Inquiry for ${siteContent.owner.name}`,
    `Hi ${siteContent.owner.name},\n\n`,
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Direct Email Card */}
      <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111116] p-7 sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#181821] px-3 py-1 text-xs font-medium text-[#FF88BC]">
            <MailIcon className="h-3.5 w-3.5" />
            <span>Direct Email</span>
          </div>

          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7]">
            {siteContent.contact.emailHeading}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#B8B8C4]">
            {siteContent.contact.emailDescription}
          </p>

          <p className="mt-5 font-mono text-sm text-[#F5F5F7] sm:text-base">
            {siteContent.owner.email}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={generalMailto}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-5 py-2.5 text-sm font-semibold text-[#070709] shadow-[0_0_24px_rgba(255,71,148,0.28)] transition-all hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MailIcon className="h-4 w-4" />
            <span>Email Dolapo</span>
          </a>

          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#17171F] px-4 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
          >
            <span>Open Gmail</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>

          <CopyEmailButton email={siteContent.owner.email} />
        </div>
      </div>

      {/* Call Booking Card */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#FF3B8B]/28 bg-gradient-to-b from-[#17121A] to-[#111116] p-7 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#FF3B8B]/14 blur-3xl"
        />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF3B8B]/30 bg-[#FF3B8B]/10 px-3 py-1 text-xs font-medium text-[#FF88BC]">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>{isCalendlyReady ? "Calendly" : "Introductory Call"}</span>
          </div>

          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7]">
            {siteContent.contact.callHeading}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#C4C4D0]">
            {isCalendlyReady
              ? siteContent.contact.callConfiguredDescription
              : siteContent.contact.callFallbackDescription}
          </p>
        </div>

        <div className="relative mt-7 flex flex-wrap items-center gap-3">
          <a
            href={callHref}
            target={isCalendlyReady ? "_blank" : undefined}
            rel={isCalendlyReady ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-6 py-3 text-sm font-semibold text-[#070709] shadow-[0_0_28px_rgba(255,71,148,0.34)] transition-all hover:bg-[#FF63A4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <CalendarIcon className="h-4 w-4" />
            <span>
              {isCalendlyReady
                ? siteContent.contact.callConfiguredLabel
                : siteContent.contact.callFallbackLabel}
            </span>
            {isCalendlyReady ? <ArrowUpRightIcon className="h-4 w-4" /> : null}
          </a>

          {!isCalendlyReady ? (
            <span className="text-xs text-[#A1A1B2]">
              Opens your email app with a pre-filled subject line
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
