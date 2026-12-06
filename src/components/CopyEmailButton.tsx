"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { site } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { useCopyToClipboard } from "@/lib/useCopyToClipboard";
import { cn } from "@/lib/utils";

type CopyEmailButtonProps = {
  variant?: "pill" | "large";
  className?: string;
};

export function CopyEmailButton({ variant = "pill", className }: CopyEmailButtonProps) {
  const { copied, copy } = useCopyToClipboard();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const icon = (
    <span className="relative inline-flex size-4 items-center justify-center" aria-hidden>
      <AnimatePresence initial={false} mode="popLayout">
        {copied ? (
          <motion.span
            key="check"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18 }}
          >
            <Check className="size-4" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18 }}
          >
            <Copy className="size-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );

  return (
    <>
      {variant === "pill" ? (
        <button
          type="button"
          onClick={() => copy(site.email)}
          className={cn(ui.btnGhost, ui.btnLg, className)}
          aria-label={`Copy email address ${site.email}`}
        >
          {icon}
          {copied ? "Copied" : "Copy Email"}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => copy(site.email)}
          aria-label={`Copy email address ${site.email}`}
          className={cn(
            "group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border border-line bg-surface px-5 py-5 text-left transition-colors duration-300 hover:border-line-strong sm:px-7 sm:py-6",
            className,
          )}
        >
          <span className="min-w-0">
            <span className={`${ui.mono} block text-ash`}>{copied ? "Copied to clipboard" : "Email — click to copy"}</span>
            <span className="mt-2 block truncate font-display text-xl font-medium tracking-tight text-fg sm:text-2xl lg:text-[1.7rem]">
              {site.email}
            </span>
          </span>
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-fg transition-transform duration-300 ease-out-expo group-hover:scale-105 group-active:scale-95">
            {icon}
          </span>
        </button>
      )}

      {mounted &&
        createPortal(
          <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2.5 rounded-full border border-line-strong bg-surface-2/95 px-4 py-2.5 text-sm text-fg shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur"
                >
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-obsidian">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  Email copied to clipboard
                </motion.div>
              )}
            </AnimatePresence>
          </div>,
          document.body,
        )}
    </>
  );
}
