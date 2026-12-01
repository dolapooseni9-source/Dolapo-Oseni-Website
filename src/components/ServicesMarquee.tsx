import { siteContent } from "@/data/siteContent";

/**
 * Dual-track opposing kinetic ticker displaying Dolapo's 13 supplied services.
 * Preserves the original top marquee stream and adds a reverse pill-badge stream
 * underneath. Automatically pauses on hover and falls back to a clean static wrap
 * under `prefers-reduced-motion: reduce`.
 */
export function ServicesMarquee() {
  const allServices = siteContent.services.groups.flatMap((g) => g.items);
  const reverseServices = [...allServices].reverse();

  return (
    <div
      aria-label="Services overview ticker"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090D]/90 py-4 backdrop-blur-sm"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#060608] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#060608] to-transparent sm:w-28"
      />

      <div className="marquee-track flex w-max items-center gap-6">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-6"
          >
            {allServices.map((service) => (
              <span
                key={`${dupIndex}-${service}`}
                className="inline-flex items-center gap-6 whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] text-[#C4C4D2]"
              >
                <span>{service}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#FF4794] shadow-[0_0_8px_#FF4794]"
                />
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Counter-scrolling secondary service chips */}
      <div
        aria-hidden="true"
        className="marquee-track-reverse mt-3.5 flex w-max items-center gap-3"
      >
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex shrink-0 items-center gap-3">
            {reverseServices.map((service) => (
              <span
                key={`rev-${dupIndex}-${service}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#FF3B8B]/20 bg-[#12121A]/90 px-3.5 py-1 text-[11px] font-medium text-[#E8C9D8] shadow-[0_0_16px_rgba(255,59,139,0.08)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF88BC]" />
                <span>{service}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
