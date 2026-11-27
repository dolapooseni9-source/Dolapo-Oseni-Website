import Link from "next/link";
import { ConceptVisual } from "@/components/ConceptVisual";
import { ArrowRightIcon } from "@/components/Icons";
import type { ConceptProject } from "@/data/siteContent";

interface ConceptCardProps {
  concept: ConceptProject;
}

export function ConceptCard({ concept }: ConceptCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0F0F15] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF3B8B]/55 hover:bg-[#14141C] hover:shadow-[0_20px_50px_rgba(255,59,139,0.12)]">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <ConceptVisual kind={concept.mockupKind} title={concept.title} />
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <span className="inline-block rounded-full border border-[#FF3B8B]/35 bg-[#FF3B8B]/10 px-3 py-1 text-[11px] font-semibold text-[#FF88BC]">
            {concept.badge}
          </span>

          <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-[#A1A1B2]">
            {concept.category}
          </p>

          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F6F6F9]">
            {concept.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#B9B9C7]">
            {concept.summary}
          </p>
        </div>
      </div>

      <div className="border-t border-white/8 px-6 py-4 sm:px-7">
        <Link
          href={`/work/${concept.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF88BC] transition-colors hover:text-[#FFB4D5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
        >
          <span>Inspect concept study</span>
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
