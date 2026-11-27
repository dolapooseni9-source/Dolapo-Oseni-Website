import type { Metadata } from "next";
import { ContactActionsPanel } from "@/components/ContactActionsPanel";
import { MotionReveal } from "@/components/MotionReveal";
import { ProfileCards } from "@/components/ProfileCards";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteContent.owner.name} by email (${siteContent.owner.email}), request a call, or connect on verified freelance platforms.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="animate-fade-rise max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.contact.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-5xl">
          {siteContent.contact.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B9B9C7] sm:text-lg">
          {siteContent.contact.lead}
        </p>
      </div>

      <div className="animate-fade-rise animate-delay-1 mt-12">
        <ContactActionsPanel />
      </div>

      <MotionReveal className="mt-16 border-t border-white/10 pt-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
            Platform Profiles
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F6F6F9]">
            Connect through my freelance accounts
          </h2>
        </div>

        <ProfileCards profiles={siteContent.profiles} />
      </MotionReveal>
    </div>
  );
}
