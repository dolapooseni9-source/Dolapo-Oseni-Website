import { StarIcon } from "@/components/Icons";
import type { ReviewItem } from "@/data/siteContent";

interface ReviewCardProps {
  review: ReviewItem;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const starCount =
    typeof review.rating === "number"
      ? Math.max(0, Math.min(5, Math.round(review.rating)))
      : 0;

  return (
    <figure className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111116] p-6 sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/12 bg-[#181821] px-3 py-1 text-xs font-medium text-[#E4E4EC]">
            {review.platform}
          </span>

          {starCount > 0 ? (
            <div
              className="flex items-center gap-1 text-[#FF88BC]"
              aria-label={`Rated ${review.rating} out of 5`}
            >
              {Array.from({ length: starCount }).map((_, idx) => (
                <StarIcon key={idx} className="h-3.5 w-3.5" />
              ))}
            </div>
          ) : null}
        </div>

        <blockquote className="mt-5 text-sm leading-relaxed text-[#E9E9F0] sm:text-base">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <figcaption className="mt-6 border-t border-white/8 pt-4">
        <p className="text-sm font-semibold text-[#F5F5F7]">
          {review.reviewerName}
        </p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[#A1A1B2]">
          {review.reviewerContext ? <span>{review.reviewerContext}</span> : null}
          {review.date ? <span>· {review.date}</span> : null}
          {review.verifiedLabel ? (
            <span className="text-[#FF88BC]">· {review.verifiedLabel}</span>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}
