"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n";
import { CONTAINER_CLASS, SECTION_CLASS } from "@/lib/constants";

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className={SECTION_CLASS}
      aria-labelledby="about-heading"
    >
      <div className={CONTAINER_CLASS}>
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader
              id="about-heading"
              label={t.about.label}
              title={t.about.title}
            />
            <FadeIn delay={0.1}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
                <p>{t.about.p3}</p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <div className="grid gap-3 sm:grid-cols-2">
              {t.about.highlights.map((item) => (
                <Card key={item.title} className="p-5" shine={false}>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-px w-4 bg-accent" aria-hidden="true" />
                    <h3 className="text-sm font-medium text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
