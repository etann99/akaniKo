import { t } from "@/lib/i18n";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-serif text-xl leading-none" style={{ color: "var(--ink)" }}>
        <span className="italic">akany</span>
        <span style={{ color: "var(--accent)" }}>.</span>
      </span>
      <span className="mono-label hidden sm:inline" style={{ color: "var(--ink-faint)", fontSize: "0.6rem" }}>
        {t.brand_subtitle}
      </span>
    </div>
  );
}
