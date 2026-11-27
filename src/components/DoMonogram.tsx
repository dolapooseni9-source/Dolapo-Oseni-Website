import { useId } from "react";

interface DoMonogramProps {
  /** Pixel dimensions (square 1:1) */
  size?: number;
  className?: string;
  decorative?: boolean;
  title?: string;
}

/**
 * Custom connected & interlocking "DO" geometric monogram.
 *
 * Stored in: src/components/DoMonogram.tsx
 * Matching favicon file: src/app/icon.svg
 *
 * Geometry:
 * - Left glyph ("D") and right glyph ("O") interlock across x=27..37.5:
 *   D passes OVER O along the upper arch and UNDER O along the lower arch,
 *   using unique SVG <mask> IDs so the cutouts stay transparent on any surface.
 */
export function DoMonogram({
  size = 40,
  className = "",
  decorative = false,
  title = "Dolapo Oseni DO monogram",
}: DoMonogramProps) {
  const uid = useId().replace(/:/g, "");
  const maskD = `do-mask-d-${uid}`;
  const maskO = `do-mask-o-${uid}`;
  const gradPink = `do-pink-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
    >
      {decorative ? null : <title>{title}</title>}
      <defs>
        <linearGradient
          id={gradPink}
          x1="28"
          y1="16"
          x2="54"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF3B8B" />
          <stop offset="100%" stopColor="#FF88BC" />
        </linearGradient>

        {/* Cuts out O where the upper arch of D passes OVER O */}
        <mask id={maskO}>
          <rect x="0" y="0" width="64" height="64" fill="white" />
          <path
            d="M 23 16 C 32.5 16.4 37.5 22.5 37.5 31"
            stroke="black"
            strokeWidth="9.5"
            strokeLinecap="round"
            fill="none"
          />
        </mask>

        {/* Cuts out D where the lower-left arch of O passes OVER D */}
        <mask id={maskD}>
          <rect x="0" y="0" width="64" height="64" fill="white" />
          <path
            d="M 27 33 C 27.3 41.5 32.4 47.7 40 48"
            stroke="black"
            strokeWidth="9.5"
            strokeLinecap="round"
            fill="none"
          />
        </mask>
      </defs>

      {/* Interlocking "O" */}
      <path
        d="M 40.5 16 C 48.8 16 54 22.5 54 32 C 54 41.5 48.8 48 40.5 48 C 32.2 48 27 41.5 27 32 C 27 22.5 32.2 16 40.5 16 Z"
        stroke={`url(#${gradPink})`}
        strokeWidth="4.8"
        strokeLinejoin="round"
        mask={`url(#${maskO})`}
      />

      {/* Interlocking "D" */}
      <path
        d="M 10.5 16 H 21.5 C 31.8 16 37.5 22.5 37.5 32 C 37.5 41.5 31.8 48 21.5 48 H 10.5 Z"
        stroke="#F5F5F7"
        strokeWidth="4.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        mask={`url(#${maskD})`}
      />

      {/* Precision central bridge tying the inner D spine toward the O nexus */}
      <circle cx="27.2" cy="32" r="2.1" fill="#FF3B8B" />
    </svg>
  );
}
