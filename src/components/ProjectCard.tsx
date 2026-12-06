"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SpotlightCard } from "@/components/SpotlightCard";
import type { Project } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn, isRealLink, pad } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpenCaseStudy: (trigger: HTMLButtonElement) => void;
};

export function ProjectCard({ project, index, onOpenCaseStudy }: ProjectCardProps) {
  const featured = Boolean(project.featured);
  const hasLive = isRealLink(project.links.live);
  const hasRepo = isRealLink(project.links.github);

  return (
    <SpotlightCard className="h-full">
      <article
        aria-labelledby={`project-${project.slug}`}
        className={cn("flex h-full flex-col", featured && "lg:grid lg:grid-cols-12")}
      >
        <div className={cn("p-3 sm:p-4", featured && "lg:col-span-7 lg:p-5")}>
          <ProjectPreview project={project} priority={featured} />
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col px-5 pt-3 pb-5 sm:px-6 sm:pb-6",
            featured && "lg:col-span-5 lg:justify-center lg:py-10 lg:pr-10 lg:pl-6",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <span className="font-mono text-[11px] text-ash">{pad(index + 1)}</span>
              <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-body uppercase">
                {project.category}
              </span>
            </span>
            {project.year ? <span className="font-mono text-[11px] text-ash">{project.year}</span> : null}
          </div>

          <h3
            id={`project-${project.slug}`}
            className={cn(
              "mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-fg",
              featured && "lg:text-[2.5rem] lg:leading-[1.05]",
            )}
          >
            {project.title}
          </h3>
          <p className={cn("mt-3 text-[15px] leading-relaxed text-body", featured && "lg:text-base")}>
            {project.pitch}
          </p>

          <div className="mt-5 border-l border-line-strong pl-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-ash uppercase">Key highlight</p>
            <p className="mt-1.5 text-sm leading-relaxed text-body">{project.highlight}</p>
          </div>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li key={tech} className={ui.pill}>
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
            {hasLive && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ui.btnPrimary, ui.btnSm, "group/live")}
                aria-label={`Live demo of ${project.title} (opens in new tab)`}
              >
                Live Demo
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 ease-out-expo group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            )}
            {hasRepo && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ui.btnGhost, ui.btnSm)}
                aria-label={`${project.title} on GitHub (opens in new tab)`}
              >
                <GitHubIcon className="size-3.5" />
                GitHub
              </a>
            )}
            <button
              type="button"
              onClick={(e) => onOpenCaseStudy(e.currentTarget)}
              className={cn(ui.btnGhost, ui.btnSm, "group/cs ml-auto")}
              aria-haspopup="dialog"
              aria-label={`Open case study: ${project.title}`}
            >
              Case Study
              <ArrowRight
                className="size-3.5 transition-transform duration-300 ease-out-expo group-hover/cs:translate-x-0.5"
                aria-hidden
              />
            </button>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
