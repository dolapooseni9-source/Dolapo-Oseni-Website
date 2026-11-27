import type { ConceptProject } from "@/data/siteContent";

interface ConceptVisualProps {
  kind: ConceptProject["mockupKind"];
  title: string;
}

/**
 * Original, local geometric UI mockup frames representing each self-initiated concept.
 * Contains zero third-party screenshots, logos, or scraped assets.
 */
export function ConceptVisual({ kind, title }: ConceptVisualProps) {
  if (kind === "shopify") {
    return (
      <div
        role="img"
        aria-label={`${title} storefront UI concept preview`}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141118] via-[#0B0B10] to-[#19111B] p-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FF3B8B]/18 blur-3xl"
        />
        <div className="relative w-full max-w-[340px] rounded-xl border border-white/12 bg-[#0D0D13]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[10px] tracking-[0.16em] text-[#B9B9C7]">
            <span className="font-semibold text-[#F6F6F9]">SABLE &amp; SILK</span>
            <span className="rounded-full border border-[#FF3B8B]/35 bg-[#FF3B8B]/12 px-2 py-0.5 text-[9px] text-[#FF88BC]">
              BAG (2)
            </span>
          </div>

          <div className="mt-3 grid grid-cols-12 gap-3">
            <div className="col-span-5 flex flex-col items-center justify-center rounded-lg border border-white/10 bg-gradient-to-b from-[#1C1621] to-[#111118] p-3">
              <svg viewBox="0 0 64 96" className="h-20 w-14" aria-hidden="true">
                <rect x="24" y="6" width="16" height="12" rx="2" fill="#FF4794" fillOpacity="0.85" />
                <rect x="27" y="18" width="10" height="8" fill="#D5D5E0" />
                <rect x="14" y="26" width="36" height="62" rx="8" fill="#171722" stroke="#FF88BC" strokeOpacity="0.45" strokeWidth="1.5" />
                <rect x="20" y="40" width="24" height="28" rx="3" fill="#0B0B10" stroke="#FFFFFF" strokeOpacity="0.14" />
                <circle cx="32" cy="54" r="5" fill="#FF3B8B" fillOpacity="0.6" />
              </svg>
            </div>

            <div className="col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#FF88BC]">
                  Night Routine
                </p>
                <p className="mt-1 text-xs font-semibold text-[#F6F6F9]">
                  Barrier Renewal Serum
                </p>
                <div className="mt-2 flex gap-1.5">
                  <span className="rounded border border-[#FF4794]/60 bg-[#FF4794]/15 px-1.5 py-0.5 text-[9px] text-[#F6F6F9]">
                    30ml
                  </span>
                  <span className="rounded border border-white/12 px-1.5 py-0.5 text-[9px] text-[#B9B9C7]">
                    50ml
                  </span>
                </div>
              </div>

              <div className="mt-3 rounded-full bg-[#FF4794] px-3 py-1.5 text-center text-[10px] font-semibold text-[#070709]">
                Demo Preview UI
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "service-web") {
    return (
      <div
        role="img"
        aria-label={`${title} responsive website UI concept preview`}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#101016] via-[#09090D] to-[#17111A] p-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-8 h-36 w-36 rounded-full bg-[#FF3B8B]/16 blur-3xl"
        />

        {/* Desktop frame */}
        <div className="relative w-[84%] -translate-x-3 rounded-xl border border-white/12 bg-[#0D0D13] p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="flex items-center gap-1.5 border-b border-white/8 pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="ml-2 text-[9px] tracking-[0.14em] text-[#A1A1B2]">
              KESTREL ADVISORY
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-2.5 w-3/4 rounded-full bg-[#F6F6F9]/85" />
            <div className="h-2.5 w-1/2 rounded-full bg-[#FF4794]/80" />
            <div className="mt-3 grid grid-cols-3 gap-2 pt-1">
              <div className="h-12 rounded-lg border border-white/10 bg-[#15151E] p-2">
                <div className="h-1.5 w-6 rounded bg-[#FF88BC]/70" />
              </div>
              <div className="h-12 rounded-lg border border-white/10 bg-[#15151E] p-2">
                <div className="h-1.5 w-8 rounded bg-white/40" />
              </div>
              <div className="h-12 rounded-lg border border-white/10 bg-[#15151E] p-2">
                <div className="h-1.5 w-5 rounded bg-white/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping mobile frame */}
        <div className="absolute bottom-4 right-5 w-[96px] rounded-2xl border border-[#FF3B8B]/40 bg-[#12121A] p-2.5 shadow-[0_14px_35px_rgba(0,0,0,0.75)]">
          <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-white/20" />
          <div className="h-2 w-12 rounded-full bg-[#F6F6F9]/85" />
          <div className="mt-1.5 h-1.5 w-10 rounded-full bg-[#FF88BC]/75" />
          <div className="mt-2.5 space-y-1.5">
            <div className="h-5 rounded bg-[#1B1B26]" />
            <div className="h-5 rounded bg-[#FF4794]/85" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} mobile app and chatbot UI concept preview`}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#131118] via-[#09090D] to-[#12131B] p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-6 h-36 w-36 rounded-full bg-[#FF3B8B]/18 blur-3xl"
      />
      <div className="relative w-[220px] rounded-[24px] border border-white/15 bg-[#0D0D13] p-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-[10px] font-semibold text-[#F6F6F9]">
            Nori Assist
          </span>
          <span className="inline-flex items-center gap-1 text-[9px] text-[#FF88BC]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B8B]" />
            Static UI
          </span>
        </div>

        <div className="mt-3 space-y-2 text-[10px]">
          <div className="ml-auto w-[80%] rounded-xl rounded-br-sm border border-[#FF3B8B]/35 bg-[#FF3B8B]/14 px-2.5 py-1.5 text-[#F6F6F9]">
            How does kickoff work?
          </div>
          <div className="w-[86%] rounded-xl rounded-bl-sm border border-white/10 bg-[#171722] px-2.5 py-2 leading-relaxed text-[#C4C4D2]">
            Milestones, timelines, and links appear inside your onboarding card.
          </div>
          <div className="flex flex-wrap gap-1 pt-1">
            <span className="rounded-full border border-white/12 bg-[#14141C] px-2 py-0.5 text-[9px] text-[#B9B9C7]">
              Timelines
            </span>
            <span className="rounded-full border border-white/12 bg-[#14141C] px-2 py-0.5 text-[9px] text-[#B9B9C7]">
              Support
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
