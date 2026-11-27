import { ArrowUpRightIcon, PlatformGlyph } from "@/components/Icons";
import type { ProfileLink } from "@/data/siteContent";

interface ProfileCardsProps {
  profiles: ProfileLink[];
  compact?: boolean;
}

export function ProfileCards({ profiles, compact = false }: ProfileCardsProps) {
  return (
    <div
      className={`grid gap-4 ${
        compact
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {profiles.map((profile) => (
        <a
          key={profile.id}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111116] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF3B8B]/55 hover:bg-[#15151C] hover:shadow-[0_12px_36px_rgba(255,59,139,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
        >
          {/* Subtle top pink edge accent on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF3B8B]/0 to-transparent transition-all duration-300 group-hover:via-[#FF3B8B]/80"
          />

          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#181822] text-[#FF88BC] transition-colors group-hover:border-[#FF3B8B]/40 group-hover:bg-[#FF3B8B]/12">
              <PlatformGlyph id={profile.id} className="h-5 w-5" />
            </span>

            <div>
              <p className="text-base font-semibold tracking-tight text-[#F5F5F7] transition-colors group-hover:text-white">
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
      ))}
    </div>
  );
}
