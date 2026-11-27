"use client";

import { useState } from "react";
import type { ConceptProject } from "@/data/siteContent";

interface ConceptInteractiveDemoProps {
  kind: ConceptProject["mockupKind"];
}

const SHOPIFY_ITEMS = [
  {
    id: "serum",
    name: "Barrier Renewal Serum",
    category: "Serums",
    size: "30 ml",
    note: "Lightweight daily botanical serum mockup",
  },
  {
    id: "elixir",
    name: "Evening Silk Drops",
    category: "Serums",
    size: "50 ml",
    note: "Restorative overnight oil-serum mockup",
  },
  {
    id: "cleanser",
    name: "Cloud Velvet Cleanser",
    category: "Cleansers",
    size: "120 ml",
    note: "Gentle gel-to-milk cleanser mockup",
  },
];

const CHATBOT_PROMPTS = [
  {
    id: "timeline",
    question: "How do project timelines work?",
    answer:
      "Each fictional milestone card tracks design, review, and handoff steps in one clear timeline view.",
  },
  {
    id: "onboarding",
    question: "What is included at kickoff?",
    answer:
      "Visitors see a brief welcome checklist, shared folder links, and a direct email escalation option.",
  },
  {
    id: "hours",
    question: "Can it reply outside business hours?",
    answer:
      "Yes—scripted quick-reply prompts cover common questions immediately and invite visitors to email for custom requests.",
  },
];

/**
 * Interactive static front-end demos for the 3 self-initiated concept detail pages.
 * Explicitly non-transactional and disconnected from any live backend or AI service.
 */
export function ConceptInteractiveDemo({ kind }: ConceptInteractiveDemoProps) {
  const [shopifyFilter, setShopifyFilter] = useState<string>("All");
  const [bagCount, setBagCount] = useState<number>(1);
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");
  const [activePromptId, setActivePromptId] = useState<string>(CHATBOT_PROMPTS[0].id);

  if (kind === "shopify") {
    const filtered =
      shopifyFilter === "All"
        ? SHOPIFY_ITEMS
        : SHOPIFY_ITEMS.filter((item) => item.category === shopifyFilter);

    return (
      <div className="rounded-3xl border border-white/12 bg-[#0E0E14] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF88BC]">
              Interactive Static Storefront Demo
            </p>
            <p className="mt-1 text-xs text-[#A1A1B2]">
              Demonstration only — no live Shopify store or checkout is connected.
            </p>
          </div>

          <div className="rounded-full border border-[#FF3B8B]/35 bg-[#FF3B8B]/12 px-4 py-1.5 text-xs font-semibold text-[#FF88BC]">
            Demo Bag: {bagCount}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter concept products">
          {["All", "Serums", "Cleansers"].map((tab) => {
            const active = shopifyFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setShopifyFilter(tab)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                  active
                    ? "bg-[#FF4794] text-[#070709]"
                    : "border border-white/12 bg-[#16161F] text-[#C4C4D2] hover:border-[#FF3B8B]/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#14141C] p-5"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#FF88BC]">
                  {item.category} · {item.size}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-[#F6F6F9]">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B9B9C7]">
                  {item.note}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBagCount((c) => c + 1)}
                className="mt-5 rounded-full border border-white/15 bg-[#1B1B26] px-4 py-2 text-xs font-medium text-[#F6F6F9] transition-colors hover:border-[#FF4794] hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0]"
              >
                Preview add to bag
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "service-web") {
    return (
      <div className="rounded-3xl border border-white/12 bg-[#0E0E14] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF88BC]">
              Responsive Breakpoint Preview
            </p>
            <p className="mt-1 text-xs text-[#A1A1B2]">
              Toggle between desktop and narrow mobile wireframe layout concepts.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-white/12 bg-[#14141C] p-1">
            {(["desktop", "mobile"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewportMode === mode}
                onClick={() => setViewportMode(mode)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                  viewportMode === mode
                    ? "bg-[#FF4794] text-[#070709]"
                    : "text-[#B9B9C7] hover:text-white"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <div
            className={`w-full rounded-2xl border border-white/12 bg-[#09090D] p-5 transition-all duration-300 ${
              viewportMode === "mobile" ? "max-w-[330px]" : "max-w-full"
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#B9B9C7]">
              <span className="font-semibold text-[#F6F6F9]">
                Kestrel Advisory (Fictional)
              </span>
              <span className="rounded-full bg-[#FF4794]/15 px-2.5 py-0.5 text-[10px] text-[#FF88BC]">
                {viewportMode === "desktop" ? "1440px Grid" : "390px Stack"}
              </span>
            </div>

            <div
              className={`mt-5 grid gap-4 ${
                viewportMode === "desktop" ? "md:grid-cols-3" : "grid-cols-1"
              }`}
            >
              {[
                "01 · Operations Discovery",
                "02 · Workflow Architecture",
                "03 · Launch & Support",
              ].map((step) => (
                <div
                  key={step}
                  className="rounded-xl border border-white/10 bg-[#14141C] p-4"
                >
                  <p className="text-xs font-semibold text-[#F6F6F9]">{step}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1B2]">
                    Structured service scope card demonstrating scannable hierarchy.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activePrompt =
    CHATBOT_PROMPTS.find((item) => item.id === activePromptId) ??
    CHATBOT_PROMPTS[0];

  return (
    <div className="rounded-3xl border border-white/12 bg-[#0E0E14] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF88BC]">
            Interactive Static Front-End Demo
          </p>
          <p className="mt-1 text-xs text-[#A1A1B2]">
            Pre-scripted front-end responses only — no live AI model or backend is connected.
          </p>
        </div>
        <span className="rounded-full border border-white/12 bg-[#16161F] px-3 py-1 text-[11px] font-medium text-[#C4C4D2]">
          Static Scripted UI
        </span>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <div className="space-y-2.5 md:col-span-5" role="group" aria-label="Sample chatbot prompts">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#A1A1B2]">
            Select a prompt
          </p>
          {CHATBOT_PROMPTS.map((item) => {
            const selected = item.id === activePrompt.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActivePromptId(item.id)}
                className={`block w-full rounded-xl border px-4 py-3 text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${
                  selected
                    ? "border-[#FF4794]/60 bg-[#FF4794]/12 text-[#F6F6F9]"
                    : "border-white/10 bg-[#14141C] text-[#C4C4D2] hover:border-white/25 hover:text-white"
                }`}
              >
                {item.question}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#09090D] p-5 md:col-span-7">
          <div className="space-y-3">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm border border-[#FF3B8B]/35 bg-[#FF3B8B]/14 px-4 py-2.5 text-xs text-[#F6F6F9]">
              {activePrompt.question}
            </div>
            <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#16161F] px-4 py-3 text-xs leading-relaxed text-[#D4D4E0]">
              {activePrompt.answer}
            </div>
          </div>

          <p className="mt-5 border-t border-white/8 pt-3 text-[11px] text-[#8D8D9E]">
            Demo note: Clicking prompts switches local static messages only.
          </p>
        </div>
      </div>
    </div>
  );
}
