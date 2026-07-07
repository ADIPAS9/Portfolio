"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { GridPattern, GlowOrb } from "@/components/ui/BackgroundEffects";
import { useLanguage } from "@/lib/i18n";
import { heroBadges } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-28 pb-24 lg:px-8"
      aria-labelledby="hero-heading"
    >
      <GridPattern />
      <GlowOrb className="-top-32 right-0 h-[500px] w-[500px] opacity-60" />
      <GlowOrb className="bottom-0 -left-32 h-[400px] w-[400px] opacity-30" />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface/80 px-4 py-1.5 backdrop-blur-sm">
              <span
                className="pulse-dot h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              <span className="text-xs font-medium tracking-wide text-muted-foreground">
                {t.hero.available}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-[2.75rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            >
              <span className="text-gradient">{siteConfig.name}</span>
              <br />
              <span className="text-muted-foreground">{siteConfig.surname}</span>
            </h1>

            <p className="mt-5 font-mono text-sm tracking-wide text-accent sm:text-base">
              {t.meta.title}
            </p>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.meta.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_24px_-4px] shadow-accent/40 transition-all hover:bg-accent-hover hover:shadow-accent/60"
              >
                {t.hero.viewProjects}
                <ArrowDown
                  size={15}
                  className="transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/50 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-muted hover:bg-surface-elevated"
              >
                {t.hero.contactMe}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-14 flex flex-wrap gap-2">
              {heroBadges.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                  className="rounded-lg border border-border-subtle bg-surface/60 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-sm"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:block"
            aria-hidden="true"
          >
            <div className="relative h-80 w-72">
              <div className="absolute inset-0 rounded-3xl border border-border-subtle bg-surface/40 backdrop-blur-sm" />
              <div className="absolute inset-4 rounded-2xl border border-border-subtle bg-surface-elevated/60" />
              <div className="absolute inset-8 flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5">
                <div className="space-y-3">
                  <div className="h-2 w-16 rounded-full bg-accent/60" />
                  <div className="h-2 w-24 rounded-full bg-border" />
                  <div className="h-2 w-20 rounded-full bg-border" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-square rounded-lg border border-border-subtle bg-surface-hover" />
                  <div className="aspect-square rounded-lg border border-border-subtle bg-surface-hover" />
                  <div className="col-span-2 h-10 rounded-lg border border-border-subtle bg-accent/10" />
                </div>
              </div>
              <div className="absolute -right-4 -bottom-4 h-20 w-20 rounded-2xl border border-border-subtle bg-surface-elevated p-3 shadow-xl">
                <div className="h-full w-full rounded-lg bg-accent/20" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label={t.hero.scrollAria}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">
          {t.hero.scroll}
        </span>
        <ArrowDown size={14} className="scroll-indicator" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
