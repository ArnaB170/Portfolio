"use client";

import type { ThemeId } from "@/data/themes";
import { CrowSilhouette, ThemeEmblem } from "./ThemeEmblems";

type ThemeAtmosphereProps = {
  themeId: ThemeId;
};

const NARUTO_EMBERS = [
  { left: "12%", bottom: "8%", delay: "0s", dur: "4.2s" },
  { left: "28%", bottom: "14%", delay: "1.1s", dur: "5.1s" },
  { left: "64%", bottom: "10%", delay: "0.6s", dur: "4.6s" },
  { left: "82%", bottom: "18%", delay: "1.8s", dur: "5.4s" },
  { left: "91%", bottom: "7%", delay: "2.3s", dur: "4.8s" },
];

const ITACHI_CROWS = [
  { top: "14%", right: "10%", size: "w-14", delay: "0s", opacity: "opacity-[0.07]" },
  { top: "24%", right: "18%", size: "w-9", delay: "0.9s", opacity: "opacity-[0.05]" },
  { bottom: "18%", left: "14%", size: "w-11", delay: "1.5s", opacity: "opacity-[0.05]" },
];

/**
 * Tinted obsidian workspace backdrop carrying each character's color grade and
 * subtle geometric motif — kept low-contrast behind glass so readability stays razor sharp.
 */
export function ThemeAtmosphere({ themeId }: ThemeAtmosphereProps) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian">
      {/* Primary & secondary ambient radial color washes */}
      <div
        className="absolute -top-48 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full blur-[130px] transition-all duration-700"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(var(--theme-accent-rgb), 0.17) 0%, rgba(var(--theme-accent-2-rgb), 0.08) 45%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-56 right-[-10%] h-[520px] w-[720px] rounded-full blur-[130px] transition-all duration-700"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--theme-accent-2-rgb), 0.13) 0%, transparent 70%)",
        }}
      />

      {/* Architectural grid tinted to the active theme */}
      <div className="hero-grid absolute inset-0 opacity-75" />

      {/* Large low-opacity watermark emblem in the bottom-right corner */}
      <div
        className="absolute -right-20 -bottom-20 size-[380px] opacity-[0.045] transition-colors duration-500 sm:size-[480px]"
        style={{ color: "var(--theme-accent)" }}
      >
        <ThemeEmblem themeId={themeId} className="size-full" />
      </div>

      {/* Per-theme subtle atmospheric geometry */}
      {themeId === "naruto" && (
        <div className="absolute inset-0">
          {NARUTO_EMBERS.map((mote, i) => (
            <span
              key={i}
              className="anim-ember-rise absolute size-1.5 rounded-full"
              style={{
                left: mote.left,
                bottom: mote.bottom,
                animationDelay: mote.delay,
                animationDuration: mote.dur,
                backgroundColor: i % 2 === 0 ? "var(--theme-accent)" : "var(--theme-accent-2)",
                boxShadow: "0 0 10px rgba(245, 158, 11, 0.8)",
              }}
            />
          ))}
        </div>
      )}

      {themeId === "itachi" && (
        <div className="absolute inset-0" style={{ color: "var(--theme-accent)" }}>
          {ITACHI_CROWS.map((crow, i) => (
            <CrowSilhouette
              key={i}
              className={`anim-crow-drift absolute ${crow.size} ${crow.opacity}`}
              style={{
                top: crow.top,
                right: crow.right,
                bottom: crow.bottom,
                left: crow.left,
                animationDelay: crow.delay,
              }}
            />
          ))}
        </div>
      )}

      {themeId === "zoro" && (
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-[12%] -right-[10%] h-px w-[75%] -rotate-[24deg] opacity-20"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--theme-accent), transparent)",
            }}
          />
          <div
            className="absolute top-[20%] -right-[6%] h-px w-[65%] -rotate-[24deg] opacity-10"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--theme-accent-2), transparent)",
            }}
          />
        </div>
      )}

      {themeId === "lelouch" && (
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(45deg, rgba(234,179,8,0.35) 25%, transparent 25%), linear-gradient(-45deg, rgba(192,38,211,0.35) 25%, transparent 25%)",
            backgroundSize: "96px 96px",
            maskImage: "radial-gradient(ellipse 65% 55% at 80% 85%, #000 0%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 55% at 80% 85%, #000 0%, transparent 80%)",
          }}
        />
      )}

      {themeId === "sasuke" && (
        <svg
          viewBox="0 0 1200 800"
          fill="none"
          className="absolute inset-0 size-full opacity-[0.08]"
          preserveAspectRatio="none"
        >
          <path
            d="M980 40 L920 175 L965 185 L890 340 L945 352 L870 510"
            stroke="url(#chidoriBg)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="chidoriBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* Subtle vignette to anchor edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.65)_100%)]" />
    </div>
  );
}
