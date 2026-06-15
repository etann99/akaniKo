import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { t, tx } from "@/lib/i18n";

export const Route = createFileRoute("/mpiandraikitra")({ component: AgenciesPage });

const AGENCIES = [
  { name: "Antsika Immo", city: "Antananarivo", listings: 42, phone: "+261 34 12 345 67", email: "contact@antsika-immo.mg" },
  { name: "Soavadia Real Estate", city: "Nosy Be", listings: 18, phone: "+261 32 05 678 90", email: "hello@soavadia.mg" },
  { name: "Tanà Patrimoine", city: "Antananarivo", listings: 27, phone: "+261 33 11 222 33", email: "info@tana-patrimoine.mg" },
  { name: "Côte Est Habitat", city: "Toamasina", listings: 15, phone: "+261 34 78 901 23", email: "contact@coteest.mg" },
  { name: "Boeny Agence", city: "Mahajanga", listings: 12, phone: "+261 32 44 556 67", email: "agence@boeny.mg" },
  { name: "Diego Properties", city: "Diego-Suarez", listings: 9, phone: "+261 33 88 999 11", email: "hello@diegoproperties.mg" },
];

function AgenciesPage() {
  return (
    <PageShell wide>
      <PageHeader
        kicker={t.agencies_kicker}
        h1={t.agencies_h1}
        subtitle={t.agencies_subtitle}
      />

      <div
        className="grid gap-px sm:grid-cols-2 lg:grid-cols-3"
        style={{ backgroundColor: "var(--line)" }}
      >
        {AGENCIES.map((a) => (
          <article
            key={a.name}
            className="flex flex-col gap-5 p-8 transition-all"
            style={{ backgroundColor: "var(--surface)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--surface-2)";
              (e.currentTarget as HTMLElement).style.boxShadow = "inset 0 0 0 1px var(--line-bright)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "var(--surface)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <div>
              <h2 className="font-serif text-2xl" style={{ color: "var(--ink)" }}>
                {a.name}
              </h2>
              <p className="mono-label mt-2" style={{ color: "var(--accent)", fontSize: "0.65rem" }}>
                {a.city} · {tx("agencies_listings_count", { n: a.listings })}
              </p>
            </div>
            <div className="mt-auto space-y-1 text-sm" style={{ color: "var(--ink-muted)" }}>
              <p>{a.phone}</p>
              <p>{a.email}</p>
            </div>
            <a
              href={`mailto:${a.email}`}
              className="mono-label inline-block underline-offset-4 hover:underline transition-colors"
              style={{ color: "var(--accent)", fontSize: "0.65rem" }}
            >
              {t.agencies_contact} →
            </a>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
