interface BackgroundEffectProps {
  className?: string;
}

export function GridPattern({ className = "" }: BackgroundEffectProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 page-grid opacity-40 ${className}`}
      aria-hidden="true"
    />
  );
}

export function GlowOrb({ className = "" }: BackgroundEffectProps) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      style={{
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 15%, transparent) 0%, transparent 70%)",
      }}
      aria-hidden="true"
    />
  );
}
