import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/maminavina")({ component: EstimatePage });

const CITY_PRICE: Record<string, number> = {
  Antananarivo: 4_500_000, Toamasina: 2_800_000, Mahajanga: 2_400_000,
  "Nosy Be": 5_200_000, Antsirabe: 2_100_000, "Diego-Suarez": 2_600_000,
};
const TYPE_MULT: Record<string, number> = {
  appartement: 1, maison: 1.05, villa: 1.35, studio: 0.9, bungalow: 1.1, terrain: 0.35,
};
const COND_MULT = { new: 1.15, good: 1, renovate: 0.78 };
const fmt = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

function EstimatePage() {
  const [type, setType] = useState("appartement");
  const [city, setCity] = useState("Antananarivo");
  const [surface, setSurface] = useState(80);
  const [cond, setCond] = useState<"new" | "good" | "renovate">("good");
  const [result, setResult] = useState<{ low: number; high: number } | null>(null);

  function estimate(e: React.FormEvent) {
    e.preventDefault();
    const base = (CITY_PRICE[city] ?? 3_000_000) * (TYPE_MULT[type] ?? 1) * COND_MULT[cond] * surface;
    setResult({ low: Math.round(base * 0.9), high: Math.round(base * 1.1) });
  }

  const selectClass = "w-full border-b bg-transparent py-3 text-sm focus:outline-none transition-colors";
  const selectStyle = { borderColor: "var(--line)", color: "var(--ink)" };

  return (
    <PageShell wide>
      <PageHeader
        kicker={t.estimate_kicker}
        h1={t.estimate_h1}
        subtitle={t.estimate_subtitle}
      />

      <form onSubmit={estimate} className="grid gap-8 sm:grid-cols-2 max-w-3xl">
        <Field label={t.estimate_form_type}>
          <select value={type} onChange={(e) => setType(e.target.value)} className={selectClass} style={selectStyle}>
            <option value="appartement">{t.type_appartement}</option>
            <option value="maison">{t.type_maison}</option>
            <option value="villa">{t.type_villa}</option>
            <option value="studio">{t.type_studio}</option>
            <option value="bungalow">{t.type_bungalow}</option>
            <option value="terrain">{t.type_terrain}</option>
          </select>
        </Field>

        <Field label={t.estimate_form_city}>
          <select value={city} onChange={(e) => setCity(e.target.value)} className={selectClass} style={selectStyle}>
            {Object.keys(CITY_PRICE).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label={t.estimate_form_surface}>
          <input
            type="number" min={10} value={surface}
            onChange={(e) => setSurface(Number(e.target.value))}
            className={selectClass} style={selectStyle}
          />
        </Field>

        <Field label={t.estimate_form_condition}>
          <select value={cond} onChange={(e) => setCond(e.target.value as typeof cond)} className={selectClass} style={selectStyle}>
            <option value="new">{t.estimate_condition_new}</option>
            <option value="good">{t.estimate_condition_good}</option>
            <option value="renovate">{t.estimate_condition_renovate}</option>
          </select>
        </Field>

        <div className="sm:col-span-2 pt-2">
          <button
            type="submit"
            className="mono-label rounded-full px-7 py-3 transition-all hover:opacity-80"
            style={{
              background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
              color: "#fff",
              boxShadow: "0 0 20px var(--accent-glow)",
            }}
          >
            {t.estimate_submit}
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-16 border-t pt-14 max-w-3xl" style={{ borderColor: "var(--line)" }}>
          <p className="mono-label mb-5" style={{ color: "var(--accent)" }}>
            {t.estimate_result_title}
          </p>
          <p className="font-serif text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
            {fmt.format(result.low)} – {fmt.format(result.high)}{" "}
            <span className="text-2xl" style={{ color: "var(--ink-muted)" }}>{t.unit_ariary_short}</span>
          </p>
          <p className="mt-5 max-w-lg text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {t.estimate_result_hint}
          </p>
        </div>
      )}
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mono-label mb-3 block" style={{ color: "var(--ink-faint)" }}>{label}</span>
      {children}
    </label>
  );
}
