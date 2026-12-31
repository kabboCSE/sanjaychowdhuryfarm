import * as React from "react";

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionTitle({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionTitleProps) {
  const isCenter = align === "center";

  return (
    <div className={`mb-10 max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"}`}>
      {badge && (
        <span className="mb-3 inline-flex items-center rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 px-3.5 py-1 text-xs font-semibold text-[var(--primary)]">
          {badge}
        </span>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[var(--muted)] sm:text-lg">{subtitle}</p>
      )}
      <div
        className={`mt-4 flex items-center gap-1.5 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-1 w-12 rounded-full bg-[var(--primary)]" />
        <span className="h-1 w-4 rounded-full bg-[var(--secondary)]" />
        <span className="h-1 w-2 rounded-full bg-[var(--accent)]" />
      </div>
    </div>
  );
}
