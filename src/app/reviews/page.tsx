import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReviewCard } from "@/components/ReviewCard";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Reviews",
  description: `Verified client reviews for ${siteContent.owner.name}.`,
};

/**
 * Only exposes the Reviews route once real review entries exist in `src/data/siteContent.ts`.
 */
export default function ReviewsPage() {
  if (siteContent.reviews.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.reviewsMeta.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-5xl">
          {siteContent.reviewsMeta.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B8B8C4] sm:text-lg">
          {siteContent.reviewsMeta.lead}
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {siteContent.reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
