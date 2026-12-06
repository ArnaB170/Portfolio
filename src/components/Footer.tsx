import { ArrowUp } from "lucide-react";
import { footer } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={cn(ui.container, "flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center")}>
        <p className="font-mono text-[12px] text-ash">{footer.copyright}</p>
        <a href="#top" className={cn(ui.link, "group inline-flex items-center gap-1.5 font-mono text-[12px]")}>
          Back to top
          <ArrowUp
            className="size-3.5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5"
            aria-hidden
          />
        </a>
      </div>
    </footer>
  );
}
