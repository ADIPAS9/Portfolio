"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  shine?: boolean;
}

export function Card({ children, className = "", shine = true }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !shine) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:border-border hover:bg-surface-hover ${shine ? "card-shine" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
