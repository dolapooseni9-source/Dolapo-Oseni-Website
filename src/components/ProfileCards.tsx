import { ArrowUpRightIcon, PlatformGlyph } from "@/components/Icons";
import { SpotlightCard } from "@/components/SpotlightCard";
import type { ProfileLink } from "@/data/siteContent";

interface ProfileCardsProps {
  profiles: ProfileLink[];
}

export function ProfileCards({ profiles }: ProfileCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {profiles.map((profile) => (
        <SpotlightCard
          key={profile.id}
          className="card-aura-frame rounded-2xl border border-white/10 bg-[#101016]/90 hover:border-[#FF3B8B]/55 hover:bg-[#15151E] hover:shadow-[0_14px_38px_rgba(255,59,139,0.14)]"
        >
          <a
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#181822] text-[#FF88BC] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#FF3B8B]/40 group-hover:bg-[#FF3B8B]/14 group-hover:shadow-[0_0_18px_rgba(255,59,139,0.22)]">
                <PlatformGlyph id={profile.id} className="h-5 w-5" />
              </span>

              <div>
                <p className="text-base font-semibold tracking-tight text-[#F6F6F9] transition-colors group-hover:text-white">
                  {profile.label}
                </p>
                {profile.handleNote ? (
                  <p className="mt-0.5 text-xs text-[#A1A1B2]">
                    {profile.handleNote}
                  </p>
                ) : null}
              </div>
            </div>

            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A1A1B2] transition-all duration-200 group-hover:border-[#FF3B8B]/50 group-hover:text-[#FF88BC]">
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>

            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </SpotlightCard>
      ))}
    </div>
  );
}
