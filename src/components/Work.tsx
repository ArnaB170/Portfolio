"use client";

import { useCallback, useRef, useState } from "react";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Asymmetric editorial rhythm for non-featured cards: 7/5, 5/7, … */
function spanFor(project: Project, restIndex: number) {
  if (project.featured) return "lg:col-span-12";
  return restIndex % 4 === 0 || restIndex % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5";
}

export function Work() {
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    // Return focus to the button that opened the drawer
    requestAnimationFrame(() => trigger.current?.focus());
  }, []);

  let restIndex = -1;

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 sm:py-32">
      <div className={ui.container}>
        <SectionHeading
          id="work-title"
          index="01"
          label="Selected Work"
          title="Client builds, AI tools, and systems shipped under real deadlines."
          description="A commercial site live for a local business, internal automation for my university club, and products shipped against hackathon and event clocks."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {projects.map((project, i) => {
            if (!project.featured) restIndex += 1;
            return (
              <Reveal
                key={project.slug}
                className={cn("h-full", spanFor(project, restIndex))}
                delay={project.featured ? 0 : (restIndex % 2) * 0.08}
              >
                <ProjectCard
                  project={project}
                  index={i}
                  onOpenCaseStudy={(el) => {
                    trigger.current = el;
                    setActive(project);
                  }}
                />
              </Reveal>
            );
          })}
        </div>
      </div>

      <CaseStudyDrawer
        project={active}
        index={active ? projects.indexOf(active) : 0}
        onClose={close}
      />
    </section>
  );
}
