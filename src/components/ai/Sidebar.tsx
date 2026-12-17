"use client";

import {
  ArrowUpRight,
  FolderGit2,
  PanelLeftClose,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { SocialIcon } from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { ProjectThemeEffect } from "@/components/themes/ProjectThemeEffect";
import { ThemeEmblem } from "@/components/themes/ThemeEmblems";
import { projects, site, socials, type Project } from "@/data/portfolio";
import { THEMES, type ThemeId } from "@/data/themes";
import type { GitHubRepo } from "@/lib/github";
import { cn } from "@/lib/utils";

type SidebarProps = {
  themeId: ThemeId;
  repos: GitHubRepo[];
  selectedKey: string | null;
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleDesktop: () => void;
  onNewChat: () => void;
  onSelectFeatured: (project: Project) => void;
  onSelectRepo: (repo: GitHubRepo) => void;
  onOpenThemeSelector: () => void;
};

export function Sidebar({
  themeId,
  repos,
  selectedKey,
  desktopOpen,
  mobileOpen,
  onCloseMobile,
  onToggleDesktop,
  onNewChat,
  onSelectFeatured,
  onSelectRepo,
  onOpenThemeSelector,
}: SidebarProps) {
  const [filter, setFilter] = useState("");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const theme = THEMES[themeId];

  const featuredRepoNames = useMemo(
    () =>
      new Set(
        projects
          .map((p) => p.repoName?.toLowerCase())
          .filter((n): n is string => Boolean(n)),
      ),
    [],
  );

  const otherRepos = useMemo(
    () => repos.filter((r) => !featuredRepoNames.has(r.name.toLowerCase())),
    [repos, featuredRepoNames],
  );

  const q = filter.trim().toLowerCase();

  const filteredFeatured = useMemo(
    () =>
      q
        ? projects.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.stack.some((s) => s.toLowerCase().includes(q)),
          )
        : projects,
    [q],
  );

  const filteredOtherRepos = useMemo(
    () =>
      q
        ? otherRepos.filter(
            (r) =>
              r.name.toLowerCase().includes(q) ||
              (r.language && r.language.toLowerCase().includes(q)) ||
              (r.description && r.description.toLowerCase().includes(q)),
          )
        : otherRepos,
    [q, otherRepos],
  );

  const railContent = (
    <div className="flex h-full flex-col border-r border-line bg-canvas/95 backdrop-blur-xl">
      {/* Sidebar Header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-4">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <span
            className="inline-flex size-7 items-center justify-center rounded-lg border border-line bg-surface font-display text-xs font-bold text-fg"
            style={{ borderColor: `rgba(${theme.accentRgb}, 0.4)` }}
          >
            {site.monogram}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-fg">
            Arnab AI
          </span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleDesktop}
            aria-label="Collapse sidebar"
            className="hidden size-8 items-center justify-center rounded-lg text-ash transition-colors hover:bg-white/[0.05] hover:text-fg lg:inline-flex"
          >
            <PanelLeftClose className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="inline-flex size-8 items-center justify-center rounded-lg text-ash transition-colors hover:bg-white/[0.05] hover:text-fg lg:hidden"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* New Chat + Repo Filter */}
      <div className="shrink-0 space-y-2.5 border-b border-line p-3">
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs font-medium text-fg transition-colors hover:border-line-strong hover:bg-surface-2"
        >
          <span className="inline-flex items-center gap-2">
            <Plus className="size-3.5" style={{ color: theme.accent }} aria-hidden />
            New Conversation
          </span>
        </button>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-ash"
            aria-hidden
          />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter GitHub repos..."
            aria-label="Filter projects and GitHub repositories"
            className="h-9 w-full rounded-lg border border-line bg-obsidian/70 pr-3 pl-8 text-xs text-fg placeholder:text-ash/70 outline-none transition-colors focus:border-line-strong"
          />
        </div>
      </div>

      {/* Scrollable Rail: Featured (animated) + All GitHub Repos */}
      <nav aria-label="GitHub projects" className="flex-1 overflow-y-auto px-2.5 py-3">
        {/* Pinned Flagship Projects */}
        <div>
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-fg uppercase">
              <Sparkles className="size-3" style={{ color: theme.accent }} aria-hidden />
              Featured ({filteredFeatured.length})
            </span>
            <span className="font-mono text-[9px] text-ash">{theme.effectName}</span>
          </div>

          <ul className="space-y-2">
            {filteredFeatured.map((project, idx) => {
              const isSelected = selectedKey === `featured:${project.slug}`;
              const isRowHovered = hoveredSlug === project.slug;
              return (
                <li key={project.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFeatured(project);
                      onCloseMobile();
                    }}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onMouseLeave={() =>
                      setHoveredSlug((cur) => (cur === project.slug ? null : cur))
                    }
                    onFocus={() => setHoveredSlug(project.slug)}
                    onBlur={() =>
                      setHoveredSlug((cur) => (cur === project.slug ? null : cur))
                    }
                    style={{
                      borderColor:
                        isSelected || isRowHovered
                          ? `rgba(${theme.accentRgb}, 0.62)`
                          : `rgba(${theme.accentRgb}, 0.22)`,
                      backgroundColor: isSelected
                        ? `rgba(${theme.accentRgb}, 0.14)`
                        : isRowHovered
                          ? `rgba(${theme.accentRgb}, 0.08)`
                          : "rgba(255,255,255,0.025)",
                    }}
                    className="group relative flex min-h-[64px] w-full items-center justify-between gap-2 overflow-visible rounded-xl border px-3 py-2 text-left transition-all duration-200"
                  >
                    <div className="relative z-10 min-w-0 flex-1 pl-1.5">
                      <p className="truncate text-[13px] font-medium text-fg">{project.title}</p>
                      <p className="truncate font-mono text-[10px] text-ash">
                        {project.repoName || project.category}
                      </p>
                    </div>
                    <ProjectThemeEffect
                      themeId={themeId}
                      variant="sidebar"
                      active={isSelected}
                      isHovered={isRowHovered}
                      index={idx}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* All Remaining Public GitHub Repos */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-ash uppercase">
              <FolderGit2 className="size-3" aria-hidden />
              All GitHub ({filteredOtherRepos.length})
            </span>
            <a
              href="https://github.com/ArnaB170?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-mono text-[9px] text-ash transition-colors hover:text-fg"
            >
              @ArnaB170
              <ArrowUpRight className="size-2.5" aria-hidden />
            </a>
          </div>

          <ul className="space-y-0.5">
            {filteredOtherRepos.map((repo) => {
              const isSelected = selectedKey === `repo:${repo.name}`;
              return (
                <li key={repo.name}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectRepo(repo);
                      onCloseMobile();
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors",
                      isSelected
                        ? "bg-white/[0.08] text-fg"
                        : "text-body hover:bg-white/[0.04] hover:text-fg",
                    )}
                  >
                    <span className="truncate text-[13px]">{repo.name}</span>
                    {repo.language && (
                      <span className="shrink-0 font-mono text-[10px] text-ash">
                        {repo.language}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}

            {filteredFeatured.length === 0 && filteredOtherRepos.length === 0 && (
              <li className="px-3 py-4 text-center font-mono text-[11px] text-ash">
                No matching repositories.
              </li>
            )}
          </ul>
        </div>
      </nav>

      {/* Sidebar Footer: Active Theme Switch + Socials */}
      <div className="shrink-0 space-y-2.5 border-t border-line p-3">
        <button
          type="button"
          onClick={() => {
            onOpenThemeSelector();
            onCloseMobile();
          }}
          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-left transition-colors hover:border-line-strong"
        >
          <span className="flex items-center gap-2.5">
            <span className="size-6 shrink-0" style={{ color: theme.accent }}>
              <ThemeEmblem themeId={themeId} className="size-full" />
            </span>
            <span>
              <span className="block text-xs font-medium text-fg">{theme.name} Theme</span>
              <span className="block font-mono text-[10px] text-ash">{theme.motif}</span>
            </span>
          </span>
          <span
            className="font-mono text-[10px] uppercase tracking-wider"
            style={{ color: theme.accent }}
          >
            Switch
          </span>
        </button>

        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex size-7 items-center justify-center rounded-md text-ash transition-colors hover:bg-white/[0.05] hover:text-fg"
              >
                <SocialIcon icon={s.icon} className="size-3.5" />
              </a>
            ))}
          </div>
          <span className="font-mono text-[10px] text-ash">
            <LocalTime timeZone={site.timeZone} /> BDT
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        aria-label="GitHub projects sidebar"
        className={cn(
          "hidden shrink-0 overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block",
          desktopOpen ? "w-[300px]" : "w-0",
        )}
      >
        <div className="h-[100dvh] w-[300px]">{railContent}</div>
      </aside>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            aria-hidden
            onClick={onCloseMobile}
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
          />
          <aside
            aria-label="GitHub projects sidebar"
            className="relative h-full w-[86vw] max-w-[320px] shadow-2xl"
          >
            {railContent}
          </aside>
        </div>
      )}
    </>
  );
}
