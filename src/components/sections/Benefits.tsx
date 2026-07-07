"use client";

import { Code2 } from "lucide-react";
import { FadeIn, HoverLift } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n";
import { CONTAINER_CLASS, SECTION_CLASS } from "@/lib/constants";
import { benefitIconKeys } from "@/lib/content";
import { benefitIcons } from "@/lib/icon-maps";

export function Benefits() {
  const { t } = useLanguage();

  return (
    <section
      id="why"
      className={SECTION_CLASS}
      aria-labelledby="why-heading"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          id="why-heading"
          label={t.why.label}
          title={t.why.title}
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {t.why.items.map((benefit, index) => {
            const Icon = benefitIcons[benefitIconKeys[index]] ?? Code2;

            return (
              <FadeIn key={benefit.title} delay={index * 0.08}>
                <HoverLift className="h-full">
                  <Card className="group h-full p-7 sm:p-8">
                    <div className="mb-6 flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated transition-colors group-hover:border-accent/30 group-hover:bg-accent/5">
                        <Icon
                          size={18}
                          className="text-accent"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-mono text-xs text-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </Card>
                </HoverLift>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
