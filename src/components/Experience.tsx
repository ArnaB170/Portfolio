import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";
import { ui } from "@/lib/styles";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-24 sm:py-32">
      <div className={ui.container}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="experience-title"
                index="03"
                label="Experience"
                title="Where I build, lead, and learn."
              />
            </div>
          </div>

          <ol className="relative lg:col-span-8">
            <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
            {experience.map((item, i) => (
              <li key={item.role} className="relative pb-12 pl-10 last:pb-0">
                <Reveal delay={i * 0.06}>
                  <span
                    aria-hidden
                    className="absolute top-[7px] left-0 size-[11px] rounded-full border border-line-strong bg-obsidian"
                  >
                    {i === 0 && <span className="absolute inset-[3px] rounded-full bg-fg" />}
                  </span>
                  <p className="font-mono text-[12px] tracking-wide text-ash">{item.period}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-body">{item.org}</p>
                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-body">{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
