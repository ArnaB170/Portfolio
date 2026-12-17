"use client";

import type { ThemeId } from "@/data/themes";
import { CrowSilhouette } from "./ThemeEmblems";

type CharacterFigureProps = {
  themeId: ThemeId;
  isHovered: boolean;
  index?: number;
};

/**
 * Miniature stylized anime character figure rendered inside each featured sidebar project.
 * Idle state: calmly performs their signature craft ("doing their work").
 * Hovered / focused state: jumps in happiness with smiling eyes and celebration sparkles.
 */
export function CharacterFigure({
  themeId,
  isHovered,
  index = 0,
}: CharacterFigureProps) {
  const idleDelay = `${(index % 5) * -0.45}s`;

  const sparkleColor =
    themeId === "naruto"
      ? "#FBBF24"
      : themeId === "itachi"
        ? "#F87171"
        : themeId === "zoro"
          ? "#34D399"
          : themeId === "lelouch"
            ? "#EAB308"
            : "#38BDF8";

  const shadowColor =
    themeId === "naruto"
      ? "rgba(245,158,11,0.45)"
      : themeId === "itachi"
        ? "rgba(220,38,38,0.48)"
        : themeId === "zoro"
          ? "rgba(16,185,129,0.45)"
          : themeId === "lelouch"
            ? "rgba(192,38,211,0.48)"
            : "rgba(56,189,248,0.48)";

  return (
    <span
      aria-hidden
      className="relative z-10 flex h-11 w-10 shrink-0 items-end justify-center overflow-visible select-none"
    >
      {/* Ground shadow — shrinks smoothly when the figure jumps */}
      <span
        className="pointer-events-none absolute bottom-0.5 h-1.5 w-6 rounded-full blur-[1px] transition-transform duration-200"
        style={{
          backgroundColor: shadowColor,
          transform: isHovered ? "scaleX(0.68) scaleY(0.75)" : "scaleX(1) scaleY(1)",
        }}
      />

      {/* Character SVG stage */}
      <svg
        viewBox="0 0 44 48"
        fill="none"
        className={`relative h-11 w-10 overflow-visible ${
          isHovered ? "anim-char-joy-jump" : "anim-char-idle-bob"
        }`}
        style={isHovered ? undefined : { animationDelay: idleDelay }}
      >
        {/* Celebration stars when hovering */}
        {isHovered && (
          <g fill={sparkleColor} className="anim-char-sparkle-pop">
            <path d="M8 6l1 2.2L11.2 9 9 9.8 8 12l-1-2.2L4.8 9 7 8.2 8 6Z" />
            <path d="M36 5l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9.9-1.9Z" />
            <circle cx="38" cy="18" r="1.1" opacity="0.9" />
          </g>
        )}

        {themeId === "naruto" && (
          <g>
            {/* Torso — iconic orange/black shinobi jacket */}
            <rect x="16" y="26" width="12" height="12" rx="3" fill="#F97316" />
            <path d="M16 26h12v3H16z" fill="#18181B" />
            <path d="M21.5 29v9" stroke="#18181B" strokeWidth="1.2" />
            {/* Legs */}
            <rect x="17" y="38" width="4" height="6" rx="1.5" fill="#EA580C" />
            <rect x="23" y="38" width="4" height="6" rx="1.5" fill="#EA580C" />
            <rect x="16.5" y="42.5" width="5" height="2.2" rx="1" fill="#1E293B" />
            <rect x="22.5" y="42.5" width="5" height="2.2" rx="1" fill="#1E293B" />

            {/* Arms + Work vs Joy */}
            {isHovered ? (
              <>
                <path d="M16 28L10 21" stroke="#F97316" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M28 28L34 21" stroke="#F97316" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx="9.5" cy="20" r="1.8" fill="#FDE68A" />
                <circle cx="34.5" cy="20" r="1.8" fill="#FDE68A" />
              </>
            ) : (
              <>
                <path d="M16 28L11.5 28.5" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                <path d="M28 28L31 33" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
                {/* Spinning Rasengan orb in outstretched hand */}
                <g className="anim-char-rasengan-spin" style={{ animationDelay: idleDelay }}>
                  <circle cx="11" cy="28" r="4.2" fill="#38BDF8" fillOpacity="0.28" />
                  <circle
                    cx="11"
                    cy="28"
                    r="3.2"
                    stroke="#7DD3FC"
                    strokeWidth="1.2"
                    strokeDasharray="3.5 2"
                  />
                  <circle cx="11" cy="28" r="1.5" fill="#E0F2FE" />
                </g>
              </>
            )}

            {/* Head & spiky golden hair */}
            <circle cx="22" cy="18" r="7.5" fill="#FDE68A" />
            <path
              d="M14 15l2-5 3.5 2.5L22 8l2.5 4.5L28 10l2 5c-1.5-2.5-4.5-3.5-8-3.5s-6.5 1-8 3.5Z"
              fill="#FACC15"
            />
            {/* Konoha headband */}
            <rect x="14.5" y="13" width="15" height="3" rx="1" fill="#1E293B" />
            <rect x="19" y="13.4" width="6" height="2.2" rx="0.6" fill="#CBD5E1" />
            {/* Whiskers */}
            <path
              d="M16 19.5h2M16 21h1.8M26 19.5h2M26.2 21H28"
              stroke="#B45309"
              strokeWidth="0.7"
              strokeLinecap="round"
            />
            {/* Eyes & mouth */}
            {isHovered ? (
              <>
                <path d="M18.2 18.6q1.2-1.4 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M23.4 18.6q1.2-1.4 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M19.8 21.6q2.2 2.2 4.4 0" fill="#991B1B" stroke="#18181B" strokeWidth="0.9" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="19.5" cy="18.8" r="1.1" fill="#0EA5E9" />
                <circle cx="24.5" cy="18.8" r="1.1" fill="#0EA5E9" />
                <path d="M20.5 22.2h3" stroke="#78350F" strokeWidth="1" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {themeId === "itachi" && (
          <g>
            {/* Tiny fluttering crow companion */}
            <g
              className="anim-char-crow-hop"
              style={isHovered ? { animationDuration: "0.65s" } : { animationDelay: idleDelay }}
            >
              <CrowSilhouette className="text-red-400" x={30} y={isHovered ? 12 : 16} width={12} height={8} />
            </g>

            {/* High-collar black Akatsuki cloak with red cloud hints */}
            <path d="M14 25h16l2 16H12l2-16Z" fill="#0F0A0C" stroke="#DC2626" strokeWidth="0.9" />
            <path d="M15.5 24h13l-1 4h-11l-1-4Z" fill="#1F1216" stroke="#DC2626" strokeWidth="0.8" />
            <circle cx="18" cy="34" r="1.5" fill="#DC2626" opacity="0.85" />
            <circle cx="26" cy="37" r="1.4" fill="#DC2626" opacity="0.8" />
            {/* Boots */}
            <rect x="17" y="41" width="3.8" height="3.5" rx="1" fill="#18181B" />
            <rect x="23.2" y="41" width="3.8" height="3.5" rx="1" fill="#18181B" />

            {/* Arms */}
            {isHovered ? (
              <>
                <path d="M14 28L9.5 21" stroke="#0F0A0C" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M30 28L34.5 21" stroke="#0F0A0C" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx="9.2" cy="20.2" r="1.6" fill="#FDE68A" />
                <circle cx="34.8" cy="20.2" r="1.6" fill="#FDE68A" />
              </>
            ) : (
              /* Shinobi hand seal work pose */
              <>
                <path d="M15 29l5 2" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M29 29l-5 2" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="22" cy="30.8" r="1.8" fill="#FDE68A" />
              </>
            )}

            {/* Sleek dark hair & face */}
            <path d="M13.5 17c0-5.5 3.8-9 8.5-9s8.5 3.5 8.5 9v8H13.5v-8Z" fill="#09090B" />
            <circle cx="22" cy="18.2" r="7" fill="#FDE68A" />
            <path d="M15 15c2-4 5-5.5 7-5.5s5 1.5 7 5.5c-2.5-1.2-5-1.5-7-1.5s-4.5.3-7 1.5Z" fill="#09090B" />
            {/* Side hair framing face */}
            <path d="M14.5 16v7M29.5 16v7" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />
            {/* Slashed headband */}
            <rect x="15" y="13.2" width="14" height="2.6" rx="0.8" fill="#18181B" />
            <rect x="19.2" y="13.5" width="5.6" height="2" rx="0.5" fill="#94A3B8" />
            <path d="M20 14.5h4" stroke="#09090B" strokeWidth="0.9" />
            {/* Subtle stress lines */}
            <path d="M19 20.5l-.6 1.5M25 20.5l.6 1.5" stroke="#92400E" strokeWidth="0.6" strokeLinecap="round" />
            {/* Eyes & mouth */}
            {isHovered ? (
              <>
                <path d="M18.2 18.6q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M23.4 18.6q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M20 22q2 1.8 4 0" stroke="#78350F" strokeWidth="1.1" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="19.5" cy="18.8" r="1.15" fill="#DC2626" />
                <circle cx="24.5" cy="18.8" r="1.15" fill="#DC2626" />
                <path d="M20.5 22.3h3" stroke="#78350F" strokeWidth="0.9" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {themeId === "zoro" && (
          <g>
            {/* Torso — green coat & haramaki sash */}
            <rect x="16" y="26" width="12" height="12" rx="2.5" fill="#065F46" />
            <rect x="16" y="33.5" width="12" height="4" fill="#10B981" />
            {/* Legs */}
            <rect x="17" y="38" width="4" height="6" rx="1.4" fill="#064E3B" />
            <rect x="23" y="38" width="4" height="6" rx="1.4" fill="#064E3B" />
            <rect x="16.5" y="42.5" width="5" height="2" rx="1" fill="#09090B" />
            <rect x="22.5" y="42.5" width="5" height="2" rx="1" fill="#09090B" />

            {/* Arms + Katana training vs Dual-Blade Victory Jump */}
            {isHovered ? (
              <>
                <path d="M16 28L10 21" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
                <path d="M28 28L34 21" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
                <path d="M9.5 20.5L3 11" stroke="#E2E8F0" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M34.5 20.5L41 11" stroke="#E2E8F0" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="9.5" cy="20" r="1.6" fill="#FDE68A" />
                <circle cx="34.5" cy="20" r="1.6" fill="#FDE68A" />
              </>
            ) : (
              <>
                <path d="M28 28L32 33" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
                {/* Swinging katana training arm */}
                <g className="anim-char-sword-swing" style={{ animationDelay: idleDelay }}>
                  <path d="M16 28L11 31" stroke="#065F46" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="11" cy="31" r="1.6" fill="#FDE68A" />
                  <path d="M11 31L2 20" stroke="#E2E8F0" strokeWidth="1.7" strokeLinecap="round" />
                  <path
                    d="M4 17c-2.5 3-3 6-1.5 9"
                    stroke="#34D399"
                    strokeWidth="1.2"
                    strokeOpacity="0.8"
                    strokeLinecap="round"
                  />
                </g>
              </>
            )}

            {/* Head & spiky emerald hair */}
            <circle cx="22" cy="18" r="7.4" fill="#FDE68A" />
            <path
              d="M14.2 15.5l1.3-4.5 3 1.8 3.5-4.2 3.5 4.2 3-1.8 1.3 4.5c-2-2.2-5-3-7.8-3s-5.8.8-7.8 3Z"
              fill="#10B981"
            />
            {/* Iconic left-eye scar */}
            <path d="M18.6 16.2l1.6 4.8" stroke="#991B1B" strokeWidth="0.9" strokeLinecap="round" />
            {/* Eyes & mouth */}
            {isHovered ? (
              <>
                <path d="M18.2 18.6q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M23.4 18.6q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M19.8 21.6q2.2 2 4.4 0" fill="#991B1B" stroke="#18181B" strokeWidth="0.9" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M18.5 18.8h2" stroke="#18181B" strokeWidth="1.1" strokeLinecap="round" />
                <circle cx="24.5" cy="18.8" r="1.1" fill="#18181B" />
                <path d="M20.4 22.2h3.2" stroke="#78350F" strokeWidth="1" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {themeId === "lelouch" && (
          <g>
            {/* High-collar Zero imperial cloak with gold trim */}
            <path
              d="M13 25h18l2.5 16.5H10.5L13 25Z"
              fill="#1E1028"
              stroke="#EAB308"
              strokeWidth="0.9"
            />
            <path d="M15.5 24h13l-1 4h-11l-1-4Z" fill="#2E1065" stroke="#EAB308" strokeWidth="0.8" />
            <path d="M22 28v13.5" stroke="#C026D3" strokeWidth="1" opacity="0.7" />

            {/* Arms + Chess King piece tactical glide vs Victory pose */}
            {isHovered ? (
              <>
                <path d="M14 28L9.5 20.5" stroke="#1E1028" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M30 28L34.5 20.5" stroke="#1E1028" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx="9.2" cy="19.8" r="1.6" fill="#FDE68A" />
                <circle cx="34.8" cy="19.8" r="1.6" fill="#FDE68A" />
              </>
            ) : (
              <>
                <path d="M14 29l-3 3" stroke="#1E1028" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M30 29l2.5 3.5" stroke="#1E1028" strokeWidth="2.8" strokeLinecap="round" />
                {/* Gliding golden chess king piece */}
                <g className="anim-char-chess-glide" style={{ animationDelay: idleDelay }}>
                  <path d="M7.5 34h5l-.8-4.5H8.3L7.5 34Z" fill="#EAB308" />
                  <circle cx="10" cy="28.3" r="1.2" fill="#FDE047" />
                  <path d="M10 25.5v2M9 26.5h2" stroke="#FDE047" strokeWidth="0.9" strokeLinecap="round" />
                </g>
              </>
            )}

            {/* Sharp dark hair & face */}
            <circle cx="22" cy="18" r="7.2" fill="#FDE68A" />
            <path
              d="M14 17c.5-5.5 3.8-8.8 8-8.8s7.5 3.3 8 8.8l-2-2.2-2.5 1.8-3.5-2.6-3.5 2.6-2.5-1.8-2 2.2Z"
              fill="#18181B"
            />
            {isHovered ? (
              <>
                <path d="M18.2 18.6q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M23.4 18.6q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M19.8 21.8q2.2 1.9 4.4 0" stroke="#78350F" strokeWidth="1.1" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* One Geass magenta eye glint */}
                <circle cx="19.5" cy="18.8" r="1.2" fill="#E879F9" />
                <circle cx="24.5" cy="18.8" r="1.1" fill="#4338CA" />
                <path d="M20.3 22.2q1.7.7 3.4 0" stroke="#78350F" strokeWidth="1" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {themeId === "sasuke" && (
          <g>
            {/* Torso — high-collar midnight shinobi shirt + purple waist rope */}
            <rect x="16" y="26" width="12" height="12" rx="2.5" fill="#312E81" />
            <path d="M16 24.5h12v3.5H16z" fill="#1E1B4B" />
            <rect x="15.5" y="34" width="13" height="2.8" rx="1.2" fill="#7C3AED" />
            {/* Legs */}
            <rect x="17" y="38" width="4" height="6" rx="1.4" fill="#18181B" />
            <rect x="23" y="38" width="4" height="6" rx="1.4" fill="#18181B" />
            <rect x="16.5" y="42.5" width="5" height="2" rx="1" fill="#09090B" />
            <rect x="22.5" y="42.5" width="5" height="2" rx="1" fill="#09090B" />

            {/* Arms + Chidori forging vs Happy jump */}
            {isHovered ? (
              <>
                <path d="M16 28L10 21" stroke="#312E81" strokeWidth="3" strokeLinecap="round" />
                <path d="M28 28L34 21" stroke="#312E81" strokeWidth="3" strokeLinecap="round" />
                <circle cx="9.5" cy="20.2" r="1.6" fill="#FDE68A" />
                <circle cx="34.5" cy="20.2" r="1.6" fill="#FDE68A" />
              </>
            ) : (
              <>
                <path d="M16 28L11.5 29" stroke="#312E81" strokeWidth="3" strokeLinecap="round" />
                <path d="M28 28L31.5 33" stroke="#312E81" strokeWidth="3" strokeLinecap="round" />
                {/* Crackling Chidori electric sphere */}
                <g className="anim-char-chidori-buzz" style={{ animationDelay: idleDelay }}>
                  <circle cx="11" cy="29" r="4.2" fill="#38BDF8" fillOpacity="0.32" />
                  <path
                    d="M8 26l2.5 2-1.8 2.4L12.5 29l1.2 2.8M13.5 26l-1.5 2"
                    stroke="#BAE6FD"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                  />
                  <circle cx="11" cy="29" r="1.6" fill="#FFFFFF" />
                </g>
              </>
            )}

            {/* Spiky indigo-black duckbutt hair & face */}
            <path d="M12.5 14l3-4.5 3 2L22 7l3.5 4.5 3-2 3 4.5-2 3.5h-15l-2-3.5Z" fill="#09090B" />
            <circle cx="22" cy="18.2" r="7.2" fill="#FDE68A" />
            <path
              d="M15 15.5l2.5 1.8 2-2.6 2.5 3.2 2.5-3.2 2 2.6 2.5-1.8c-1.5-3.5-4.2-5-7-5s-5.5 1.5-7 5Z"
              fill="#09090B"
            />
            {isHovered ? (
              <>
                <path d="M18.2 18.8q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M23.4 18.8q1.2-1.3 2.4 0" stroke="#18181B" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M20 22q2 1.7 4 0" stroke="#78350F" strokeWidth="1.1" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="19.5" cy="18.9" r="1.1" fill="#6366F1" />
                <circle cx="24.5" cy="18.9" r="1.1" fill="#DC2626" />
                <path d="M20.5 22.4h3" stroke="#78350F" strokeWidth="0.95" strokeLinecap="round" />
              </>
            )}
          </g>
        )}
      </svg>
    </span>
  );
}
