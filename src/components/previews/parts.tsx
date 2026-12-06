import { cn } from "@/lib/utils";

/** A text-line placeholder bar used in coded UI previews. */
export function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-[5px] rounded-full bg-white/10", className)} style={{ width: w }} />;
}

export function MonoLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("font-mono text-[8px] tracking-[0.14em] text-ash uppercase sm:text-[9px]", className)}>
      {children}
    </span>
  );
}
