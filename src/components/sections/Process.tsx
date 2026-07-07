"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguage } from "@/lib/i18n";
import { CONTAINER_CLASS, SECTION_CLASS } from "@/lib/constants";

export function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className={SECTION_CLASS}
      aria-labelledby="process-heading"
    >
      <div className={CONTAINER_CLASS}>
        <SectionHeader
          id="process-heading"
          label={t.process.label}
          title={t.process.title}
          description={t.process.description}
        />

        <div className="relative mt-16">
          <div
            className="absolute top-6 right-0 left-0 hidden h-px bg-linear-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {t.process.steps.map((step, index) => (
              <FadeIn key={step.title} delay={index * 0.1}>
                <li className="relative">
                  <div className="rounded-2xl border border-border-subtle bg-surface p-6 transition-colors hover:border-border hover:bg-surface-hover lg:pt-8">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated font-mono text-sm font-medium text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      {index < t.process.steps.length - 1 && (
                        <div
                          className="hidden h-px flex-1 bg-border lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
