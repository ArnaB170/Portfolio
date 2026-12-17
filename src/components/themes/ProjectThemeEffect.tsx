"use client";

import type { ThemeId } from "@/data/themes";
import { CrowSilhouette } from "./ThemeEmblems";

type ProjectThemeEffectProps = {
  themeId: ThemeId;
  active?: boolean;
};

/**
 * Signature visual animation rendered on the 7 flagship portfolio projects in the
 * sidebar — dynamically morphs to match the active character theme.
 */
export function ProjectThemeEffect({ themeId, active }: ProjectThemeEffectProps) {
  return (
    <>
      {/* Subtle animated row sheen / aura overlay */}
      {themeId === "zoro" && (
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          <span
            className="anim-katana-sweep absolute inset-y-0 w-10"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.22), rgba(255,255,255,0.28), transparent)",
            }}
          />
        </span>
      )}

      {themeId === "naruto" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-orange-600 shadow-[0_0_8px_rgba(245,158,11,0.8)]"
        />
      )}

      {themeId === "itachi" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-gradient-to-b from-red-400 via-red-600 to-black shadow-[0_0_8px_rgba(220,38,38,0.8)]"
        />
      )}

      {themeId === "lelouch" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-gradient-to-b from-amber-400 via-fuchsia-500 to-fuchsia-700 shadow-[0_0_8px_rgba(192,38,211,0.75)]"
        />
      )}

      {themeId === "sasuke" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-gradient-to-b from-sky-400 via-indigo-500 to-indigo-700 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
        />
      )}

      {/* Compact signature icon on the right side of the project row */}
      <span
        aria-hidden
        className="relative inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-black/30"
      >
        {themeId === "naruto" && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="anim-chakra-flicker size-3.5 text-amber-400 drop-shadow-[0_0_6px_rgba(245,158,11,0.7)]"
          >
            <path
              d="M12.5 2.5c.8 3.2-1 5.2-2.2 6.8C9 11 8.5 12.2 8.5 13.8a3.5 3.5 0 0 0 7 0c0-1.9-1.1-3.3-2-4.6-.4-.6-.9-1.4-1-2.5 3 1.7 5.5 4.8 5.5 8.1a6 6 0 1 1-12 0c0-4.2 3-7.6 6.5-12.3Z"
              fill="currentColor"
            />
          </svg>
        )}

        {themeId === "itachi" && (
          <span className="anim-amaterasu-pulse relative inline-flex size-4 items-center justify-center rounded-full border border-red-500/50 bg-black">
            <CrowSilhouette className="anim-crow-drift size-3 text-red-400" />
          </span>
        )}

        {themeId === "zoro" && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={`size-3.5 text-emerald-400 ${active ? "drop-shadow-[0_0_6px_rgba(16,185,129,0.9)]" : ""}`}
          >
            <path d="M5 19L19 5M9 20L20 9M4 15L15 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        )}

        {themeId === "lelouch" && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="anim-geass-pulse size-3.5 text-fuchsia-400"
          >
            <path
              d="M12 6c1.2 3 2.2 5 2.2 7.2 0 1.8-.9 3.3-2.2 4.8-1.3-1.5-2.2-3-2.2-4.8C9.8 11 10.8 9 12 6Z"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M3.5 10c3.2.4 5.5 1.7 6.8 4-2.3-.3-4.4 0-6 1 1.2-1.3 1.2-3-.8-5Zm17 0c-3.2.4-5.5 1.7-6.8 4 2.3-.3 4.4 0 6 1-1.2-1.3-1.2-3 .8-5Z"
              stroke="#EAB308"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {themeId === "sasuke" && (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="anim-chidori-crackle size-3.5 text-sky-400"
          >
            <path d="M13.5 2L5 13.5h6l-1.5 8.5L18.5 10h-6L13.5 2Z" />
          </svg>
        )}
      </span>
    </>
  );
}
