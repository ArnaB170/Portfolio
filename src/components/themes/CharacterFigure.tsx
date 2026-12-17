"use client";

import type { ThemeId } from "@/data/themes";

type CharacterFigureProps = {
  themeId: ThemeId;
  isHovered: boolean;
  index?: number;
};

/**
 * Miniature 3D Nendoroid-style anime chibi figurine rendered inside each featured sidebar project.
 * Idle state: calmly performs their signature craft ("doing their work").
 * Hovered / focused state: swaps to the happy jumping pose and bounces with celebration sparkles.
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
      ? "rgba(245,158,11,0.48)"
      : themeId === "itachi"
        ? "rgba(220,38,38,0.52)"
        : themeId === "zoro"
          ? "rgba(16,185,129,0.48)"
          : themeId === "lelouch"
            ? "rgba(192,38,211,0.5)"
            : "rgba(56,189,248,0.5)";

  return (
    <span
      aria-hidden="true"
      className="relative z-10 flex h-[54px] w-[54px] shrink-0 items-end justify-center overflow-visible select-none"
    >
      {/* Subtle soft radial aura behind figurine */}
      <span
        className={`pointer-events-none absolute inset-1 rounded-full blur-md transition-opacity duration-300 ${
          isHovered ? "opacity-75" : "opacity-30"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(var(--theme-accent-rgb), 0.5) 0%, transparent 72%)",
        }}
      />

      {/* Ground shadow — shrinks cleanly when jumping */}
      <span
        className="pointer-events-none absolute bottom-0 h-1.5 w-8 rounded-full blur-[1.5px] transition-transform duration-200"
        style={{
          backgroundColor: shadowColor,
          transform: isHovered ? "scaleX(0.62) scaleY(0.7)" : "scaleX(1) scaleY(1)",
        }}
      />

      {/* Celebration sparkles around the character when hovered */}
      {isHovered && (
        <svg
          viewBox="0 0 56 56"
          fill={sparkleColor}
          className="anim-char-sparkle-pop pointer-events-none absolute -top-1.5 inset-x-0 size-14 overflow-visible"
        >
          <path d="M9 6l1.3 2.7 2.7 1.2-2.7 1.2L9 13.8l-1.3-2.7L5 9.9l2.7-1.2L9 6Z" />
          <path d="M47 5l1.1 2.2 2.2 1-2.2 1.1L47 11.5l-1.1-2.2-2.2-1.1 2.2-1L47 5Z" />
          <circle cx="49" cy="21" r="1.4" opacity="0.9" />
          <circle cx="6" cy="22" r="1.2" opacity="0.85" />
        </svg>
      )}

      {/* Preloaded stacked idle + happy transparent 3D chibi sprites */}
      <span
        className={`relative block h-[52px] w-[52px] overflow-visible ${
          isHovered ? "anim-char-joy-jump" : "anim-char-idle-bob"
        }`}
        style={isHovered ? undefined : { animationDelay: idleDelay }}
      >
        <img
          src={`/figures/${themeId}-idle.webp`}
          alt=""
          width={52}
          height={52}
          decoding="async"
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-[52px] w-[52px] object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.65)] transition-opacity duration-150 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          src={`/figures/${themeId}-happy.webp`}
          alt=""
          width={52}
          height={52}
          decoding="async"
          draggable={false}
          className={`pointer-events-none absolute inset-0 h-[52px] w-[52px] object-contain drop-shadow-[0_5px_10px_rgba(0,0,0,0.75)] transition-opacity duration-150 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      </span>
    </span>
  );
}
