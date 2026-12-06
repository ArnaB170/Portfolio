import { ArrowUpRight } from "lucide-react";
import { LocalTime } from "@/components/LocalTime";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { about, site } from "@/data/portfolio";
import { ui } from "@/lib/styles";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-24 sm:py-32">
      <div className={ui.container}>
        <SectionHeading id="about-title" index="04" label="About" title={about.lead} />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-5 lg:col-span-7">
            {about.bio.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-lg leading-relaxed text-fg sm:text-xl sm:leading-relaxed"
                    : "text-base leading-relaxed text-body sm:text-[17px]"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <aside aria-label="Quick facts" className="rounded-2xl border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <span className={`${ui.mono} text-fg`}>Currently</span>
                <span className="font-mono text-[11px] text-ash">
                  <LocalTime timeZone={site.timeZone} /> GMT+6
                </span>
              </div>
              <dl className="divide-y divide-line">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-5 gap-4 px-6 py-4">
                    <dt className={`${ui.mono} col-span-2 pt-0.5 text-ash`}>{fact.label}</dt>
                    <dd className="col-span-3 text-sm text-fg">
                      {fact.href ? (
                        <a
                          href={fact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                        >
                          {fact.value}
                          <ArrowUpRight className="size-3.5 text-ash" aria-hidden />
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
