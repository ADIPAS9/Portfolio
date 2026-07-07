import { FadeIn } from "@/components/ui/FadeIn";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className = "",
  id,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <FadeIn className={className}>
      <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
        <div
          className={`mb-5 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
        >
          <span className="font-mono text-xs tracking-widest text-accent uppercase">
            {label}
          </span>
          <span
            className={`h-px bg-linear-to-r from-accent/50 to-transparent ${isCenter ? "w-8" : "w-12"}`}
            aria-hidden="true"
          />
        </div>
        <h2
          id={id}
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </FadeIn>
  );
}
