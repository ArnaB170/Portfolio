"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { GitHubIcon } from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { Magnetic } from "@/components/Magnetic";
import { hero, site, socials } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const github = socials.find((s) => s.icon === "github");

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-44 sm:pb-24">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <motion.div className={ui.container} variants={container} initial="hidden" animate="show">
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-3.5 pl-3 font-mono text-[11px] tracking-wide text-body backdrop-blur">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-signal shadow-[0_0_12px_rgba(34,197,94,0.6)]" />
            </span>
            {site.status}
          </span>
        </motion.div>

        <h1 className="mt-8">
          <motion.span
            variants={item}
            className="block font-display text-[clamp(3.25rem,11vw,8rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-fg"
          >
            {hero.headline}
          </motion.span>
          <span className="sr-only"> — </span>
          <motion.span
            variants={item}
            className="mt-5 block font-display text-[clamp(1.4rem,3.4vw,2.4rem)] leading-tight font-medium tracking-[-0.025em] text-body"
          >
            {hero.tagline}
          </motion.span>
        </h1>

        <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
          {hero.sub} <span className="text-ash">{hero.subMuted}</span>
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href={hero.primaryCta.href} className={cn(ui.btnPrimary, ui.btnLg, "group")}>
              {hero.primaryCta.label}
              <ArrowDown
                className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
          </Magnetic>
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(ui.btnGhost, ui.btnLg)}
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          )}
          <CopyEmailButton />
        </motion.div>

        <motion.dl
          variants={item}
          className="mt-16 grid grid-cols-2 border-t border-line pt-6 font-mono text-[11px] sm:mt-24 sm:grid-cols-4"
        >
          {[
            { k: "Based in", v: "Dhaka, BD" },
            { k: "Local time", v: <LocalTime timeZone={site.timeZone} /> },
            { k: "Studying", v: "CSE · BRAC University" },
            { k: "Focus", v: "Full-Stack · AI Systems" },
          ].map((row) => (
            <div key={row.k} className="py-2 pr-4">
              <dt className="uppercase tracking-[0.14em] text-ash">{row.k}</dt>
              <dd className="mt-1.5 text-[12px] text-body">{row.v}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
