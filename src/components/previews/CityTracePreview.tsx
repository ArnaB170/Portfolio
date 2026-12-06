import { Bar, MonoLabel } from "./parts";

const N = 6;
const W = 13; // half tile width
const H = 6.5; // half tile height
const OX = 92;
const OY = 22;

// [i, j, height, emphasis]
const blocks: [number, number, number, number][] = [
  [0, 1, 10, 0.5],
  [1, 4, 16, 0.6],
  [2, 0, 7, 0.45],
  [3, 3, 20, 0.7],
  [4, 1, 12, 0.55],
  [5, 4, 8, 0.45],
  [1, 2, 6, 0.4],
];

function iso(i: number, j: number) {
  return { x: OX + (i - j) * W, y: OY + (i + j) * H };
}

function diamond(x: number, y: number) {
  return `${x},${y - H} ${x + W},${y} ${x},${y + H} ${x - W},${y}`;
}

/** Isometric 3D district + issue file panel. */
export function CityTracePreview() {
  const tiles = [];
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const { x, y } = iso(i, j);
      const road = i === 2 || j === 2;
      tiles.push(
        <polygon
          key={`t-${i}-${j}`}
          points={diamond(x, y)}
          fill="#fff"
          fillOpacity={road ? 0.02 : 0.05}
          stroke="#fff"
          strokeOpacity={0.08}
          strokeWidth={0.4}
        />,
      );
    }
  }

  const sorted = [...blocks].sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  const beacon = iso(2, 4);

  return (
    <div aria-hidden className="absolute inset-0 flex bg-[#09090b]">
      {/* rail */}
      <div className="flex w-[7%] flex-col items-center gap-[10%] border-r border-white/[0.06] bg-[#0f0f12] py-[4%]">
        <span className="size-3 rounded-sm bg-white/80" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`size-2.5 rounded-sm border ${i === 1 ? "border-white/60" : "border-white/15"}`} />
        ))}
      </div>

      <div className="flex flex-1 flex-col p-[3%]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display text-[9px] font-semibold tracking-[0.25em] text-fg sm:text-[11px]">CITYTRACE</span>
            <MonoLabel>/ City Explorer</MonoLabel>
          </div>
          <span className="rounded-full border border-white/15 px-2 py-[2px] font-mono text-[7px] text-body sm:text-[8px]">
            3D
          </span>
        </div>

        <div className="mt-[3%] grid flex-1 grid-cols-12 gap-[2.5%]">
          {/* 3D district */}
          <div className="relative col-span-8 overflow-hidden rounded-md border border-white/[0.06] bg-[radial-gradient(80%_70%_at_50%_45%,rgba(255,255,255,0.05),transparent_70%)]">
            <svg viewBox="0 0 184 112" className="absolute inset-0 size-full">
              {tiles}
              {sorted.map(([i, j, h, o]) => {
                const { x, y } = iso(i, j);
                return (
                  <g key={`b-${i}-${j}`}>
                    <polygon
                      points={`${x - W},${y} ${x},${y + H} ${x},${y + H - h} ${x - W},${y - h}`}
                      fill="#fff"
                      fillOpacity={o * 0.35}
                    />
                    <polygon
                      points={`${x + W},${y} ${x},${y + H} ${x},${y + H - h} ${x + W},${y - h}`}
                      fill="#fff"
                      fillOpacity={o * 0.22}
                    />
                    <polygon points={diamond(x, y - h)} fill="#fff" fillOpacity={o * 0.75} />
                  </g>
                );
              })}
              {/* beacon on the failing road */}
              <circle cx={beacon.x} cy={beacon.y} r="7" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.6" />
              <circle cx={beacon.x} cy={beacon.y} r="3.6" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.6" />
              <line x1={beacon.x} y1={beacon.y} x2={beacon.x} y2={beacon.y - 18} stroke="#fff" strokeOpacity="0.7" strokeWidth="0.6" />
              <circle cx={beacon.x} cy={beacon.y - 18} r="1.8" fill="#fff" />
            </svg>
            <div className="absolute bottom-[5%] left-[4%] flex gap-1">
              {["Issues", "Projects", "Evidence"].map((f, i) => (
                <span
                  key={f}
                  className={`rounded-[3px] px-1.5 font-mono text-[7px] sm:text-[8px] ${
                    i === 0 ? "bg-white text-obsidian" : "border border-white/15 text-ash"
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* issue file */}
          <div className="col-span-4 flex flex-col rounded-md border border-white/[0.07] bg-[#111114] p-[7%]">
            <MonoLabel>Issue file</MonoLabel>
            <span className="mt-2 block h-[8px] w-[90%] rounded-sm bg-white/80" />
            <span className="mt-1 block h-[8px] w-[60%] rounded-sm bg-white/80" />
            <div className="mt-[10%] flex flex-wrap gap-1">
              <span className="rounded-[3px] bg-white px-1 font-mono text-[7px] font-semibold text-obsidian sm:text-[8px]">
                REPORTED 3×
              </span>
              <span className="rounded-[3px] border border-white/20 px-1 font-mono text-[7px] text-body sm:text-[8px]">
                REOPENED
              </span>
            </div>
            <div className="mt-[12%] space-y-[10%]">
              {[
                ["Spent", "97%"],
                ["Built", "35%"],
              ].map(([k, w]) => (
                <div key={k}>
                  <div className="flex justify-between">
                    <MonoLabel>{k}</MonoLabel>
                  </div>
                  <div className="mt-1 h-[4px] rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-white/70" style={{ width: w }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto space-y-1.5 border-t border-white/[0.06] pt-[10%]">
              <Bar w="85%" />
              <Bar w="60%" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
