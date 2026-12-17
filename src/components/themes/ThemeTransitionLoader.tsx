"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { THEMES, type ThemeId } from "@/data/themes";
import { CrowSilhouette, ThemeEmblem } from "./ThemeEmblems";

type ThemeTransitionLoaderProps = {
  themeId: ThemeId;
  onComplete: () => void;
};

const CROW_FLOCK = [
  { x0: -280, y0: 180, x1: 420, y1: -260, rot: -18, scale: 1.15, delay: 0.04 },
  { x0: -340, y0: 40, x1: 360, y1: -180, rot: -10, scale: 0.85, delay: 0.08 },
  { x0: -200, y0: 250, x1: 280, y1: -300, rot: -26, scale: 1.3, delay: 0.12 },
  { x0: 260, y0: 240, x1: -360, y1: -220, rot: 22, scale: 1.05, delay: 0.06 },
  { x0: 320, y0: 90, x1: -320, y1: -260, rot: 14, scale: 0.9, delay: 0.14 },
  { x0: 140, y0: 290, x1: -220, y1: -310, rot: 28, scale: 1.25, delay: 0.1 },
  { x0: -90, y0: 220, x1: 190, y1: -280, rot: -8, scale: 0.75, delay: 0.16 },
  { x0: 70, y0: 240, x1: -150, y1: -300, rot: 12, scale: 0.8, delay: 0.19 },
  { x0: -380, y0: -60, x1: 380, y1: -220, rot: -14, scale: 1.0, delay: 0.22 },
  { x0: 370, y0: -40, x1: -370, y1: -200, rot: 16, scale: 1.1, delay: 0.24 },
  { x0: -160, y0: 140, x1: 260, y1: -240, rot: -22, scale: 0.65, delay: 0.27 },
  { x0: 180, y0: 150, x1: -260, y1: -250, rot: 20, scale: 0.7, delay: 0.3 },
  { x0: -40, y0: 280, x1: 70, y1: -340, rot: -4, scale: 1.4, delay: 0.18 },
  { x0: 20, y0: 260, x1: -80, y1: -320, rot: 6, scale: 0.95, delay: 0.34 },
];

const NARUTO_SPARKS = [
  { x: -160, y: -140, delay: 0.1 },
  { x: 170, y: -120, delay: 0.14 },
  { x: -210, y: 40, delay: 0.18 },
  { x: 220, y: 60, delay: 0.12 },
  { x: -110, y: -210, delay: 0.22 },
  { x: 120, y: -195, delay: 0.2 },
  { x: -140, y: 150, delay: 0.16 },
  { x: 150, y: 140, delay: 0.24 },
];

/**
 * Full-screen bespoke loading animation shown whenever a character theme is selected.
 * Executes a tailored SVG + Framer Motion sequence before revealing Arnab AI.
 */
