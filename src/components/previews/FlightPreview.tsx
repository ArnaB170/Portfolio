import { Bar, MonoLabel } from "./parts";

/** High-clarity, one-decision-per-screen triage interface. */
export function FlightPreview() {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col bg-[#09090b] p-[4%]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-4 items-center justify-center rounded-sm border border-white/30 font-mono text-[9px] text-fg">
            +
          </span>
          <Bar w="70px" className="bg-white/30" />
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-white/20 px-2 py-[2px] font-mono text-[7px] text-fg sm:text-[8px]">
          <span className="size-1.5 rounded-full border border-white/70" />
          OFFLINE MODE
        </span>
      </div>

      {/* progress */}
      <div className="mt-[4%] flex gap-1">
        {[1, 1, 0.35, 0.12, 0.12].map((o, i) => (
          <span key={i} className="h-[3px] flex-1 rounded-full bg-white" style={{ opacity: o }} />
        ))}
      </div>

      <div className="mt-[5%] grid flex-1 grid-cols-5 gap-[4%]">
        <div className="col-span-3 flex flex-col">
          <MonoLabel>Step 03 — Primary symptom</MonoLabel>
          <span className="mt-2 block h-[11px] w-[85%] rounded-sm bg-white/85 sm:h-[14px]" />
          <div className="mt-[6%] grid flex-1 grid-cols-2 gap-[5%]">
            {[false, true, false, false].map((sel, i) => (
              <div
                key={i}
                className={`flex flex-col justify-end rounded-md border p-[8%] ${
                  sel ? "border-white bg-white" : "border-white/[0.12] bg-white/[0.02]"
                }`}
              >
                <span className={`block h-[5px] w-[70%] rounded-full ${sel ? "bg-black/70" : "bg-white/25"}`} />
                <span className={`mt-1 block h-[4px] w-[45%] rounded-full ${sel ? "bg-black/30" : "bg-white/10"}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-2 flex flex-col rounded-md border border-white/[0.07] bg-[#111114] p-[7%]">
          <MonoLabel>Guidance</MonoLabel>
          <div className="mt-3 space-y-[12%]">
            {["80%", "64%", "72%"].map((w, i) => (
              <div key={i} className="flex gap-2">
                <span className="font-mono text-[8px] text-ash">{`0${i + 1}`}</span>
                <div className="flex-1 space-y-1">
                  <Bar w={w} className="bg-white/25" />
                  <Bar w="50%" />
                </div>
              </div>
            ))}
          </div>
          <span className="mt-auto flex h-[18%] max-h-6 items-center justify-center rounded-md bg-white font-mono text-[8px] font-semibold text-obsidian">
            NEXT →
          </span>
        </div>
      </div>
    </div>
  );
}
