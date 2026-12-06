import { Bar, MonoLabel } from "./parts";

const rows = [
  { w: "64%", ok: true },
  { w: "48%", ok: true },
  { w: "72%", ok: false },
  { w: "56%", ok: true },
  { w: "40%", ok: true },
];

/** Receipt in, line-by-line verification out, with API key rotation. */
export function AutoAuditPreview() {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col bg-[#0b0b0d] p-[4%]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-[10px] font-semibold text-fg sm:text-xs">AutoAudit</span>
          <MonoLabel>/ Verification</MonoLabel>
        </div>
        <div className="flex items-center gap-1">
          {["K1", "K2", "K3"].map((k, i) => (
            <span
              key={k}
              className={`rounded-[3px] border px-1 font-mono text-[7px] sm:text-[8px] ${
                i === 1 ? "border-white/60 bg-white text-obsidian" : "border-white/15 text-ash"
              }`}
            >
              {k}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-[4%] grid flex-1 grid-cols-5 gap-[3%]">
        {/* receipt */}
        <div className="relative col-span-2 rounded-md border border-white/10 bg-white/[0.04] p-[7%]">
          <div className="mx-auto h-[6px] w-[45%] rounded-full bg-white/30" />
          <div className="mx-auto mt-1.5 h-[4px] w-[30%] rounded-full bg-white/10" />
          <div className="mt-[10%] space-y-[9px] border-t border-dashed border-white/15 pt-[8%]">
            {["70%", "55%", "80%", "62%", "50%"].map((w, i) => (
              <div key={i} className="flex justify-between gap-2">
                <Bar w={w} />
                <Bar w="16%" className="bg-white/20" />
              </div>
            ))}
          </div>
          <div className="mt-[10%] flex justify-between border-t border-dashed border-white/15 pt-[8%]">
            <Bar w="30%" className="bg-white/30" />
            <Bar w="22%" className="bg-white/50" />
          </div>
          {/* scan line */}
          <span className="absolute inset-x-0 top-[46%] h-px bg-white/40 shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
        </div>

        {/* checks */}
        <div className="col-span-3 flex flex-col rounded-md border border-white/[0.06] bg-[#101013]">
          <div className="flex justify-between border-b border-white/[0.06] px-[5%] py-[4%]">
            <MonoLabel>OCA rule check</MonoLabel>
            <MonoLabel>Status</MonoLabel>
          </div>
          <div className="flex-1 divide-y divide-white/[0.05]">
            {rows.map((r, i) => (
              <div key={i} className="flex items-center justify-between px-[5%] py-[3.6%]">
                <Bar w={r.w} />
                {r.ok ? (
                  <span className="inline-flex size-3 items-center justify-center rounded-full border border-white/30 text-[7px] leading-none text-fg">
                    ✓
                  </span>
                ) : (
                  <span className="rounded-[3px] bg-white px-1 font-mono text-[7px] font-semibold text-obsidian sm:text-[8px]">
                    FLAG
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/[0.06] px-[5%] py-[4%]">
            <MonoLabel>1 exception</MonoLabel>
            <span className="h-3 w-[30%] rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
