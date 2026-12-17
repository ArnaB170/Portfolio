"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  FolderGit2,
  Layers,
  Mail,
  Menu,
  Palette,
  PanelLeftOpen,
  Send,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { ChatWidgets } from "@/components/ai/ChatWidgets";
import { Sidebar } from "@/components/ai/Sidebar";
import { ThemeAtmosphere } from "@/components/themes/ThemeAtmosphere";
import { ThemeEmblem } from "@/components/themes/ThemeEmblems";
import { ThemeSelector } from "@/components/themes/ThemeSelector";
import { ThemeTransitionLoader } from "@/components/themes/ThemeTransitionLoader";
import { projects, site, type Project } from "@/data/portfolio";
import {
  isThemeId,
  THEME_STORAGE_KEY,
  THEMES,
  type ThemeId,
} from "@/data/themes";
import {
  PREWRITTEN_PROMPTS,
  resolveArnabAiQuery,
  type PrewrittenPrompt,
  type ResponseWidget,
} from "@/lib/arnabAiEngine";
import type { GitHubRepo } from "@/lib/github";
import { ui } from "@/lib/styles";
import { cn } from "@/lib/utils";

type ChatMessage =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; text: string; widget: ResponseWidget };

const PROMPT_ICONS: Record<PrewrittenPrompt["icon"], typeof Layers> = {
  projects: FolderGit2,
  stack: Code2,
  experience: BriefcaseBusiness,
  about: UserRound,
  contact: Mail,
  resume: FileText,
};

