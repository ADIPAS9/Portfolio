"use client";

import { FadeIn, HoverLift } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n";
import {
  CONTAINER_CLASS,
  SECTION_CLASS,
  TECH_CATEGORY_NUMBERS,
} from "@/lib/constants";
import { techCategoryOrder, techStack } from "@/lib/content";

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section
      id="tech-stack"
      className={SECTION_CLASS}
      aria-labelledby="tech-heading"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          id="tech-heading"
          label={t.techStack.label}
          title={t.techStack.title}
          description={t.techStack.description}
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {techCategoryOrder.map((category, index) => (
            <FadeIn key={category} delay={index * 0.08}>
              <HoverLift className="h-full">
                <Card className="h-full p-6 sm:p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-sm font-medium tracking-tight text-foreground">
                      {t.techStack.categories[category]}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {TECH_CATEGORY_NUMBERS[category]}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {techStack[category].map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-border hover:text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </HoverLift>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
