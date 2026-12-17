"use client";

import type { ThemeId } from "@/data/themes";
import { CharacterFigure } from "./CharacterFigure";
import { CrowSilhouette } from "./ThemeEmblems";

type ProjectThemeEffectProps = {
  themeId: ThemeId;
  active?: boolean;
  isHovered?: boolean;
  index?: number;
  variant?: "sidebar" | "badge";
};

const NARUTO_SPARKS = [
  { left: "14%", delay: "0s" },
  { left: "34%", delay: "-0.7s" },
  { left: "58%", delay: "-1.3s" },
  { left: "76%", delay: "-1.9s" },
];

/**
 * Signature visual animation rendered on the 7 flagship portfolio projects.
 * - `badge`: compact icon badge for chat detail pills.
 * - `sidebar`: full card FX backdrop + animated miniature CharacterFigure.
 */
export function ProjectThemeEffect({
  themeId,
  active,
  isHovered = false,
  index = 0,
  variant = "sidebar",
}: ProjectThemeEffectProps) {
  if (variant === "badge") {
    return (
      <span
        aria-hidden
        className="relative inline-flex size-5 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-black/35"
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
            <path
              d="M5 19L19 5M9 20L20 9M4 15L15 4"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
        )}

        {themeId === "lelouch" && (
          <svg viewBox="0 0 24 24" fill="none" className="anim-geass-pulse size-3.5 text-fuchsia-400">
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
          <svg viewBox="0 0 24 24" fill="currentColor" className="anim-chidori-crackle size-3.5 text-sky-400">
            <path d="M13.5 2L5 13.5h6l-1.5 8.5L18.5 10h-6L13.5 2Z" />
          </svg>
        )}
      </span>
    );
  }

  const stagger = `${(index % 4) * -0.55}s`;

  return (
    <>
      {/* Contained card FX backdrop (clipped to rounded-xl so CharacterFigure above can jump freely) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
      >
        {themeId === "naruto" && (
          <>
            <span className="absolute inset-y-1.5 left-0 w-[2.5px] rounded-full bg-gradient-to-b from-amber-300 via-amber-500 to-orange-600 shadow-[0_0_10px_rgba(245,158,11,0.9)]" />
            <span
              className={`absolute inset-0 transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-60"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 90% 70% at 85% 90%, rgba(245, 158, 11, 0.18), rgba(234, 88, 12, 0.06) 55%, transparent 80%)",
              }}
            />
            {/* Flickering bottom chakra flame wave */}
            <svg
              viewBox="0 0 240 28"
              preserveAspectRatio="none"
              className="anim-flame-lick absolute inset-x-0 bottom-0 h-5 w-full opacity-75"
              style={{ animationDelay: stagger }}
            >
              <path
                d="M0 28 L0 18 Q18 8 34 19 T68 15 T104 20 T142 12 T180 18 T214 11 T240 19 L240 28 Z"
                fill="url(#narutoFlame)"
              />
              <defs>
                <linearGradient id="narutoFlame" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#EA580C" stopOpacity="0.04" />
                </linearGradient>
              </defs>
            </svg>
            {/* Rising ember sparks */}
            {NARUTO_SPARKS.map((sp, i) => (
              <span
                key={i}
                className="anim-ember-float absolute bottom-1 size-1 rounded-full bg-amber-300 shadow-[0_0_6px_rgba(251,191,36,0.95)]"
                style={{
                  left: sp.left,
                  animationDelay: `calc(${sp.delay} + ${stagger})`,
                }}
              />
            ))}
          </>
        )}

        {themeId === "itachi" && (
          <>
            <span className="absolute inset-y-1.5 left-0 w-[2.5px] rounded-full bg-gradient-to-b from-red-400 via-red-600 to-black shadow-[0_0_10px_rgba(220,38,38,0.85)]" />
            <span
              className={`absolute inset-0 transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-65"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 90% 75% at 85% 90%, rgba(220, 38, 38, 0.2), rgba(0,0,0,0.45) 60%, transparent 85%)",
              }}
            />
            {/* Dark crimson-rimmed Amaterasu flames */}
            <svg
              viewBox="0 0 240 28"
              preserveAspectRatio="none"
              className="anim-flame-lick absolute inset-x-0 bottom-0 h-5 w-full"
              style={{ animationDelay: stagger }}
            >
              <path
                d="M0 28 L0 19 Q20 7 40 19 T80 14 T120 18 T165 11 T205 17 T240 14 L240 28 Z"
                fill="#070304"
                fillOpacity="0.88"
                stroke="#DC2626"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
            </svg>
            {/* Gliding miniature crow silhouettes */}
            <CrowSilhouette
              className="anim-crow-glide absolute top-2 left-0 w-4 text-red-400/75"
              style={{ animationDelay: stagger }}
            />
            <CrowSilhouette
              className="anim-crow-glide absolute bottom-3 left-0 w-3 text-red-300/60"
              style={{ animationDelay: `calc(-1.7s + ${stagger})` }}
            />
          </>
        )}

        {themeId === "zoro" && (
          <>
            <span className="absolute inset-y-1.5 left-0 w-[2.5px] rounded-full bg-gradient-to-b from-emerald-300 via-emerald-500 to-teal-700 shadow-[0_0_10px_rgba(16,185,129,0.85)]" />
            <span
              className={`absolute inset-0 transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-55"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 85% 75% at 85% 80%, rgba(16, 185, 129, 0.16), transparent 75%)",
              }}
            />
            {/* Three staggered Santoryu katana slash beams */}
            <span
              className="anim-katana-triple-slash absolute inset-y-0 w-8"
              style={{
                animationDelay: stagger,
                background:
                  "linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.25), rgba(255,255,255,0.34), transparent)",
              }}
            />
            <span
              className="anim-katana-triple-slash absolute inset-y-0 w-5"
              style={{
                animationDelay: `calc(0.18s + ${stagger})`,
                background:
                  "linear-gradient(90deg, transparent, rgba(52, 211, 153, 0.3), rgba(255,255,255,0.22), transparent)",
              }}
            />
            <span
              className="anim-katana-triple-slash absolute inset-y-0 w-3"
              style={{
                animationDelay: `calc(0.36s + ${stagger})`,
                background:
                  "linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.28), transparent)",
              }}
            />
          </>
        )}

        {themeId === "lelouch" && (
          <>
            <span className="absolute inset-y-1.5 left-0 w-[2.5px] rounded-full bg-gradient-to-b from-amber-300 via-fuchsia-500 to-fuchsia-700 shadow-[0_0_10px_rgba(192,38,211,0.8)]" />
            {/* Subtle tactical chess grid sheen */}
            <span
              className={`absolute inset-0 transition-opacity duration-300 ${
                isHovered ? "opacity-[0.14]" : "opacity-[0.07]"
              }`}
              style={{
                backgroundImage:
                  "linear-gradient(45deg, rgba(234,179,8,0.5) 25%, transparent 25%), linear-gradient(-45deg, rgba(192,38,211,0.5) 25%, transparent 25%)",
                backgroundSize: "18px 18px",
              }}
            />
            {/* Pulsing violet & gold top/bottom hairline */}
            <span
              className="anim-geass-border-glow absolute inset-x-3 top-0 h-px"
              style={{
                animationDelay: stagger,
                background:
                  "linear-gradient(90deg, transparent, rgba(192,38,211,0.85), rgba(234,179,8,0.85), transparent)",
              }}
            />
            <span
              className="anim-geass-border-glow absolute inset-x-3 bottom-0 h-px"
              style={{
                animationDelay: `calc(-1.1s + ${stagger})`,
                background:
                  "linear-gradient(90deg, transparent, rgba(234,179,8,0.8), rgba(192,38,211,0.85), transparent)",
              }}
            />
          </>
        )}

        {themeId === "sasuke" && (
          <>
            <span className="absolute inset-y-1.5 left-0 w-[2.5px] rounded-full bg-gradient-to-b from-sky-300 via-indigo-500 to-indigo-700 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
            <span
              className={`absolute inset-0 transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-60"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 85% 75% at 85% 80%, rgba(56, 189, 248, 0.17), rgba(99, 102, 241, 0.08) 55%, transparent 80%)",
              }}
            />
            {/* Crackling SVG Chidori arcs along top & bottom */}
            <svg
              viewBox="0 0 240 52"
              preserveAspectRatio="none"
              fill="none"
              className="anim-chidori-arc-flash absolute inset-0 size-full"
              style={{ animationDelay: stagger }}
            >
              <path
                d="M18 4 L48 8 L62 3 L96 9 L122 4 L158 7"
                stroke="#38BDF8"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M72 48 L108 44 L124 49 L164 43 L192 47"
                stroke="#818CF8"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </>
        )}
      </span>

      {/* Animated miniature anime figure (works while idle, jumps happily on hover) */}
      <CharacterFigure themeId={themeId} isHovered={isHovered} index={index} />
    </>
  );
}
