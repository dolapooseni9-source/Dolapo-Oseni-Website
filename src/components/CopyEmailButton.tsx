"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/Icons";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className = "" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#14141B] px-4 py-2.5 text-sm font-medium text-[#E4E4EC] transition-colors hover:border-[#FF3B8B]/60 hover:text-[#FF88BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5EA0] ${className}`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <CheckIcon className="h-4 w-4 text-[#FF88BC]" />
          <span>Email copied</span>
        </>
      ) : (
        <>
          <CopyIcon className="h-4 w-4 text-[#A1A1B2]" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
