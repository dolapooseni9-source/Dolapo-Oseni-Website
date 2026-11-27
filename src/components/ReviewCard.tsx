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
    <figure className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0F0F15] p-6 transition-colors duration-200 hover:border-[#FF3B8B]/40 hover:bg-[#14141C] sm:p-7">
      <div>
        <span className="inline-block rounded-full border border-[#FF3B8B]/28 bg-[#FF3B8B]/10 px-3 py-1 text-[11px] font-medium text-[#FF88BC]">
          {review.category}
        </span>

        <blockquote className="mt-5 text-sm leading-relaxed text-[#ECECF2] sm:text-[15px]">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <figcaption className="mt-6 border-t border-white/8 pt-4">
        <p className="text-sm font-semibold text-[#F6F6F9]">
          {review.reviewerName}
        </p>
      </figcaption>
    </figure>
  );
}