export function ThemeTransitionLoader({ themeId, onComplete }: ThemeTransitionLoaderProps) {
  const reduce = useReducedMotion();
  const theme = THEMES[themeId];
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const duration = reduce ? 160 : 1450;
    const id = window.setTimeout(() => {
      onCompleteRef.current();
    }, duration);
    return () => window.clearTimeout(id);
  }, [themeId, reduce]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${theme.name} theme`}
      style={{ backgroundColor: theme.bg }}
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Radial ambient glow */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.25, opacity: 0.45 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute size-[420px] rounded-full blur-[95px]"
        style={{
          background: `radial-gradient(circle, ${theme.accent} 0%, ${theme.secondary} 45%, transparent 72%)`,
        }}
      />

      {/* Character-specific cinematic animation stage */}
      <div aria-hidden className="relative flex size-80 items-center justify-center sm:size-[420px]">
        {themeId === "itachi" && (
          <>
            {/* Spinning Mangekyō center */}
            <motion.div
              initial={{ scale: 0.4, rotate: -180, opacity: 0 }}
              animate={{ scale: [0.4, 1.12, 1], rotate: 90, opacity: [0, 1, 1] }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 size-28 sm:size-32"
              style={{ color: theme.accent }}
            >
              <ThemeEmblem themeId="itachi" className="size-full drop-shadow-[0_0_24px_rgba(220,38,38,0.65)]" />
            </motion.div>

            {/* Crimson ring shockwave */}
            <motion.span
              initial={{ scale: 0.3, opacity: 0.9 }}
              animate={{ scale: 2.3, opacity: 0 }}
              transition={{ duration: 1.05, ease: "easeOut" }}
              className="absolute size-32 rounded-full border-2"
              style={{ borderColor: theme.accent }}
            />

            {/* Flock of crows dispersing across the screen */}
            {!reduce &&
              CROW_FLOCK.map((c, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: c.x0, y: c.y0, scale: c.scale * 0.65, rotate: c.rot - 12, opacity: 0 }}
                  animate={{
                    x: c.x1,
                    y: c.y1,
                    scale: c.scale,
                    rotate: c.rot + 14,
                    opacity: [0, 0.95, 0.9, 0],
                  }}
                  transition={{
                    duration: 1.05,
                    delay: c.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute"
                  style={{ color: idx % 3 === 0 ? theme.accent : "#050304" }}
                >
                  <CrowSilhouette
                    className="w-12 drop-shadow-[0_0_8px_rgba(220,38,38,0.55)] sm:w-16"
                  />
                </motion.div>
              ))}
          </>
        )}

        {themeId === "naruto" && (
          <>
            {/* Counter-rotating Rasengan chakra rings */}
            <motion.div
              initial={{ scale: 0.3, rotate: 0, opacity: 0 }}
              animate={{ scale: [0.3, 1.15, 1], rotate: 360, opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 size-28 sm:size-32"
              style={{ color: theme.accent }}
            >
              <ThemeEmblem themeId="naruto" className="size-full drop-shadow-[0_0_26px_rgba(245,158,11,0.75)]" />
            </motion.div>
            <motion.span
              initial={{ scale: 0.2, opacity: 0.95 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="absolute size-28 rounded-full border-2"
              style={{ borderColor: theme.secondary }}
            />
            {!reduce &&
              NARUTO_SPARKS.map((s, i) => (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, scale: 1.2, opacity: 0 }}
                  animate={{ x: s.x, y: s.y, scale: 0.2, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.95, delay: s.delay, ease: "easeOut" }}
                  className="absolute size-2.5 rounded-full"
                  style={{
                    backgroundColor: i % 2 === 0 ? theme.accent : theme.secondary,
                    boxShadow: `0 0 14px ${theme.accent}`,
                  }}
                />
              ))}
          </>
        )}

        {themeId === "zoro" && (
          <>
            {/* Triple Santoryu diagonal SVG katana slashes */}
            <svg viewBox="0 0 400 400" fill="none" className="absolute inset-0 size-full">
              <motion.path
                d="M40 330 L360 70"
                stroke={theme.accent}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.35] }}
                transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M70 365 L380 120"
                stroke={theme.secondary}
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.3] }}
                transition={{ duration: 0.42, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M45 110 L355 295"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.4] }}
                transition={{ duration: 0.42, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="relative z-10 size-28 sm:size-32"
              style={{ color: theme.accent }}
            >
              <ThemeEmblem themeId="zoro" className="size-full drop-shadow-[0_0_24px_rgba(16,185,129,0.65)]" />
            </motion.div>
          </>
        )}

        {themeId === "lelouch" && (
          <>
            {/* Concentric chess/command rings + self-drawing Geass emblem */}
            <motion.span
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: [0.3, 1.4], opacity: [0, 0.85, 0] }}
              transition={{ duration: 1.05, ease: "easeOut" }}
              className="absolute size-40 rounded-full border"
              style={{ borderColor: theme.secondary }}
            />
            <motion.span
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: [0.2, 1.85], opacity: [0, 0.65, 0] }}
              transition={{ duration: 1.1, delay: 0.15, ease: "easeOut" }}
              className="absolute size-40 rounded-full border"
              style={{ borderColor: theme.accent }}
            />
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: [0.7, 1.1, 1], opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 size-28 sm:size-32"
              style={{ color: theme.accent }}
            >
              <ThemeEmblem themeId="lelouch" className="size-full drop-shadow-[0_0_24px_rgba(192,38,211,0.7)]" />
            </motion.div>
          </>
        )}

        {themeId === "sasuke" && (
          <>
            {/* Crackling branching Chidori arcs */}
            <svg viewBox="0 0 400 400" fill="none" className="absolute inset-0 size-full">
              <motion.path
                d="M200 200 L145 130 L175 118 L110 42"
                stroke={theme.secondary}
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.2, 1, 0] }}
                transition={{ duration: 0.9, delay: 0.08 }}
              />
              <motion.path
                d="M200 200 L265 142 L238 122 L310 55"
                stroke={theme.accent}
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.3, 1, 0] }}
                transition={{ duration: 0.9, delay: 0.14 }}
              />
              <motion.path
                d="M200 200 L132 252 L162 278 L95 348"
                stroke={theme.secondary}
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.2, 1, 0] }}
                transition={{ duration: 0.85, delay: 0.2 }}
              />
              <motion.path
                d="M200 200 L272 260 L246 284 L322 350"
                stroke={theme.accent}
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 0.3, 1, 0] }}
                transition={{ duration: 0.85, delay: 0.25 }}
              />
            </svg>
            <motion.div
              initial={{ scale: 0.55, opacity: 0 }}
              animate={{ scale: [0.55, 1.12, 1], opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 size-28 sm:size-32"
              style={{ color: theme.secondary }}
            >
              <ThemeEmblem themeId="sasuke" className="size-full drop-shadow-[0_0_26px_rgba(56,189,248,0.8)]" />
            </motion.div>
          </>
        )}
      </div>

      {/* Label & hairline progress bar */}
      <div className="relative z-10 mt-2 flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: theme.accent }}>
          {theme.kanjiLabel}
        </p>
        <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-fg">
          {theme.fullName}
        </p>
        <p className="mt-1 font-mono text-xs text-body">{theme.loadingPhrase}</p>

        <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduce ? 0.14 : 1.32, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: "left",
              background: `linear-gradient(90deg, ${theme.accent}, ${theme.secondary})`,
            }}
            className="h-full w-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