export function ArnabAiApp({ initialRepos }: { initialRepos: GitHubRepo[] }) {
  const [hydrated, setHydrated] = useState(false);
  const [themeId, setThemeId] = useState<ThemeId | null>(null);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [transitionTheme, setTransitionTheme] = useState<ThemeId | null>(null);

  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [selectedSidebarKey, setSelectedSidebarKey] = useState<string | null>(null);
  const offTopicCounterRef = useRef(0);

  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);
  const caseStudyTriggerRef = useRef<HTMLElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const composerInputRef = useRef<HTMLInputElement>(null);

  // Restore theme for current session only (sessionStorage clears on next visit/new tab)
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(THEME_STORAGE_KEY);
      if (isThemeId(saved)) {
        setThemeId(saved);
        document.documentElement.dataset.theme = saved;
      } else {
        setSelectorOpen(true);
      }
    } catch {
      setSelectorOpen(true);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Keep <html data-theme="..."> synced
  useEffect(() => {
    if (!themeId) return;
    document.documentElement.dataset.theme = themeId;
  }, [themeId]);

  // Smoothly scroll to newest turn
  useEffect(() => {
    if (messages.length > 0) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [messages.length]);

  const handleChooseTheme = useCallback((picked: ThemeId) => {
    setSelectorOpen(false);
    setTransitionTheme(picked);
  }, []);

  const handleTransitionComplete = useCallback(() => {
    if (!transitionTheme) return;
    setThemeId(transitionTheme);
    try {
      window.sessionStorage.setItem(THEME_STORAGE_KEY, transitionTheme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setTransitionTheme(null);
  }, [transitionTheme]);

  const pushConversationTurn = useCallback(
    (userText: string, assistantText: string, widget: ResponseWidget) => {
      const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setMessages((prev) => [
        ...prev,
        { id: `u-${stamp}`, role: "user", text: userText },
        { id: `a-${stamp}`, role: "assistant", text: assistantText, widget },
      ]);
    },
    [],
  );

  const askArnabAi = useCallback(
    (queryText: string) => {
      const activeTheme = themeId ?? "naruto";
      const trimmed = queryText.trim();
      if (!trimmed) return;

      const resolution = resolveArnabAiQuery(
        trimmed,
        activeTheme,
        initialRepos,
        offTopicCounterRef.current,
      );
      if (resolution.isOffTopic) {
        offTopicCounterRef.current += 1;
      }
      setSelectedSidebarKey(null);
      pushConversationTurn(trimmed, resolution.reply, resolution.widget);
    },
    [initialRepos, pushConversationTurn, themeId],
  );

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input;
    setInput("");
    askArnabAi(text);
  };

  const handleSelectFeatured = useCallback(
    (project: Project) => {
      setSelectedSidebarKey(`featured:${project.slug}`);
      pushConversationTurn(
        `Tell me about ${project.title}`,
        `${project.title} (${project.category}) — ${project.pitch}`,
        { type: "project-detail", projectSlug: project.slug },
      );
    },
    [pushConversationTurn],
  );

  const handleSelectRepo = useCallback(
    (repo: GitHubRepo) => {
      setSelectedSidebarKey(`repo:${repo.name}`);
      pushConversationTurn(
        `Inspect GitHub repo ${repo.name}`,
        `Here is ${repo.fullName} from Arnab's public GitHub repositories${repo.language ? ` (${repo.language})` : ""}.`,
        { type: "github-repo", repoName: repo.name },
      );
    },
    [pushConversationTurn],
  );

  const handleNewChat = useCallback(() => {
    setMessages([]);
    setSelectedSidebarKey(null);
    setInput("");
    requestAnimationFrame(() => composerInputRef.current?.focus());
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
    requestAnimationFrame(() => caseStudyTriggerRef.current?.focus());
  }, []);

  // Avoid flashing the workspace before checking sessionStorage
  if (!hydrated) {
    return <div className="min-h-[100dvh] bg-[#060608]" />;
  }

  const activeTheme = themeId ? THEMES[themeId] : null;

  return (
    <>
      {/* Mandatory 5-Character Entry Selector (cancellable only when reopening mid-session) */}
      <AnimatePresence>
        {selectorOpen && (
          <ThemeSelector
            onSelect={handleChooseTheme}
            activeTheme={themeId}
            onCancel={themeId ? () => setSelectorOpen(false) : undefined}
          />
        )}
      </AnimatePresence>

      {/* Bespoke Character Loading Screen Transition */}
      <AnimatePresence>
        {transitionTheme && (
          <ThemeTransitionLoader
            key={transitionTheme}
            themeId={transitionTheme}
            onComplete={handleTransitionComplete}
          />
        )}
      </AnimatePresence>

      {/* Main Arnab AI Interface (rendered once a theme is active) */}
      {themeId && activeTheme && (
        <div className="relative flex min-h-[100dvh] overflow-x-clip">
          <ThemeAtmosphere themeId={themeId} />

          <Sidebar
            themeId={themeId}
            repos={initialRepos}
            selectedKey={selectedSidebarKey}
            desktopOpen={desktopSidebarOpen}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
            onToggleDesktop={() => setDesktopSidebarOpen((v) => !v)}
            onNewChat={handleNewChat}
            onSelectFeatured={handleSelectFeatured}
            onSelectRepo={handleSelectRepo}
            onOpenThemeSelector={() => setSelectorOpen(true)}
          />

          {/* Main AI Column */}
          <div className="flex min-w-0 flex-1 flex-col">
            {/* Top Bar */}
            <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-line bg-obsidian/70 px-4 backdrop-blur-xl sm:px-6">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(true)}
                  aria-label="Open GitHub projects sidebar"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-line text-fg transition-colors hover:border-line-strong lg:hidden"
                >
                  <Menu className="size-4" aria-hidden />
                </button>

                {!desktopSidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setDesktopSidebarOpen(true)}
                    aria-label="Expand sidebar"
                    className="hidden size-9 items-center justify-center rounded-lg border border-line text-fg transition-colors hover:border-line-strong lg:inline-flex"
                  >
                    <PanelLeftOpen className="size-4" aria-hidden />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNewChat}
                  className="flex items-center gap-2 text-left"
                >
                  <span className="font-display text-sm font-semibold tracking-tight text-fg sm:text-base">
                    Arnab AI
                  </span>
                </button>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-fg uppercase"
                  style={{
                    borderColor: `rgba(${activeTheme.accentRgb}, 0.38)`,
                    backgroundColor: `rgba(${activeTheme.accentRgb}, 0.1)`,
                  }}
                >
                  <ThemeEmblem
                    themeId={themeId}
                    className="size-3.5"
                  />
                  <span>{activeTheme.name}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectorOpen(true)}
                  className={cn(ui.btnGhost, ui.btnSm)}
                >
                  <Palette
                    className="size-3.5"
                    style={{ color: activeTheme.accent }}
                    aria-hidden
                  />
                  <span className="hidden sm:inline">Switch Theme</span>
                </button>

                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(ui.btnAccent, ui.btnSm)}
                >
                  Resume
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </div>
            </header>

            {/* Main Interactive Canvas */}
            <main id="main" className="flex flex-1 flex-col">
              {messages.length === 0 ? (
                /* ── Welcome View (Gemini / Claude centered landing) ── */
                <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:px-8 sm:py-14">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center text-center"
                  >
                    <div
                      className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-line bg-surface/80 p-3 shadow-lg"
                      style={{
                        borderColor: `rgba(${activeTheme.accentRgb}, 0.35)`,
                        color: activeTheme.accent,
                      }}
                    >
                      <ThemeEmblem themeId={themeId} className="size-full" />
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1 text-xs text-body">
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-75" />
                        <span className="relative inline-flex size-2 rounded-full bg-signal" />
                      </span>
                      <span>{site.status}</span>
                    </div>

                    <h1 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl">
                      Ask Arnab AI anything about{" "}
                      <span style={{ color: activeTheme.accent }}>{site.name}</span>.
                    </h1>

                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-body sm:text-base">
                      {activeTheme.greetingSub} Choose a prompt below or ask about projects,
                      skills, experience, or hiring.
                    </p>
                  </motion.div>

                  {/* Centered Prompt Composer */}
                  <motion.form
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-8"
                  >
                    <div
                      className="flex items-center gap-2 rounded-2xl border border-line-strong bg-surface/90 p-2 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-colors focus-within:border-[var(--theme-accent)]"
                    >
                      <input
                        ref={composerInputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`Ask Arnab AI (${activeTheme.name} mode) — e.g. "Show me his NASA Space Apps project"`}
                        aria-label="Ask Arnab AI a question"
                        className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-fg placeholder:text-ash outline-none sm:text-[15px]"
                      />
                      <button
                        type="submit"
                        disabled={!input.trim()}
                        aria-label="Send question"
                        className={cn(
                          ui.btnAccent,
                          "size-10 shrink-0 rounded-xl disabled:cursor-not-allowed disabled:opacity-40",
                        )}
                      >
                        <Send className="size-4" aria-hidden />
                      </button>
                    </div>
                  </motion.form>

                  {/* 6 Pre-Written Candidate Questions */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-7"
                  >
                    <div className="mb-3 flex items-center justify-between px-1">
                      <span className={`${ui.mono} text-ash`}>Pre-written Questions</span>
                      <span className="font-mono text-[10px] text-ash">
                        {initialRepos.length} GitHub repos indexed
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {PREWRITTEN_PROMPTS.map((item) => {
                        const Icon = PROMPT_ICONS[item.icon];
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => askArnabAi(item.label)}
                            className="group flex flex-col justify-between rounded-2xl border border-line bg-surface/75 p-4 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2/90"
                          >
                            <div className="flex items-center justify-between">
                              <span
                                className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-canvas"
                                style={{ color: activeTheme.accent }}
                              >
                                <Icon className="size-4" aria-hidden />
                              </span>
                              <ArrowRight
                                className="size-3.5 text-ash transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-fg"
                                aria-hidden
                              />
                            </div>
                            <div className="mt-3.5">
                              <p className="text-sm font-medium text-fg">{item.label}</p>
                              <p className="mt-1 text-xs leading-relaxed text-ash">
                                {item.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>
              ) : (
                /* ── Active Conversation View ── */
                <>
                  <div className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-6 sm:px-8 sm:py-8">
                    {messages.map((msg) =>
                      msg.role === "user" ? (
                        <div key={msg.id} className="flex justify-end">
                          <div
                            className="max-w-2xl rounded-2xl rounded-tr-sm border border-line bg-surface-2/95 px-4 py-3 text-sm text-fg shadow-sm sm:text-[15px]"
                            style={{
                              borderColor: `rgba(${activeTheme.accentRgb}, 0.3)`,
                            }}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ) : (
                        <motion.article
                          key={msg.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="flex gap-3 sm:gap-4"
                        >
                          <div
                            className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl border border-line bg-surface p-1.5"
                            style={{
                              borderColor: `rgba(${activeTheme.accentRgb}, 0.4)`,
                              color: activeTheme.accent,
                            }}
                          >
                            <ThemeEmblem themeId={themeId} className="size-full" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="mb-1 flex items-center gap-2">
                              <span className="font-display text-xs font-semibold text-fg">
                                Arnab AI
                              </span>
                              <span className="font-mono text-[10px] text-ash">
                                · {activeTheme.name}
                              </span>
                            </div>

                            <p className="text-sm leading-relaxed text-fg/95 sm:text-[15px]">
                              {msg.text}
                            </p>

                            <ChatWidgets
                              widget={msg.widget}
                              themeId={themeId}
                              repos={initialRepos}
                              onOpenCaseStudy={(project, trigger) => {
                                caseStudyTriggerRef.current = trigger;
                                setActiveCaseStudy(project);
                              }}
                              onQuickPrompt={askArnabAi}
                              onOpenThemeSelector={() => setSelectorOpen(true)}
                            />
                          </div>
                        </motion.article>
                      ),
                    )}
                    <div ref={chatEndRef} className="h-4" />
                  </div>

                  {/* Docked Bottom Composer */}
                  <div className="sticky bottom-0 z-20 border-t border-line bg-obsidian/80 px-4 py-3 backdrop-blur-xl sm:px-8">
                    <div className="mx-auto max-w-5xl space-y-2">
                      {/* Quick-access candidate topic strip */}
                      <div className="flex gap-1.5 overflow-x-auto pb-1">
                        {PREWRITTEN_PROMPTS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => askArnabAi(item.label)}
                            className="shrink-0 rounded-full border border-line bg-surface/80 px-3 py-1 font-mono text-[11px] text-body transition-colors hover:border-line-strong hover:text-fg"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>

                      <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                        <input
                          ref={composerInputRef}
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          placeholder={`Ask a follow-up in ${activeTheme.name} mode...`}
                          aria-label="Ask Arnab AI a follow-up question"
                          className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-surface/90 px-4 text-sm text-fg placeholder:text-ash outline-none transition-colors focus:border-[var(--theme-accent)]"
                        />
                        <button
                          type="submit"
                          disabled={!input.trim()}
                          aria-label="Send message"
                          className={cn(
                            ui.btnAccent,
                            "h-11 shrink-0 rounded-xl px-4 disabled:cursor-not-allowed disabled:opacity-40",
                          )}
                        >
                          <Send className="size-4" aria-hidden />
                        </button>
                      </form>
                    </div>
                  </div>
                </>
              )}
            </main>
          </div>
        </div>
      )}

      {/* Full Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        project={activeCaseStudy}
        index={activeCaseStudy ? projects.indexOf(activeCaseStudy) : 0}
        onClose={closeCaseStudy}
      />
    </>
  );
}
