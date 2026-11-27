"use client";

import { useMemo, useState } from "react";
import { ReviewCard } from "@/components/ReviewCard";
import type { ReviewItem } from "@/data/siteContent";

interface TestimonialsSectionProps {
  reviews: ReviewItem[];
  initialVisibleCount?: number;
}

export function TestimonialsSection({
  reviews,
  initialVisibleCount = 6,
}: TestimonialsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedAll, setExpandedAll] = useState<boolean>(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of reviews) {
      counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
    }
    return [
      { label: "All", count: reviews.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [reviews]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return reviews;
    return reviews.filter((r) => r.category === selectedCategory);
  }, [reviews, selectedCategory]);

  const visibleItems =
    selectedCategory === "All" && !expandedAll
      ? filtered.slice(0, initialVisibleCount)
      : filtered;

  const canExpand =
    selectedCategory === "All" && filtered.length > initialVisibleCount;

  return (
    <div>
      {/* Accessible Category Filters */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter testimonials by category"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setSelectedCategory(cat.label);
                setExpandedAll(false);
              }}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                isActive
                  ? "bg-[#FF4794] font-semibold text-[#070709] shadow-[0_0_20px_rgba(255,71,148,0.28)]"
                  : "border border-white/12 bg-[#121218] text-[#C4C4D2] hover:border-[#FF3B8B]/50 hover:text-[#F6F6F9]"
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          );
        })}
      </div>

      {/* Responsive Testimonials Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Show More / Fewer Toggle */}
      {canExpand ? (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#14141C] px-6 py-3 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
          >
            {expandedAll
              ? "Show fewer testimonials"
              : `Show all ${filtered.length} testimonials`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
