import type { SVGProps } from "react";
import type { ThemeId } from "@/data/themes";

type EmblemProps = {
  themeId: ThemeId;
  className?: string;
};

/** Precision minimalist SVG emblems per character theme — zero raster artwork. */
export function ThemeEmblem({ themeId, className }: EmblemProps) {
  switch (themeId) {
    case "naruto":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="32" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="6 4" />
          {/* Uzumaki spiral */}
          <path
            d="M40 40c0-3.5 3-6 6-6 4.5 0 7.5 4 7.5 8.5 0 6.5-5.5 11.5-12 11.5-8.5 0-15-7-15-15.5 0-10.5 8.5-19 19-19 9 0 16.5 6.2 18.5 14.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Subtle flame tip */}
          <path
            d="M40 10l4 7.5-4-2-4 2L40 10Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
        </svg>
      );

    case "itachi":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="31" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="20" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          {/* Geometric 3-blade Mangekyō pinwheel */}
          <path
            d="M40 12c6 9 5 18 0 28-5-10-6-19 0-28Zm24.2 42c-10.8 0.8-18.1-4.6-24.2-14 11.1 0.5 18.6 5.6 24.2 14Zm-48.4 0c5.6-8.4 13.1-13.5 24.2-14-6.1 9.4-13.4 14.8-24.2 14Z"
            fill="currentColor"
            fillOpacity="0.85"
          />
          <circle cx="40" cy="40" r="7" fill="#0A0607" stroke="currentColor" strokeWidth="2" />
          <circle cx="40" cy="40" r="2.2" fill="currentColor" />
        </svg>
      );

    case "zoro":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="31" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.4" />
          {/* Three intersecting Santoryu katana slash arcs */}
          <path
            d="M16 58L64 16"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M22 65L66 26"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14 48L58 10"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16 26l48 28"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          <circle cx="40" cy="39" r="3.5" fill="currentColor" />
        </svg>
      );

    case "lelouch":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          <circle cx="40" cy="40" r="31" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.3" />
          {/* Stylized Geass winged sigil */}
          <path
            d="M40 20c3 9 6 15 6 22 0 5-2.6 9-6 13-3.4-4-6-8-6-13 0-7 3-13 6-22Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M13 33c10 1 17 5 21 12-7-1-14 0-19 3 4-4 4-9-2-15Zm54 0c-10 1-17 5-21 12 7-1 14 0 19 3-4-4-4-9 2-15Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M40 12l4 5-4 5-4-5 4-5Z" fill="currentColor" fillOpacity="0.85" />
          <path d="M22 57h36" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "sasuke":
      return (
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
          {/* Concentric precision rings */}
          <circle cx="40" cy="40" r="31" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.3" />
          <circle cx="40" cy="40" r="22" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
          <circle cx="40" cy="40" r="13" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.1" />
          {/* Chidori high-voltage lightning bolt */}
          <path
            d="M45 14L27 42h13l-5 24 18-28H40l5-24Z"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <path
            d="M15 24l11 9M65 56l-11-9M63 23l-10 9"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/** Minimal vector crow silhouette for Itachi transitions & atmospheric accents. */
export function CrowSilhouette({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 40" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M61 10c-5.5 2.5-11 2-17-1-5.2-2.6-9.5-5.5-15-6-2.5-.2-5.5.8-7.5 2.5L13 3l2.5 5.5C9.5 11.5 4.5 17 1 24c6-2.5 11.5-3.2 17-2-3.5 3.5-5.5 7.5-7 13 5.5-3.8 10.5-6.2 16-7.2 3.2-.6 6.8-.4 10.2.8 4.2 1.5 8.5 4 12.8 7.4-1.5-5.8-3.8-10.2-7-13.5 6.2.5 12.2-1.5 18-5.5-3.2-.2-6.2-1.2-8.8-2.8 3.2-.8 6.1-2.2 8.8-4.2Z" />
    </svg>
  );
}
