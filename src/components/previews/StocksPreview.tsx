import { Bar, MonoLabel } from "./parts";

const line = "0,62 8,58 16,60 24,49 32,52 40,41 48,45 56,33 64,38 72,27 80,30 88,19 96,23 100,15";

const tickers = [
  { t: "▲", w: "34px" },
  { t: "▼", w: "28px" },
  { t: "▲", w: "38px" },
  { t: "▲", w: "30px" },
];

/** Live price chart + multi-user leaderboard. */
export function StocksPreview() {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col bg-[#0a0a0c]">
      {/* ticker tape */}
      <div className="flex items-center gap-[4%] overflow-hidden border-b border-white/[0.06] px-[4%] py-[2.2%]">
        <span className="flex items-center gap-1 font-mono text-[7px] text-fg sm:text-[8px]">
          <span className="size-1.5 rounded-full bg-white" />
          LIVE
        </span>
        {tickers.map((k, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <Bar w={k.w} className="bg-white/25" />
            <span className={`font-mono text-[7px] sm:text-[8px] ${k.t === "▲" ? "text-fg" : "text-ash"}`}>{k.t}</span>
          </span>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-5 gap-[3%] p-[4%]">
        {/* chart */}
        <div className="col-span-3 flex flex-col rounded-md border border-white/[0.06] bg-[#101013] p-[5%]">
          <div className="flex items-end justify-between">
            <div>
              <MonoLabel>Portfolio</MonoLabel>
              <span className="mt-1.5 block h-[11px] w-[70px] rounded-sm bg-white/85 sm:h-[13px]" />
            </div>
            <div className="flex gap-1">
              {["1m", "5m", "All"].map((r, i) => (
                <span
                  key={r}
                  className={`rounded-[3px] px-1 font-mono text-[7px] sm:text-[8px] ${i === 1 ? "bg-white/10 text-fg" : "text-ash"}`}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="mt-[5%] w-full flex-1">
            <defs>
              <linearGradient id="stocks-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[17, 35, 53].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#fff" strokeOpacity="0.05" strokeWidth="0.5" />
            ))}
            <polygon points={`${line} 100,70 0,70`} fill="url(#stocks-fill)" />
            <polyline points={line} fill="none" stroke="#F4F4F5" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            <circle cx="100" cy="15" r="1.6" fill="#fff" />
          </svg>
          <div className="mt-[4%] grid grid-cols-2 gap-[4%]">
            <span className="flex h-5 items-center justify-center rounded bg-white font-mono text-[7px] font-semibold text-obsidian sm:text-[8px]">
              BUY
            </span>
            <span className="flex h-5 items-center justify-center rounded border border-white/15 font-mono text-[7px] text-fg sm:text-[8px]">
              SELL
            </span>
          </div>
        </div>

        {/* leaderboard */}
        <div className="col-span-2 flex flex-col rounded-md border border-white/[0.06] bg-[#101013]">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-[7%] py-[6%]">
            <MonoLabel>Leaderboard</MonoLabel>
            <span className="size-1.5 rounded-full bg-white/70" />
          </div>
          <div className="flex-1 divide-y divide-white/[0.05]">
            {["62%", "54%", "58%", "46%", "50%", "40%"].map((w, i) => (
              <div key={i} className={`flex items-center gap-2 px-[7%] py-[5.5%] ${i === 0 ? "bg-white/[0.05]" : ""}`}>
                <span className={`w-3 font-mono text-[8px] ${i === 0 ? "text-fg" : "text-ash"}`}>{i + 1}</span>
                <Bar w={w} className={i === 0 ? "bg-white/40" : undefined} />
                <Bar w="18%" className="ml-auto bg-white/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
