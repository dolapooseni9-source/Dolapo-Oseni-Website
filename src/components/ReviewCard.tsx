import type { ReviewItem } from "@/data/siteContent";

interface ReviewCardProps {
  review: ReviewItem;
}

/**
 * Displays strictly the supplied category, verbatim quote, and reviewer name.
 * Intentionally omits ratings, dates, verification badges, and platform claims.
 */
export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <figure className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0F0F15] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF3B8B]/50 hover:bg-[#14141D] hover:shadow-[0_18px_45px_rgba(255,59,139,0.12)] sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#FF3B8B] via-[#FFC2DD] to-[#FF3B8B] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-block rounded-full border border-[#FF3B8B]/28 bg-[#FF3B8B]/10 px-3 py-1 text-[11px] font-medium text-[#FF88BC] transition-colors group-hover:border-[#FF3B8B]/55 group-hover:bg-[#FF3B8B]/16">
            {review.category}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-2xl leading-none text-[#FF4794]/35 transition-all duration-300 group-hover:scale-110 group-hover:text-[#FF88BC]"
          >
            &ldquo;
          </span>
        </div>

        <blockquote className="mt-5 text-sm leading-relaxed text-[#ECECF2] sm:text-[15px]">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <figcaption className="mt-6 border-t border-white/8 pt-4">
        <p className="text-sm font-semibold text-[#F6F6F9] transition-colors group-hover:text-white">
          {review.reviewerName}
        </p>
      </figcaption>
    </figure>
  );
}
