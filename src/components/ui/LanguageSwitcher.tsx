"use client";

import { localeLabels, locales, type Locale } from "@/lib/i18n/translations";
import { useLanguage } from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-border-subtle bg-surface p-0.5 ${className}`}
      role="group"
      aria-label={t.language.switchTo}
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code as Locale)}
          className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium transition-all ${
            locale === code
              ? "bg-accent text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
          aria-pressed={locale === code}
          aria-label={`${t.language.switchTo} ${localeLabels[code]}`}
        >
          {localeLabels[code]}
        </button>
      ))}
    </div>
  );
}
