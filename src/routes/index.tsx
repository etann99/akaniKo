import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { FiltersPanel } from "@/components/listing/FiltersPanel";
import { ListingCard } from "@/components/listing/ListingCard";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle,
} from "@/components/ui/sheet";
import { LISTINGS, applyFilters, defaultFilters } from "@/lib/filters";
import { t, tx } from "@/lib/i18n";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [filters, setFilters] = useState(defaultFilters);
  const results = useMemo(() => applyFilters(LISTINGS, filters), [filters]);

  return (
    <div className="min-h-screen">

      {/* ── Hero bleu nuit ───────────────────────── */}
      <section
        className="noise-overlay relative overflow-hidden border-b"
        style={{
          backgroundColor: "var(--night)",
          borderColor: "var(--line)",
        }}
      >
        {/* Gradient radial bleu — halo d'ambiance */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)",
          }}
        />
        {/* Ligne décorative verticale */}
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-px"
          style={{
            background: "linear-gradient(to bottom, transparent, var(--accent), transparent)",
            opacity: 0.3,
          }}
        />

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-20 sm:px-10 sm:pb-28 sm:pt-28">
          <p className="mono-label mb-8" style={{ color: "var(--accent)" }}>
            {t.home_kicker}
          </p>
          <h1
            className="font-serif max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl xl:text-8xl"
            style={{ color: "var(--ink)" }}
          >
            {t.home_h1}
          </h1>
          <p
            className="mt-7 max-w-md text-sm leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            {tx("home_subtitle", { n: LISTINGS.length })}
          </p>
        </div>
      </section>

      {/* ── Listing + Filtres ─────────────────── */}
      <main className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">

          <aside className="hidden lg:block">
            <div className="sticky top-[73px]">
              <FiltersPanel filters={filters} setFilters={setFilters} resultCount={results.length} />
            </div>
          </aside>

          <div>
            <div className="mb-8 flex items-center justify-between gap-3">
              <p className="font-serif text-2xl">
                {results.length}{" "}
                <span style={{ color: "var(--ink-muted)" }}>
                  {tx(results.length > 1 ? "home_results_count_many" : "home_results_count_one")}
                </span>
              </p>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 lg:hidden"
                    style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" }}>
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span className="mono-label">{t.home_filters_button}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto"
                  style={{ backgroundColor: "var(--surface)", borderColor: "var(--line)" }}>
                  <SheetHeader>
                    <SheetTitle className="sr-only">{t.filters_title}</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FiltersPanel filters={filters} setFilters={setFilters} resultCount={results.length} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {results.length === 0 ? (
              <div
                className="rounded-lg border border-dashed py-24 text-center"
                style={{ borderColor: "var(--line)" }}
              >
                <p className="font-serif text-2xl">{t.home_empty_title}</p>
                <p className="mt-3 text-sm" style={{ color: "var(--ink-muted)" }}>
                  {t.home_empty_subtitle}
                </p>
                <button
                  className="mono-label mt-6 rounded-full border px-5 py-2.5 transition-opacity hover:opacity-70"
                  style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                  onClick={() => setFilters(defaultFilters())}
                >
                  {t.home_empty_reset}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((l) => <ListingCard key={l.id} listing={l} />)}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ── Footer ───────────────────────────── */}
      <footer className="border-t" style={{ borderColor: "var(--line)" }}>
        <div
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-8 sm:flex-row sm:items-center sm:px-10"
          style={{ color: "var(--ink-faint)" }}
        >
          <p className="mono-label">{tx("footer_rights", { year: new Date().getFullYear() })}</p>
          <p className="font-serif text-sm italic" style={{ color: "var(--ink-muted)" }}>
            {t.footer_tagline}
          </p>
        </div>
      </footer>
    </div>
  );
}
