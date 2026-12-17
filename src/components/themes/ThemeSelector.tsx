"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/portfolio";
import { THEME_LIST, type ThemeId } from "@/data/themes";
import { ui } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ThemeEmblem } from "./ThemeEmblems";

type ThemeSelectorProps = {
  onSelect: (themeId: ThemeId) => void;
  activeTheme?: ThemeId | null;
  /** Provided ONLY when reopening mid-session; initial entry intentionally has no skip/cancel. */
  onCancel?: () => void;
};

export function ThemeSelector({ onSelect, activeTheme, onCancel }: ThemeSelectorProps) {
  const [hovered, setHovered] = useState<ThemeId | null>(null);

  useEffect(() => {
    if (!onCancel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-selector-title"
      className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-[#060608]"
    >
      {/* Faint background grid */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Top architectural bar */}
      <header className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-display text-xs font-bold tracking-tight text-fg">
            {site.monogram}
          </span>
          <div>
            <p className="font-display text-sm font-semibold tracking-tight text-fg">
              Arnab AI
            </p>
            <p className="font-mono text-[10px] tracking-[0.14em] text-ash uppercase">
              {site.name} · Portfolio
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-body uppercase sm:inline-flex">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {site.status}
          </span>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              aria-label="Cancel theme switch"
              className={cn(ui.btnGhost, ui.btnSm)}
            >
              <X className="size-3.5" aria-hidden />
              Cancel
            </button>
          )}
        </div>
      </header>

      {/* Main Prompt + 5-Panel Selector */}
      <div className="relative z-10 flex flex-1 flex-col px-5 py-6 sm:px-8 sm:py-8 lg:py-6">
        <div className="mx-auto mb-6 flex w-full max-w-6xl flex-col gap-2 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-ash uppercase">
              Theme Selection Required
            </p>
            <h1
              id="theme-selector-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl"
            >
              Choose a theme to enter Arnab AI.
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-body">
            Select one of five character-inspired themes. The entire interface, color grade, and
            featured-project animations adapt to your choice.
          </p>
        </div>

        {/* 5-Panel Editorial Slices */}
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-3 lg:min-h-[430px] lg:max-h-[600px] lg:flex-row">
          {THEME_LIST.map((theme, idx) => {
            const isHovered = hovered === theme.id;
            const isActive = activeTheme === theme.id;
            const highlighted = isHovered || (hovered === null && isActive);

            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelect(theme.id)}
                onMouseEnter={() => setHovered(theme.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(theme.id)}
                onBlur={() => setHovered(null)}
                style={{
                  borderColor: highlighted ? `rgba(${theme.accentRgb}, 0.55)` : undefined,
                  background: highlighted
                    ? `linear-gradient(165deg, rgba(${theme.accentRgb}, 0.16) 0%, ${theme.surface} 46%, ${theme.bg} 100%)`
                    : `linear-gradient(180deg, #0d0d10 0%, #08080a 100%)`,
                }}
                className={cn(
                  "group relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] p-5 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-6",
                  "lg:hover:flex-[1.45] lg:focus-visible:flex-[1.45]",
                )}
              >
                {/* Top accent edge line */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300"
                  style={{
                    opacity: highlighted ? 1 : 0.28,
                    background: `linear-gradient(90deg, transparent, ${theme.accent}, ${theme.secondary}, transparent)`,
                  }}
                />

                {/* Top row: index + kanji + active marker */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-ash">0{idx + 1}</span>
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase transition-colors duration-300"
                    style={{
                      borderColor: highlighted
                        ? `rgba(${theme.accentRgb}, 0.45)`
                        : "rgba(255,255,255,0.1)",
                      color: highlighted ? theme.accent : "#71717a",
                      backgroundColor: highlighted
                        ? `rgba(${theme.accentRgb}, 0.1)`
                        : "transparent",
                    }}
                  >
                    {isActive ? "Current" : theme.kanjiLabel}
                  </span>
                </div>

                {/* Centerpiece official logo */}
                <div className="relative my-5 flex items-center justify-center lg:my-auto">
                  <div
                    aria-hidden
                    className="absolute size-32 rounded-full blur-2xl transition-opacity duration-500"
                    style={{
                      opacity: highlighted ? 0.36 : 0.08,
                      background: `radial-gradient(circle, ${theme.accent}, ${theme.secondary})`,
                    }}
                  />
                  <div
                    className={cn(
                      "relative size-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:size-24",
                      highlighted
                        ? "opacity-100 drop-shadow-[0_0_20px_rgba(0,0,0,0.65)]"
                        : "opacity-90",
                    )}
                  >
                    <ThemeEmblem themeId={theme.id} className="size-full" />
                  </div>
                </div>

                {/* Bottom info */}
                <div className="relative z-10 space-y-3">
                  <div>
                    <p
                      className="font-mono text-[10px] tracking-[0.14em] uppercase transition-colors duration-300"
                      style={{ color: highlighted ? theme.secondary : "#71717a" }}
                    >
                      {theme.motif}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-fg">
                      {theme.name}
                    </h2>
                  </div>

                  <p className="text-xs leading-relaxed text-body/90">{theme.tagline}</p>

                  <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-body">
                      <Sparkles
                        className="size-3"
                        style={{ color: theme.accent }}
                        aria-hidden
                      />
                      {theme.effectName}
                    </span>

                    <span
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-wider transition-all duration-300 group-hover:translate-x-0.5"
                      style={{ color: highlighted ? theme.accent : "#a1a1aa" }}
                    >
                      Enter
                      <ArrowRight className="size-3" aria-hidden />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
