import { Bar, MonoLabel } from "./parts";

/** Editorial coffee-house landing: scroll-scrubbed hero + menu popup. */
export function MerakiPreview() {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col bg-[#0c0c0e]">
      {/* nav */}
      <div className="flex items-center justify-between px-[5%] py-[3%]">
        <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[8px] text-body sm:text-[9px]">
          MENU
        </span>
        <span className="font-display text-[11px] font-semibold tracking-[0.5em] text-fg sm:text-sm">MERAKI</span>
        <span className="flex gap-1">
          <Bar w="18px" />
          <Bar w="12px" />
        </span>
      </div>

      {/* hero "video frame" */}
      <div className="relative mx-[5%] flex-1 overflow-hidden rounded-lg border border-white/[0.06] bg-[radial-gradient(120%_90%_at_30%_100%,rgba(255,255,255,0.10),rgba(255,255,255,0)_60%)]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.018)_0_1px,transparent_1px_7px)]" />
        <div className="absolute bottom-[12%] left-[6%] w-[52%]">
          <MonoLabel>Est. Dhaka</MonoLabel>
          <div className="mt-2 space-y-1.5">
            <span className="block h-[10px] w-[95%] rounded-sm bg-white/80 sm:h-[14px]" />
            <span className="block h-[10px] w-[70%] rounded-sm bg-white/80 sm:h-[14px]" />
          </div>
          <div className="mt-3 space-y-1">
            <Bar w="80%" />
            <Bar w="55%" />
          </div>
        </div>

        {/* scroll-scrub progress rail */}
        <div className="absolute top-[12%] right-[4%] bottom-[12%] w-px bg-white/10">
          <span className="absolute top-0 left-0 h-[42%] w-px bg-white/70" />
          <span className="absolute top-[42%] -left-[3px] size-[7px] rounded-full border border-white/70 bg-[#0c0c0e]" />
        </div>
        <div className="absolute bottom-[6%] left-[6%] flex items-center gap-2">
          <span className="h-3 w-px bg-white/40" />
          <MonoLabel>Scroll</MonoLabel>
        </div>

        {/* menu popup */}
        <div className="absolute right-[9%] bottom-[10%] w-[34%] rounded-md border border-white/[0.12] bg-[#141418]/95 p-[3%] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)]">
          <div className="flex items-center justify-between">
            <MonoLabel className="text-body">Menu</MonoLabel>
            <span className="size-2 rounded-full border border-white/25" />
          </div>
          <div className="mt-2 space-y-[7px]">
            {["72%", "58%", "66%", "48%"].map((w, i) => (
              <div key={i} className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-[6px]">
                <Bar w={w} className="bg-white/25" />
                <Bar w="14%" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-[5%] py-[2.5%]">
        <Bar w="18%" />
        <Bar w="10%" />
      </div>
    </div>
  );
}
