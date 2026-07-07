"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-surface font-mono text-[10px] font-medium text-accent">
            {siteConfig.name[0]}
            {siteConfig.surname[0]}
          </span>
          <p className="text-sm text-muted-foreground">
            &copy; {year} {siteConfig.name} {siteConfig.surname}. {t.footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-xs text-muted">{t.footer.builtWith}</p>
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-muted-foreground transition-all hover:border-border hover:bg-surface-elevated hover:text-foreground"
            aria-label={t.footer.backToTop}
          >
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
