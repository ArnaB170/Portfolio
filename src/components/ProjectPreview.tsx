import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { cn, hostname, isRealLink } from "@/lib/utils";
import { AutoAuditPreview } from "@/components/previews/AutoAuditPreview";
import { CityTracePreview } from "@/components/previews/CityTracePreview";
import { FlightPreview } from "@/components/previews/FlightPreview";
import { MerakiPreview } from "@/components/previews/MerakiPreview";
import { RedInkPreview } from "@/components/previews/RedInkPreview";
import { StocksPreview } from "@/components/previews/StocksPreview";
import { TerraFusionPreview } from "@/components/previews/TerraFusionPreview";

const previews = {
  meraki: MerakiPreview,
  citytrace: CityTracePreview,
  terrafusion: TerraFusionPreview,
  autoaudit: AutoAuditPreview,
  flight: FlightPreview,
  stocks: StocksPreview,
  redink: RedInkPreview,
} as const;

type ProjectPreviewProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  /** Disable the hover zoom (e.g. inside the drawer) */
  still?: boolean;
};

/** Dark browser frame. Shows a real screenshot if `project.image` is set, else a coded UI preview. */
export function ProjectPreview({ project, className, priority, still }: ProjectPreviewProps) {
  const Mock = previews[project.preview];
  const address = isRealLink(project.links.live) ? hostname(project.links.live) : "github.com/ArnaB170";

  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-canvas", className)}>
      <div className="flex h-8 items-center gap-3 border-b border-line bg-surface-2 px-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-white/[0.07]" />
        </div>
        <div className="mx-auto flex h-5 min-w-0 max-w-[65%] flex-1 items-center justify-center rounded-md border border-line bg-obsidian/70 px-2">
          <span className="truncate font-mono text-[10px] text-ash">{address}</span>
        </div>
        <div className="w-[34px]" aria-hidden />
      </div>

      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className={cn(
            "absolute inset-0",
            !still && "transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]",
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-top"
            />
          ) : (
            <>
              <span className="sr-only">{`Interface preview of ${project.title}`}</span>
              <Mock />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
