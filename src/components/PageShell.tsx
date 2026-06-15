import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  wide?: boolean;
  className?: string;
};

export function PageShell({ children, wide = false, className = "" }: Props) {
  return (
    <div
      className={`page-enter mx-auto px-6 pt-14 pb-24 sm:px-10 sm:pt-20 sm:pb-32 ${wide ? "max-w-7xl" : "max-w-3xl"} ${className}`}
    >
      {children}
    </div>
  );
}

type PageHeaderProps = {
  kicker: string;
  h1: string;
  subtitle?: string;
};

export function PageHeader({ kicker, h1, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-16 sm:mb-20">
      <p className="mono-label mb-5" style={{ color: "var(--accent)" }}>
        {kicker}
      </p>
      <h1
        className="font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
        style={{ color: "var(--ink)" }}
      >
        {h1}
      </h1>
      {subtitle && (
        <p
          className="mt-5 max-w-xl text-sm leading-relaxed"
          style={{ color: "var(--ink-muted)" }}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
