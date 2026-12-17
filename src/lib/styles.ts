/** Shared class recipes so buttons and pills stay consistent across sections. */
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg";

export const ui = {
  btnPrimary: `inline-flex items-center justify-center gap-2 rounded-full bg-white font-medium text-obsidian transition-[background-color,transform] duration-200 hover:bg-zinc-200 active:scale-[0.98] ${focus}`,
  btnAccent: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--theme-accent)] font-medium text-[var(--theme-fg-on-accent)] transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98] ${focus}`,
  btnGhost: `inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white/[0.02] font-medium text-fg transition-[border-color,background-color,transform] duration-200 hover:border-line-strong hover:bg-white/[0.05] active:scale-[0.98] ${focus}`,
  btnSm: "h-9 px-4 text-[13px]",
  btnMd: "h-11 px-5 text-sm",
  btnLg: "h-12 px-6 text-[15px]",
  pill: "rounded-md border border-line bg-white/[0.02] px-2 py-1 font-mono text-[11px] leading-none text-body",
  mono: "font-mono text-[11px] uppercase tracking-[0.14em]",
  container: "mx-auto w-full max-w-6xl px-5 sm:px-8",
  link: `rounded-sm text-body underline-offset-4 transition-colors hover:text-fg hover:underline ${focus}`,
};
