import { Bar, MonoLabel } from "./parts";

/** Endless exam sheet with an ink trail looping around a wrong answer. */
export function RedInkPreview() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#0d0d10]">
      {/* ruled paper */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_15px,rgba(255,255,255,0.05)_15px_16px)]" />
      <div className="absolute top-0 bottom-0 left-[11%] w-px bg-white/20" />
      <div className="absolute top-0 bottom-0 left-[4%] flex flex-col justify-around py-[8%]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full border border-white/10 bg-black/60" />
        ))}
      </div>

      {/* HUD */}
      <div className="absolute inset-x-[14%] top-[5%] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MonoLabel className="text-body">Score</MonoLabel>
          <Bar w="36px" className="bg-white/40" />
        </div>
        <span className="rounded-full border border-white/20 px-2 py-[2px] font-mono text-[7px] text-fg sm:text-[8px]">
          COMBO ×3
        </span>
      </div>

      {/* answers + ink */}
      <svg viewBox="0 0 160 100" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        {/* closed loop around a graded answer */}
        <path
          d="M30 78 C 26 60, 40 40, 62 38 C 88 36, 104 46, 102 58 C 100 70, 80 76, 60 74 C 46 72, 40 64, 46 56 C 54 46, 84 44, 120 30 C 132 25, 140 20, 146 14"
          fill="none"
          stroke="#F4F4F5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* pen */}
        <g transform="translate(146 14) rotate(-35)">
          <rect x="-2" y="-9" width="4" height="12" rx="1.2" fill="#F4F4F5" />
          <polygon points="-2,3 2,3 0,7" fill="#A1A1AA" />
        </g>
      </svg>

      <span className="absolute top-[49%] left-[38%] -translate-x-1/2 font-mono text-[9px] text-body sm:text-[11px]">
        2 + 2 = 5
      </span>
      <span className="absolute top-[38%] left-[52%] -rotate-12 rounded-sm border-2 border-white/80 px-1 font-display text-[10px] leading-tight font-bold text-fg sm:text-xs">
        F-
      </span>
      <span className="absolute top-[72%] right-[14%] font-mono text-[8px] text-ash sm:text-[10px]">x = vibes</span>

      {/* eraser hazard */}
      <span className="absolute top-[22%] left-[22%] h-[9%] w-[12%] rotate-6 rounded-[4px] border border-white/20 bg-white/[0.08]" />

      {/* touch controls */}
      <div className="absolute inset-x-[14%] bottom-[5%] flex items-center justify-between">
        <span className="rounded-full bg-white px-2 py-[2px] font-mono text-[7px] font-semibold text-obsidian sm:text-[8px]">
          BOOST
        </span>
        <div className="flex gap-1.5">
          {["◀", "▶"].map((c) => (
            <span key={c} className="flex size-4 items-center justify-center rounded-full border border-white/20 text-[7px] text-fg">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
