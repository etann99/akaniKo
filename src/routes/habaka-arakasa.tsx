import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/habaka-arakasa")({ component: ProPage });

const fmt = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

const PLANS = [
  { key: "starter", name: "pro_plan_starter" as const, price: 120_000, highlight: false },
  { key: "pro",     name: "pro_plan_pro"     as const, price: 350_000, highlight: true },
  { key: "agency",  name: "pro_plan_agency"  as const, price: 900_000, highlight: false },
];

const FEATURES = [t.pro_feat_unlimited, t.pro_feat_premium, t.pro_feat_stats, t.pro_feat_support];

function ProPage() {
  return (
    <PageShell wide>
      <PageHeader
        kicker={t.pro_kicker}
        h1={t.pro_h1}
        subtitle={t.pro_subtitle}
      />

      {/* Avantages */}
      <section className="mb-20">
        <p className="mono-label mb-10" style={{ color: "var(--ink-faint)" }}>
          {t.pro_features_title}
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <div key={i} className="border-t pt-6" style={{ borderColor: "var(--line-bright)" }}>
              <span
                className="font-serif text-4xl"
                style={{ color: "var(--accent)" }}
              >
                0{i + 1}
              </span>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                {f}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tarifs */}
      <section>
        <p className="mono-label mb-10" style={{ color: "var(--ink-faint)" }}>
          {t.pro_plans_title}
        </p>
        <div className="grid gap-5 lg:grid-cols-3">
          {PLANS.map((p) => (
            <article
              key={p.key}
              className="flex flex-col gap-6 rounded-md border p-8 transition-all"
              style={{
                borderColor: p.highlight ? "var(--accent)" : "var(--line)",
                backgroundColor: p.highlight ? "var(--surface-2)" : "var(--surface)",
                boxShadow: p.highlight ? "0 0 32px var(--accent-glow)" : "none",
              }}
            >
              <h3
                className="font-serif text-2xl"
                style={{ color: p.highlight ? "var(--accent)" : "var(--ink)" }}
              >
                {t[p.name]}
              </h3>
              <div>
                <span
                  className="font-serif text-4xl"
                  style={{ color: "var(--ink)" }}
                >
                  {fmt.format(p.price)}
                </span>
                <span
                  className="ml-2 text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {t.unit_ariary_short} {t.pro_per_month}
                </span>
              </div>
              <a
                href="mailto:pro@akany-masova.mg"
                className="mono-label mt-auto inline-block rounded-full px-5 py-2.5 text-center transition-all hover:opacity-80"
                style={
                  p.highlight
                    ? {
                        background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
                        color: "#fff",
                        boxShadow: "0 0 16px var(--accent-glow)",
                        fontSize: "0.65rem",
                      }
                    : {
                        borderColor: "var(--line-bright)",
                        border: "1px solid var(--line-bright)",
                        color: "var(--ink)",
                        fontSize: "0.65rem",
                      }
                }
              >
                {t.pro_cta}
              </a>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
