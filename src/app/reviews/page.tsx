import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: `Client testimonials shared for ${siteContent.owner.name}.`,
};

export default function ReviewsPage() {
  if (siteContent.reviews.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="animate-fade-rise max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF88BC]">
          {siteContent.reviewsMeta.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-5xl">
          {siteContent.reviewsMeta.heading}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#B9B9C7] sm:text-lg">
          {siteContent.reviewsMeta.lead}
        </p>
      </div>

      <div className="mt-12">
        <TestimonialsSection
          reviews={siteContent.reviews}
          initialVisibleCount={siteContent.reviews.length}
        />
      </div>
    </div>
  );
}
