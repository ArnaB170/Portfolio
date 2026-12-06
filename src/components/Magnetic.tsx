"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** 0–1: how far the element follows the cursor */
  strength?: number;
};

/** Subtle magnetic pull toward the cursor on mouse devices. */
export function Magnetic({ children, className, strength = 0.22 }: MagneticProps) {
  const reduce = useReducedMotion();
  const rect = useRef<DOMRect | null>(null);
  const spring = { stiffness: 260, damping: 18, mass: 0.35 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const onEnter = (e: PointerEvent<HTMLSpanElement>) => {
    rect.current = e.currentTarget.getBoundingClientRect();
  };

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType !== "mouse" || !rect.current) return;
    const r = rect.current;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const reset = () => {
    rect.current = null;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      style={{ x, y }}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn("inline-flex will-change-transform", className)}
    >
      {children}
    </motion.span>
  );
}
