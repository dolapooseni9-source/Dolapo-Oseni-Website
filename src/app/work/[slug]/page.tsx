import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConceptInteractiveDemo } from "@/components/ConceptInteractiveDemo";
import { ConceptVisual } from "@/components/ConceptVisual";
import { ArrowRightIcon, ArrowUpRightIcon, MailIcon } from "@/components/Icons";
import { buildMailtoUrl, siteContent } from "@/data/siteContent";

interface ConceptPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteContent.concepts.map((concept) => ({
    slug: concept.slug,
  }));
}

export async function generateMetadata({
  params,
}: ConceptPageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = siteContent.concepts.find((c) => c.slug === slug);

  if (!concept) {
    return { title: "Concept Not Found" };
  }

  return {
    title: `${concept.title} (Self-Initiated Concept)`,
    description: `${concept.badge}. ${concept.summary}`,
  };
}

export default async function ConceptDetailPage({ params }: ConceptPageProps) {
  const { slug } = await params;
  const concept = siteContent.concepts.find((c) => c.slug === slug);

  if (!concept) {
    notFound();
  }

  const otherConcepts = siteContent.concepts.filter((c) => c.slug !== slug);

  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#B9B9C7] transition-colors hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
      >
        <span>&larr; Back to Portfolio</span>
      </Link>

      {/* Concept Header */}
      <div className="animate-fade-rise mt-8">
        <span className="inline-block rounded-full border border-[#FF3B8B]/40 bg-[#FF3B8B]/12 px-3.5 py-1.5 text-xs font-semibold text-[#FF88BC]">
          {concept.badge}
        </span>

        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1B2]">
          {concept.category}
        </p>

        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F6F6F9] sm:text-5xl">
          {concept.title}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#C4C4D2] sm:text-lg">
          {concept.tagline}
        </p>
      </div>

      {/* Original Visual Preview */}
      <div className="animate-image-reveal mt-10 aspect-[16/9] overflow-hidden rounded-3xl border border-white/12 bg-[#0D0D13] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
        <ConceptVisual kind={concept.mockupKind} title={concept.title} />
      </div>

      {/* Fictional Brief & Scope Breakdown */}
      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <div className="space-y-6 md:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-[#F6F6F9]">
              Fictional Brief
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C4C4D2] sm:text-base">
              {concept.fictionalBrief}
            </p>
          </div>

          <div className="rounded-2xl border border-[#FF3B8B]/28 bg-[#15111A] p-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FF88BC]">
              Important Note
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#D4D4E0]">
              {concept.disclaimer}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-7 md:col-span-5">
          <h2 className="font-display text-xl font-semibold text-[#F6F6F9]">
            What This Concept Demonstrates
          </h2>
          <ul className="mt-4 space-y-3">
            {concept.demonstrates.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#C4C4D2]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4794]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Static Interactive Front-End Demo */}
      <div className="mt-12">
        <ConceptInteractiveDemo kind={concept.mockupKind} />
      </div>

      {/* Action Footer */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-[#101016] p-7">
        <div>
          <p className="text-sm font-semibold text-[#F6F6F9]">
            Interested in a similar layout or build?
          </p>
          <p className="mt-1 text-xs text-[#A1A1B2]">
            Explore additional samples on Google Drive or email directly to discuss your scope.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={siteContent.googleDrive.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161F] px-5 py-2.5 text-sm font-medium text-[#F6F6F9] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC]"
          >
            <span>{siteContent.googleDrive.buttonLabel}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>

          <a
            href={buildMailtoUrl(`Inquiry about ${concept.title}`)}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF4794] px-5 py-2.5 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#FF63A4]"
          >
            <MailIcon className="h-4 w-4" />
            <span>Email Dolapo</span>
          </a>
        </div>
      </div>

      {/* Other Concept Studies */}
      <div className="mt-14 border-t border-white/10 pt-10">
        <h2 className="font-display text-xl font-semibold text-[#F6F6F9]">
          More self-initiated concepts
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {otherConcepts.map((other) => (
            <Link
              key={other.id}
              href={`/work/${other.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#101016] p-5 transition-colors hover:border-[#FF3B8B]/50"
            >
              <div>
                <p className="text-[11px] font-medium text-[#FF88BC]">
                  {other.badge}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#F6F6F9]">
                  {other.title}
                </p>
              </div>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-[#A1A1B2] transition-transform group-hover:translate-x-1 group-hover:text-[#FF88BC]" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
