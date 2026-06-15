import { Search, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  PROPERTY_TYPES,
  PRICE_BOUNDS,
  SURFACE_BOUNDS,
  defaultFilters,
  type Filters,
} from "@/lib/filters";
import { ALL_FEATURES, type PropertyType } from "@/data/listings";
import { formatPriceShort } from "@/lib/format";
import { t, tx, type TKey } from "@/lib/i18n";

type Props = {
  filters: Filters;
  setFilters: (f: Filters) => void;
  resultCount: number;
};

const FEATURE_LABEL_KEYS: Record<string, TKey> = {
  "Vue mer": "feat_vue_mer",
  "Titre foncier": "feat_titre_foncier",
  "Clôturé": "feat_cloture",
  "Puits": "feat_puits",
  "Piscine": "feat_piscine",
  "Jardin": "feat_jardin",
  "Terrasse": "feat_terrasse",
  "Parking": "feat_parking",
  "Meublé": "feat_meuble",
  "Climatisation": "feat_climatisation",
};

const sectionLabel: React.CSSProperties = {
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: "0.18em",
  color: "var(--ink-faint)",
};

export function FiltersPanel({ filters, setFilters, resultCount }: Props) {
  const update = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setFilters({ ...filters, [key]: value });

  const toggleType = (tp: PropertyType) =>
    update(
      "types",
      filters.types.includes(tp)
        ? filters.types.filter((x) => x !== tp)
        : [...filters.types, tp]
    );

  const toggleFeature = (f: string) =>
    update(
      "features",
      filters.features.includes(f)
        ? filters.features.filter((x) => x !== f)
        : [...filters.features, f]
    );

  const priceBounds =
    filters.transaction === "location"
      ? PRICE_BOUNDS.location
      : PRICE_BOUNDS.vente;

  const onlyLand =
    filters.types.length > 0 &&
    filters.types.every((tp) => tp === "terrain" || tp === "terrain_agricole");

  const typeLabel = (v: PropertyType) =>
    t[`type_${v}` as TKey] as string;

  return (
    <div className="space-y-7">
      <div className="flex items-baseline justify-between">
        <h2 className="font-serif text-2xl">{t.filters_title}</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setFilters(defaultFilters())}
          className="h-7 gap-1 text-[11px] uppercase tracking-wider"
          style={{ color: "var(--ink-muted)" }}
        >
          <RotateCcw className="h-3 w-3" />
          {t.filters_reset}
        </Button>
      </div>

      <div
        className="rounded-md border px-3 py-2 text-center text-xs"
        style={{ borderColor: "var(--line)", color: "var(--ink-muted)" }}
      >
        <span className="font-semibold" style={{ color: "var(--accent)" }}>
          {resultCount}
        </span>{" "}
        {tx(
          resultCount > 1 ? "home_results_count_many" : "home_results_count_one",
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="search" style={sectionLabel}>
          {t.filters_search_label}
        </Label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
          <Input
            id="search"
            placeholder={t.filters_search_placeholder}
            value={filters.query}
            onChange={(e) => update("query", e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label style={sectionLabel}>{t.filters_transaction_label}</Label>
        <div
          className="grid grid-cols-3 gap-1 rounded-md border p-1"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}
        >
          {(["all", "vente", "location"] as const).map((tp) => {
            const active = filters.transaction === tp;
            return (
              <button
                key={tp}
                type="button"
                onClick={() => update("transaction", tp)}
                className="rounded px-2 py-1.5 text-xs transition-all"
                style={{
                  backgroundColor: active ? "var(--accent)" : "transparent",
                  color: active ? "#fff" : "var(--ink-muted)",
                  boxShadow: active ? "0 0 10px var(--accent-glow)" : "none",
                }}
              >
                {tp === "all"
                  ? t.filters_transaction_all
                  : tp === "vente"
                    ? t.filters_transaction_sale
                    : t.filters_transaction_rent}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <Label style={sectionLabel}>{t.filters_type_label}</Label>
        <div className="flex flex-wrap gap-1.5">
          {PROPERTY_TYPES.map((tp) => {
            const active = filters.types.includes(tp.value);
            return (
              <button
                key={tp.value}
                type="button"
                onClick={() => toggleType(tp.value)}
                className="rounded-full border px-3 py-1 text-xs transition-all"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--line)",
                  backgroundColor: active ? "rgba(59,130,246,0.15)" : "transparent",
                  color: active ? "var(--accent)" : "var(--ink-muted)",
                }}
              >
                {typeLabel(tp.value)}
              </button>
            );
          })}
        </div>
      </div>

      <Separator style={{ backgroundColor: "var(--line)" }} />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label style={sectionLabel}>{t.filters_budget_label}</Label>
          <span className="text-[11px]" style={{ color: "var(--accent)" }}>
            {formatPriceShort(filters.priceMin)} —{" "}
            {formatPriceShort(filters.priceMax)}
            {filters.transaction === "location" && ` ${t.filters_budget_per_month}`}
          </span>
        </div>
        <Slider
          min={priceBounds.min}
          max={priceBounds.max}
          step={filters.transaction === "location" ? 100_000 : 10_000_000}
          value={[
            Math.min(filters.priceMin, priceBounds.max),
            Math.min(filters.priceMax, priceBounds.max),
          ]}
          onValueChange={([min, max]) =>
            setFilters({ ...filters, priceMin: min, priceMax: max })
          }
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label style={sectionLabel}>{t.filters_surface_label}</Label>
          <span className="text-[11px]" style={{ color: "var(--accent)" }}>
            {filters.surfaceMin} — {filters.surfaceMax} {t.unit_sqm}
          </span>
        </div>
        <Slider
          min={SURFACE_BOUNDS.min}
          max={SURFACE_BOUNDS.max}
          step={25}
          value={[filters.surfaceMin, filters.surfaceMax]}
          onValueChange={([min, max]) =>
            setFilters({ ...filters, surfaceMin: min, surfaceMax: max })
          }
        />
      </div>

      {!onlyLand && (
        <div className="space-y-2">
          <Label style={sectionLabel}>{t.filters_rooms_label}</Label>
          <div className="grid grid-cols-6 gap-1">
            <button
              type="button"
              onClick={() => update("rooms", null)}
              className="rounded-md border px-1 py-1.5 text-xs transition-all"
              style={{
                borderColor: filters.rooms === null ? "var(--accent)" : "var(--line)",
                backgroundColor: filters.rooms === null ? "rgba(59,130,246,0.15)" : "transparent",
                color: filters.rooms === null ? "var(--accent)" : "var(--ink-muted)",
              }}
            >
              {t.filters_rooms_all}
            </button>
            {[1, 2, 3, 4, 5].map((n) => {
              const active = filters.rooms === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => update("rooms", n)}
                  className="rounded-md border px-1 py-1.5 text-xs transition-all"
                  style={{
                    borderColor: active ? "var(--accent)" : "var(--line)",
                    backgroundColor: active ? "rgba(59,130,246,0.15)" : "transparent",
                    color: active ? "var(--accent)" : "var(--ink-muted)",
                  }}
                >
                  {n === 5 ? "5+" : n}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Separator style={{ backgroundColor: "var(--line)" }} />

      <div className="space-y-3">
        <Label style={sectionLabel}>{t.filters_features_label}</Label>
        <div className="grid grid-cols-2 gap-2">
          {ALL_FEATURES.map((feat) => {
            const key = FEATURE_LABEL_KEYS[feat];
            const label = key ? (t[key] as string) : feat;
            return (
              <label
                key={feat}
                className="flex cursor-pointer items-center gap-2 text-sm"
                style={{ color: "var(--ink-muted)" }}
              >
                <Checkbox
                  checked={filters.features.includes(feat)}
                  onCheckedChange={() => toggleFeature(feat)}
                />
                <span>{label}</span>
              </label>
            );
          })}
        </div>
      </div>

      <Separator style={{ backgroundColor: "var(--line)" }} />

      <label className="flex cursor-pointer items-center justify-between">
        <span className="flex items-center gap-2 text-sm" style={{ color: "var(--ink-muted)" }}>
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          {t.filters_premium_only}
        </span>
        <Switch
          checked={filters.premiumOnly}
          onCheckedChange={(v) => update("premiumOnly", v)}
        />
      </label>
    </div>
  );
}
