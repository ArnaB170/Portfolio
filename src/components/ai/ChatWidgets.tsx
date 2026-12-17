"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  GitFork,
  LayoutGrid,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { GitHubIcon, SocialIcon } from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectThemeEffect } from "@/components/themes/ProjectThemeEffect";
import {
  about,
  experience,
  projects,
  site,
  skillGroups,
  socials,
  type Project,
  type SkillGroup,
} from "@/data/portfolio";
import { THEMES, type ThemeId } from "@/data/themes";
import { PREWRITTEN_PROMPTS, type ResponseWidget } from "@/lib/arnabAiEngine";
import type { GitHubRepo } from "@/lib/github";
import { ui } from "@/lib/styles";
import { cn, isRealLink, pad } from "@/lib/utils";

type ChatWidgetsProps = {
  widget: ResponseWidget;
  themeId: ThemeId;
  repos: GitHubRepo[];
  onOpenCaseStudy: (project: Project, trigger: HTMLButtonElement) => void;
  onQuickPrompt: (promptLabel: string) => void;
  onOpenThemeSelector: () => void;
};

const stackIcons: Record<SkillGroup["icon"], LucideIcon> = {
  languages: Braces,
  frontend: LayoutGrid,
  backend: Database,
  ai: Cpu,
};

