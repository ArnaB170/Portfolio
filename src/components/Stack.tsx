import { Braces, Cpu, Database, LayoutGrid, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups, type SkillGroup } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { pad } from "@/lib/utils";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  languages: Braces,
  frontend: LayoutGrid,
  backend: Database,
  ai: Cpu,
};

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-line py-24 sm:py-32">
      <div className={ui.container}>
        <SectionHeading
          id="stack-title"
          index="02"
          label="Stack & Capabilities"
          title="The tools I reach for, from interface to infrastructure."
        />

        <Reveal className="mt-14">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => {
              const Icon = icons[group.icon];
              return (
                <div key={group.title} className="flex flex-col bg-canvas p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-fg">
                      <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden />
                    </span>
                    <span className="font-mono text-[11px] text-ash">{pad(i + 1)}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-fg">{group.title}</h3>
                  <ul className="mt-4 border-t border-line">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 border-b border-line py-2.5 text-sm text-body last:border-b-0"
                      >
                        <span aria-hidden className="size-1 rounded-full bg-ash" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
