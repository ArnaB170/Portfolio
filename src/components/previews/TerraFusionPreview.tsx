import { Bar, MonoLabel } from "./parts";

const heat = [
  0.04, 0.06, 0.1, 0.08, 0.05, 0.03, 0.05, 0.12, 0.22, 0.18, 0.09, 0.04, 0.07, 0.2, 0.42, 0.36, 0.16, 0.06,
  0.06, 0.24, 0.55, 0.62, 0.3, 0.08, 0.05, 0.14, 0.34, 0.4, 0.2, 0.06, 0.03, 0.06, 0.12, 0.14, 0.08, 0.04,
];

const endpoints = [
  { m: "GET", w: "70%" },
  { m: "POST", w: "56%", active: true },
  { m: "GET", w: "62%" },
  { m: "GET", w: "48%" },
  { m: "POST", w: "66%" },
];

/** OpenAPI / Swagger-style reference with a thermal scan panel. */
export function TerraFusionPreview() {
  return (
    <div aria-hidden className="absolute inset-0 flex bg-[#0b0b0d]">
      {/* sidebar */}
      <div className="flex w-[27%] flex-col gap-[6%] border-r border-white/[0.06] bg-[#101013] p-[3.5%]">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm border border-white/30" />
          <Bar w="55%" className="bg-white/30" />
        </div>
        <MonoLabel>Endpoints</MonoLabel>
        <div className="space-y-[9%]">
          {endpoints.map((e, i) => (
            <div
              key={i}
              className={`flex items-center gap-1.5 rounded px-1 py-[3px] ${e.active ? "bg-white/[0.06]" : ""}`}
            >
              <span className="w-[26px] shrink-0 rounded-[3px] border border-white/15 text-center font-mono text-[7px] text-body sm:text-[8px]">
                {e.m}
              </span>
              <Bar w={e.w} className={e.active ? "bg-white/35" : undefined} />
            </div>
          ))}
        </div>
      </div>

      {/* main */}
      <div className="flex flex-1 flex-col gap-[4%] p-[4%]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-[3px] bg-white px-1.5 py-[1px] font-mono text-[7px] font-semibold text-obsidian sm:text-[8px]">
              POST
            </span>
            <Bar w="90px" className="bg-white/35" />
          </div>
          <span className="rounded-full border border-white/15 px-2 py-[2px] font-mono text-[7px] text-body sm:text-[8px]">
            OpenAPI 3
          </span>
        </div>
        <div className="space-y-1.5">
          <Bar w="78%" />
          <Bar w="52%" />
        </div>

        <div className="grid flex-1 grid-cols-5 gap-[3%]">
          {/* code block */}
          <div className="col-span-3 rounded-md border border-white/[0.06] bg-black/40 p-[5%] font-mono">
            <MonoLabel>Response · 200</MonoLabel>
            <div className="mt-2 space-y-[7px]">
              {["40%", "72%", "64%", "80%", "58%", "36%", "68%"].map((w, i) => (
                <div key={i} className="flex items-center gap-1.5" style={{ paddingLeft: i > 0 && i < 6 ? 8 : 0 }}>
                  <Bar w={w} className={i % 3 === 1 ? "bg-white/25" : "bg-white/[0.08]"} />
                </div>
              ))}
            </div>
          </div>

          {/* thermal scan */}
          <div className="col-span-2 flex flex-col rounded-md border border-white/[0.06] bg-black/40 p-[6%]">
            <MonoLabel>Thermal scan</MonoLabel>
            <div className="mt-2 grid flex-1 grid-cols-6 gap-[2px]">
              {heat.map((o, i) => (
                <span key={i} className="rounded-[1px] bg-white" style={{ opacity: o }} />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <Bar w="40%" />
              <span className="font-mono text-[7px] text-fg sm:text-[8px]">CLEAR?</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
