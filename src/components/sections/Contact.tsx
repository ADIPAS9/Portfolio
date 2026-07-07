"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlowOrb } from "@/components/ui/BackgroundEffects";
import { useLanguage } from "@/lib/i18n";
import { CONTAINER_CLASS, SECTION_CLASS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className={SECTION_CLASS}
      aria-labelledby="contact-heading"
    >
      <div className={CONTAINER_CLASS}>
        <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface">
          <GlowOrb className="top-0 left-1/2 h-64 w-96 -translate-x-1/2 opacity-50" />

          <div className="relative px-8 py-16 text-center sm:px-16 sm:py-24">
            <SectionHeader
              id="contact-heading"
              label={t.contact.label}
              title={t.contact.title}
              description={t.contact.description}
              align="center"
              className="[&_h2]:text-3xl [&_h2]:sm:text-4xl [&_h2]:lg:text-5xl"
            />

            <a
              href={`mailto:${siteConfig.email}`}
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-white shadow-[0_0_32px_-4px] shadow-accent/50 transition-all hover:bg-accent-hover hover:shadow-accent/70"
            >
              {t.contact.sendEmail}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <ul className="mt-12 flex flex-wrap items-center justify-center gap-6">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface-elevated px-4 py-2 text-sm text-muted-foreground transition-all hover:border-border hover:text-foreground"
                >
                  <Mail size={15} aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.showGithub && (
                <li>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface-elevated px-4 py-2 text-sm text-muted-foreground transition-all hover:border-border hover:text-foreground"
                  >
                    <GitHubIcon size={15} />
                    {t.contact.github}
                  </a>
                </li>
              )}
              {siteConfig.showLinkedin && (
                <li>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface-elevated px-4 py-2 text-sm text-muted-foreground transition-all hover:border-border hover:text-foreground"
                  >
                    <LinkedInIcon size={15} />
                    {t.contact.linkedin}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