export function ChatWidgets({
  widget,
  themeId,
  repos,
  onOpenCaseStudy,
  onQuickPrompt,
  onOpenThemeSelector,
}: ChatWidgetsProps) {
  const theme = THEMES[themeId];

  switch (widget.type) {
    case "projects":
      return (
        <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
          {projects.map((project, i) => (
            <div key={project.slug} className={cn("h-full", project.featured && "xl:col-span-2")}>
              <ProjectCard
                project={project}
                index={i}
                onOpenCaseStudy={(el) => onOpenCaseStudy(project, el)}
              />
            </div>
          ))}
        </div>
      );

    case "project-detail": {
      const idx = projects.findIndex((p) => p.slug === widget.projectSlug);
      const project = idx >= 0 ? projects[idx] : projects[0];
      const hasLive = isRealLink(project.links.live);
      const hasRepo = isRealLink(project.links.github);

      return (
        <div className="mt-4">
          <SpotlightCard>
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] text-ash">{pad(idx + 1)}</span>
                  <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] tracking-wide text-body uppercase">
                    {project.category}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-fg"
                    style={{ backgroundColor: `rgba(${theme.accentRgb}, 0.1)` }}
                  >
                    <ProjectThemeEffect themeId={themeId} variant="badge" active />
                    <span>{theme.effectName}</span>
                  </span>
                </div>
                {project.year && <span className="font-mono text-[11px] text-ash">{project.year}</span>}
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6">
                  <ProjectPreview project={project} />
                </div>

                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-ash">Role — {project.caseStudy.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-body">{project.pitch}</p>

                  <div className="mt-4 border-l-2 pl-4" style={{ borderColor: theme.accent }}>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-ash uppercase">
                      Key highlight
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-fg/90">{project.highlight}</p>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                    {project.stack.map((tech) => (
                      <li key={tech} className={ui.pill}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {hasLive && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(ui.btnAccent, ui.btnSm)}
                      >
                        Live Demo
                        <ArrowUpRight className="size-3.5" aria-hidden />
                      </a>
                    )}
                    {hasRepo && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(ui.btnGhost, ui.btnSm)}
                      >
                        <GitHubIcon className="size-3.5" />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={(e) => onOpenCaseStudy(project, e.currentTarget)}
                      className={cn(ui.btnGhost, ui.btnSm)}
                    >
                      Full Case Study
                      <ArrowRight className="size-3.5" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      );
    }

    case "github-repo": {
      const repo = repos.find((r) => r.name === widget.repoName);
      if (!repo) return null;
      const hasLive = Boolean(repo.homepage && isRealLink(repo.homepage));

      return (
        <div className="mt-4">
          <div className="rounded-2xl border border-line bg-surface/90 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-canvas"
                  style={{ color: theme.accent }}
                >
                  <Code2 className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
                    {repo.name}
                  </h3>
                  <p className="font-mono text-[11px] text-ash">{repo.fullName}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {repo.language && (
                  <span className={ui.pill}>{repo.language}</span>
                )}
                {repo.fork && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-line bg-white/[0.02] px-2 py-1 font-mono text-[10px] text-ash">
                    <GitFork className="size-3" aria-hidden />
                    Fork
                  </span>
                )}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-body">
              {repo.description ||
                "Public repository on ArnaB170's GitHub. Inspect the source code and commit history directly on GitHub."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              {hasLive && repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(ui.btnAccent, ui.btnSm)}
                >
                  Live Link
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
              )}
              <a
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ui.btnGhost, ui.btnSm)}
              >
                <GitHubIcon className="size-3.5" />
                Open on GitHub
              </a>
            </div>
          </div>
        </div>
      );
    }

    case "stack":
      return (
        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = stackIcons[group.icon];
            return (
              <div key={group.title} className="flex flex-col bg-surface/95 p-5">
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-line bg-canvas"
                    style={{ color: theme.accent }}
                  >
                    <Icon className="size-4" strokeWidth={1.7} aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] text-ash">{pad(i + 1)}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-fg">
                  {group.title}
                </h3>
                <ul className="mt-3 border-t border-line">
                  {group.items.map((item) => {
                    const isMatch =
                      widget.highlightedTech &&
                      item.toLowerCase() === widget.highlightedTech.toLowerCase();
                    return (
                      <li
                        key={item}
                        className={cn(
                          "flex items-center gap-2.5 border-b border-line py-2 text-sm last:border-b-0",
                          isMatch ? "font-medium text-fg" : "text-body",
                        )}
                      >
                        <span
                          aria-hidden
                          className="size-1.5 rounded-full"
                          style={{
                            backgroundColor: isMatch ? theme.accent : "rgba(113,113,122,0.7)",
                          }}
                        />
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      );

    case "experience":
      return (
        <div className="mt-4 rounded-2xl border border-line bg-surface/90 p-5 sm:p-7">
          <ol className="relative">
            <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
            {experience.map((item, i) => (
              <li key={item.role} className="relative pb-8 pl-8 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-[6px] left-0 size-[11px] rounded-full border border-line-strong bg-obsidian"
                >
                  {i === 0 && (
                    <span
                      className="absolute inset-[2.5px] rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}
                </span>
                <p className="font-mono text-[11px] tracking-wide text-ash">{item.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-fg sm:text-xl">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm text-fg/80">{item.org}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      );

    case "about":
      return (
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <div className="space-y-3.5 rounded-2xl border border-line bg-surface/90 p-5 sm:p-6 lg:col-span-7">
            <p className="font-display text-lg font-semibold text-fg">{about.lead}</p>
            {about.bio.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed text-body">
                {paragraph}
              </p>
            ))}
          </div>

          <aside
            aria-label="Quick facts"
            className="rounded-2xl border border-line bg-surface/90 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <span className={`${ui.mono} text-fg`}>Currently</span>
              <span className="font-mono text-[11px] text-ash">
                <LocalTime timeZone={site.timeZone} /> GMT+6
              </span>
            </div>
            <dl className="divide-y divide-line">
              {about.facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-5 gap-3 px-5 py-3.5">
                  <dt className={`${ui.mono} col-span-2 pt-0.5 text-ash`}>{fact.label}</dt>
                  <dd className="col-span-3 text-sm text-fg">
                    {fact.href ? (
                      <a
                        href={fact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                      >
                        {fact.value}
                        <ArrowUpRight className="size-3.5 text-ash" aria-hidden />
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      );

    case "contact":
      return (
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <CopyEmailButton variant="large" />

            <div className="rounded-2xl border border-line bg-surface/90 p-5">
              <p className={`${ui.mono} text-ash`}>Profiles & Socials</p>
              <div className="mt-3.5 grid gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-line bg-canvas/70 px-4 py-2.5 text-sm text-fg transition-colors hover:border-line-strong"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <SocialIcon icon={s.icon} className="size-4 text-body" />
                      <span>{s.label}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ash">
                      {s.handle || "Open"}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      );

    case "resume":
      return (
        <div className="mt-4 rounded-2xl border border-line bg-surface/90 p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <span
                className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-canvas"
                style={{ color: theme.accent }}
              >
                <FileText className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
                  {site.name} — Résumé (PDF)
                </h3>
                <p className="font-mono text-[11px] text-ash">
                  B.Sc. CSE @ BRAC University · Full-Stack & AI Systems
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ui.btnAccent, ui.btnSm)}
              >
                Open Resume PDF
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
              <a
                href={site.resume}
                download="Arnab_Sen_Resume.pdf"
                className={cn(ui.btnGhost, ui.btnSm)}
              >
                <Download className="size-3.5" aria-hidden />
                Download
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-canvas/60 p-4">
              <p className={`${ui.mono} text-ash`}>Education</p>
              <p className="mt-2 font-display text-sm font-semibold text-fg">
                BRAC University, Dhaka
              </p>
              <p className="mt-1 text-xs text-body">
                B.Sc. in Computer Science & Engineering (2024 – 2028 expected) · Thesis area:
                Cybersecurity & AI
              </p>
            </div>

            <div className="rounded-xl border border-line bg-canvas/60 p-4">
              <p className={`${ui.mono} text-ash`}>Experience & Leadership</p>
              <ul className="mt-2 space-y-1 text-xs text-body">
                <li>• Freelance Full-Stack Web Developer (2026 – Present)</li>
                <li>• Senior Executive, Finance Dept — BUCC (2025 – Present)</li>
                <li>• Student Member — IEEE BRACU SB & ComSoc (2025 – Present)</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case "theme-switch":
      return (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenThemeSelector}
            className={cn(ui.btnAccent, ui.btnMd)}
          >
            <Palette className="size-4" aria-hidden />
            Open Character Theme Selector
          </button>
        </div>
      );

    case "off-topic":
      return (
        <div className="mt-4">
          <p className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-ash uppercase">
            Ask about Arnab instead
          </p>
          <div className="flex flex-wrap gap-2">
            {PREWRITTEN_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => onQuickPrompt(prompt.label)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs text-fg transition-colors hover:border-line-strong hover:bg-surface-2"
              >
                <span>{prompt.label}</span>
                <ArrowRight className="size-3 text-ash" aria-hidden />
              </button>
            ))}
          </div>
        </div>
      );
  }
}
