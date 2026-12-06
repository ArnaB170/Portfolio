"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { GitHubIcon } from "@/components/Icons";
import { ProjectPreview } from "@/components/ProjectPreview";
import type { Project } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn, isRealLink, pad } from "@/lib/utils";

type CaseStudyDrawerProps = {
  project: Project | null;
  index: number;
  onClose: () => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

export function CaseStudyDrawer({ project, index, onClose }: CaseStudyDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = project !== null;

  // Scroll lock, Escape to close, focus trap
  useEffect(() => {
    if (!open) return;

    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const raf = requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes: HTMLElement[] = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study"
          className="fixed inset-0 z-[60]"
          initial="closed"
          animate="open"
          exit="closed"
        >
          <motion.div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-black/70"
            variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
            transition={{ duration: 0.3 }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-line bg-surface shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.9)]"
            variants={{ open: { x: 0 }, closed: { x: "100%" } }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
              <span className={`${ui.mono} text-ash`}>
                <span className="text-fg">Case Study</span> / {pad(index + 1)}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line text-fg transition-[border-color,transform] duration-200 hover:border-line-strong active:scale-95"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* body */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="px-5 py-8 sm:px-8 sm:py-10">
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-body uppercase">
                  {project.category}
                </span>
                <h2
                  id="case-study-title"
                  className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">{project.pitch}</p>
                <p className="mt-4 font-mono text-[11px] text-ash">Role — {project.caseStudy.role}</p>

                <ProjectPreview project={project} still className="mt-8" />

                <div className="mt-10 space-y-10">
                  <CaseBlock label="01 / Problem">
                    <p className="text-[15px] leading-relaxed text-body">{project.caseStudy.problem}</p>
                  </CaseBlock>

                  <CaseBlock label="02 / Architecture">
                    <ol className="divide-y divide-line border-y border-line">
                      {project.caseStudy.architecture.map((step, i) => (
                        <li key={i} className="flex gap-4 py-3.5">
                          <span className="pt-0.5 font-mono text-[11px] text-ash">{pad(i + 1)}</span>
                          <span className="text-[15px] leading-relaxed text-body">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </CaseBlock>

                  <CaseBlock label="03 / Outcome">
                    <p className="text-[15px] leading-relaxed text-fg">{project.caseStudy.outcome}</p>
                  </CaseBlock>

                  <CaseBlock label="Stack">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li key={tech} className={ui.pill}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </CaseBlock>
                </div>
              </div>
            </div>

            {/* footer actions */}
            <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-line px-5 py-4 sm:px-8">
              {isRealLink(project.links.live) && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(ui.btnPrimary, ui.btnMd)}
                >
                  Live Demo
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
              {isRealLink(project.links.github) && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(ui.btnGhost, ui.btnMd)}
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </a>
              )}
              <button type="button" onClick={onClose} className={cn(ui.btnGhost, ui.btnMd, "ml-auto")}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className={`${ui.mono} mb-4 text-ash`}>{label}</h3>
      {children}
    </section>
  );
}
