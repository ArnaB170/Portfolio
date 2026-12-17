"use client";

import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const BORDER_GLOW = 360;
const FILL_GLOW = 640;

/**
 * Card with a cursor-tracking spotlight on its hairline border.
 * Glows are fixed-size radial gradients moved with `transform` and faded with
 * `opacity` — no background repaints on mouse move.
 */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const bx = useMotionValue(0);
  const by = useMotionValue(0);
  const fx = useMotionValue(0);
  const fy = useMotionValue(0);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    bx.set(x - BORDER_GLOW / 2);
    by.set(y - BORDER_GLOW / 2);
    fx.set(x - FILL_GLOW / 2);
    fy.set(y - FILL_GLOW / 2);
  };

  const glowOn = hovered && !reduce;

  return (
    <div
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={cn("group relative isolate overflow-hidden rounded-2xl bg-line p-px", className)}
    >
      {/* Static hover border boost (0.08 → ~0.22) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-white/[0.14] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* Border spotlight — visible only through the 1px gap */}
      <motion.span
        aria-hidden
        style={{
          x: bx,
          y: by,
          width: BORDER_GLOW,
          height: BORDER_GLOW,
          background:
            "radial-gradient(circle, rgba(var(--theme-accent-rgb), 0.55) 0%, rgba(var(--theme-accent-rgb), 0) 65%)",
        }}
        animate={{ opacity: glowOn ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute top-0 left-0 rounded-full"
      />
      <div className="relative h-full overflow-hidden rounded-[15px] bg-surface">
        {/* Faint interior wash */}
        <motion.span
          aria-hidden
          style={{
            x: fx,
            y: fy,
            width: FILL_GLOW,
            height: FILL_GLOW,
            background:
              "radial-gradient(circle, rgba(var(--theme-accent-rgb), 0.07) 0%, rgba(var(--theme-accent-rgb), 0) 60%)",
          }}
          animate={{ opacity: glowOn ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute top-0 left-0 rounded-full"
        />
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  );
}
