"use client";

import { ArrowUpRight, ExternalLink, Package } from "lucide-react";
import { FadeIn, HoverLift } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/lib/i18n";
import {
  CONTAINER_CLASS,
  PROJECT_PLACEHOLDER_STYLES,
  SECTION_CLASS,
} from "@/lib/constants";
import { projects } from "@/lib/content";
import { projectIcons } from "@/lib/icon-maps";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      className={SECTION_CLASS}
      aria-labelledby="projects-heading"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          id="projects-heading"
          label={t.projects.label}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = projectIcons[project.icon] ?? Package;
            const description = t.projects.items[index]?.description ?? "";

            return (
              <FadeIn key={project.name} delay={index * 0.1}>
                <HoverLift className="h-full">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:bg-surface-hover"
                    aria-label={`${t.projects.viewDemoAria} ${project.name}`}
                  >
                    <div
                      className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-linear-to-br ${PROJECT_PLACEHOLDER_STYLES[index % PROJECT_PLACEHOLDER_STYLES.length]}`}
                    >
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 20%, transparent) 1px, transparent 1px)",
                          backgroundSize: "20px 20px",
                        }}
                        aria-hidden="true"
                      />

                      <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-border/60 bg-surface/80 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-accent/40 group-hover:shadow-[0_0_32px_-4px] group-hover:shadow-accent/30">
                        <Icon
                          size={26}
                          className="text-muted-foreground transition-colors duration-300 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </div>

                      <div
                        className="project-card-overlay absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/60 backdrop-blur-[2px]"
                        aria-hidden="true"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/40">
                          <ExternalLink size={18} />
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {t.projects.hoverHint}
                        </span>
                      </div>

                      <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase backdrop-blur-sm transition-colors group-hover:border-accent/30 group-hover:text-accent">
                        <ExternalLink size={10} aria-hidden="true" />
                        {t.projects.liveBadge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                          {project.name}
                        </h3>
                        <span className="shrink-0 font-mono text-[10px] tracking-widest text-muted uppercase">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <span className="project-card-cta mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm font-medium text-foreground transition-all duration-300">
                        {t.projects.liveDemo}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </HoverLift>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
