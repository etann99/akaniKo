import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft, MapPin, Maximize2, BedDouble, Bath,
  Home as HomeIcon, Check, Landmark, FileCheck2,
} from "lucide-react";
import { Gallery } from "@/components/detail/Gallery";
import { ContactForm } from "@/components/detail/ContactForm";
import { PremiumBadge } from "@/components/listing/PremiumBadge";
import { ListingCard } from "@/components/listing/ListingCard";
import { Separator } from "@/components/ui/separator";
import { LISTINGS, getListingById, isLand, type PropertyType } from "@/data/listings";
import { formatPrice, formatLandSurface } from "@/lib/format";
import { t, tx, type TKey } from "@/lib/i18n";

const FEATURE_KEYS: Record<string, TKey> = {
  "Vue mer": "feat_vue_mer", "Titre foncier": "feat_titre_foncier",
  "Clôturé": "feat_cloture", "Puits": "feat_puits", "Piscine": "feat_piscine",
  "Jardin": "feat_jardin", "Terrasse": "feat_terrasse", "Parking": "feat_parking",
  "Meublé": "feat_meuble", "Climatisation": "feat_climatisation",
};

const typeLabel = (v: PropertyType) => t[`type_${v}` as TKey] as string;

export const Route = createFileRoute("/annonce/$id")({
  loader: ({ params }) => {
    const listing = getListingById(params.id);
    if (!listing) throw notFound();
    return { listing };
  },
  component: ListingDetail,
});

function ListingDetail() {
  const { listing } = Route.useLoaderData();
  const land = isLand(listing.type);
  const similar = LISTINGS.filter(
    (l) => l.id !== listing.id && (l.city === listing.city || l.type === listing.type)
  ).slice(0, 3);

  const specs = land
    ? [
        { icon: Maximize2, label: t.detail_specs_surface, value: formatLandSurface(listing.surface, listing.landUnit) },
        { icon: FileCheck2, label: t.detail_specs_titre_foncier, value: listing.features.includes("Titre foncier") ? t.detail_specs_yes : t.detail_specs_none },
        { icon: Landmark, label: t.detail_specs_cloture, value: listing.features.includes("Clôturé") ? t.detail_specs_yes : t.detail_specs_none },
        { icon: HomeIcon, label: t.detail_specs_type, value: typeLabel(listing.type as PropertyType) },
      ]
    : [
        { icon: Maximize2, label: t.detail_specs_surface, value: `${listing.surface} ${t.unit_sqm}` },
        { icon: HomeIcon, label: t.detail_specs_rooms, value: listing.rooms },
        { icon: BedDouble, label: t.detail_specs_bedrooms, value: listing.bedrooms || t.detail_specs_none },
        { icon: Bath, label: t.detail_specs_bathrooms, value: listing.bathrooms },
      ];

  const pricePerSqm = listing.transaction === "vente" && !land && listing.surface > 0
    ? Math.round(listing.price / listing.surface) : null;

  return (
    <div className="page-enter min-h-screen">
      {/* Fil d'Ariane */}
      <div className="mx-auto max-w-7xl px-6 pt-8 sm:px-10">
        <Link
          to="/"
          className="mono-label inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--ink-faint)", fontSize: "0.65rem" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.detail_back}
        </Link>
      </div>

      <main className="mx-auto max-w-7xl px-6 pb-24 pt-6 sm:px-10">
        <Gallery images={listing.images} title={listing.title} />

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_340px]">
          {/* Colonne principale */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="mono-label rounded-sm border px-2 py-1"
                style={{ borderColor: "var(--line)", color: "var(--ink-faint)", fontSize: "0.6rem" }}
              >
                {listing.transaction === "location" ? t.card_badge_location : t.card_badge_vente}
              </span>
              <span
                className="mono-label rounded-sm border px-2 py-1"
                style={{ borderColor: "var(--line)", color: "var(--ink-faint)", fontSize: "0.6rem" }}
              >
                {typeLabel(listing.type as PropertyType)}
              </span>
              {listing.premium && <PremiumBadge />}
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              {listing.title}
            </h1>

            <p className="mt-2.5 flex items-center gap-1.5 text-sm" style={{ color: "var(--ink-muted)" }}>
              <MapPin className="h-3.5 w-3.5" />
              {listing.neighborhood}, {listing.city}
            </p>

            <div className="mt-7 flex flex-wrap items-baseline gap-3">
              <div className="font-serif text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
                {formatPrice(listing.price, listing.transaction)}
              </div>
              {pricePerSqm && (
                <span className="text-sm" style={{ color: "var(--ink-faint)" }}>
                  ({pricePerSqm.toLocaleString("fr-FR")} {t.detail_price_per_sqm_suffix})
                </span>
              )}
            </div>

            <Separator className="my-10" style={{ backgroundColor: "var(--line)" }} />

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.map((s) => (
                <div
                  key={s.label}
                  className="rounded-md border p-5"
                  style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}
                >
                  <s.icon className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <div className="mono-label mt-3" style={{ color: "var(--ink-faint)", fontSize: "0.6rem" }}>
                    {s.label}
                  </div>
                  <div className="mt-1.5 font-serif text-xl">{s.value}</div>
                </div>
              ))}
            </div>

            <Separator className="my-10" style={{ backgroundColor: "var(--line)" }} />

            <h2 className="font-serif text-2xl">{t.detail_section_description}</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
              {listing.description}
            </p>

            {listing.features.length > 0 && (
              <>
                <Separator className="my-10" style={{ backgroundColor: "var(--line)" }} />
                <h2 className="font-serif text-2xl">{t.detail_section_features}</h2>
                <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {listing.features.map((f: string) => {
                    const key = FEATURE_KEYS[f];
                    const label = key ? (t[key] as string) : f;
                    return (
                      <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "var(--ink-muted)" }}>
                        <span
                          className="grid h-5 w-5 shrink-0 place-items-center rounded-full border"
                          style={{ borderColor: "var(--accent)", backgroundColor: "rgba(59,130,246,0.1)" }}
                        >
                          <Check className="h-3 w-3" style={{ color: "var(--accent)" }} />
                        </span>
                        {label}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>

          {/* Formulaire contact */}
          <aside>
            <div className="sticky top-[73px]">
              <div className="rounded-md border p-7" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}>
                <p className="mono-label" style={{ color: "var(--accent)", fontSize: "0.6rem" }}>
                  {t.detail_contact_label}
                </p>
                <p className="mt-2.5 font-serif text-2xl">{listing.contact.agent}</p>
                <p className="text-sm" style={{ color: "var(--ink-muted)" }}>
                  {listing.contact.agency}
                </p>
                <Separator className="my-5" style={{ backgroundColor: "var(--line)" }} />
                <ContactForm listingTitle={listing.title} agent={listing.contact.agent} />
              </div>
            </div>
          </aside>
        </div>

        {/* Similaires */}
        {similar.length > 0 && (
          <section className="mt-24">
            <h2 className="font-serif text-3xl">{t.detail_section_similar}</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((l) => <ListingCard key={l.id} listing={l} />)}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
