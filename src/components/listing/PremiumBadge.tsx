import { t } from "@/lib/i18n";

export function PremiumBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`mono-label inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 ${className}`}
      style={{
        backgroundColor: "rgba(59,130,246,0.15)",
        borderColor: "var(--accent)",
        color: "var(--accent)",
        fontSize: "0.6rem",
      }}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
      {t.badge_premium}
    </span>
  );
}
