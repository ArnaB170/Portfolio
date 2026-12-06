"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/Magnetic";
import { navLinks, site } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn, pad } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section currently in the middle of the viewport
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape or when resizing up to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-obsidian/70 backdrop-blur-md">
      <nav aria-label="Primary" className={cn(ui.container, "flex h-16 items-center justify-between")}>
        <a
          href="#top"
          className="rounded-sm font-display text-[14px] font-semibold tracking-[0.2em] text-fg"
          aria-label={`${site.name} — back to top`}
        >
          ARNAB SEN<span className="text-ash">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link, i) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative inline-flex items-center rounded-full px-3 py-1.5 text-[13px] transition-colors duration-200",
                    isActive ? "text-fg" : "text-body hover:text-fg",
                  )}
                >
                  <span className="mr-1.5 font-mono text-[10px] text-ash">{pad(i + 1)}</span>
                  {link.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-px origin-left bg-fg transition-transform duration-300 ease-out-expo",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:inline-flex">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(ui.btnPrimary, ui.btnSm)}
            >
              Resume
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-line-strong md:hidden"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full border-b border-line bg-obsidian/95 backdrop-blur-md md:hidden"
          >
            <ul className={cn(ui.container, "flex flex-col py-3")}>
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-line last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-xl text-fg"
                  >
                    {link.label}
                    <span className="font-mono text-[11px] text-ash">{pad(i + 1)}</span>
                  </a>
                </li>
              ))}
              <li className="pt-4 pb-2">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(ui.btnPrimary, ui.btnLg, "w-full")}
                >
                  Resume
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
