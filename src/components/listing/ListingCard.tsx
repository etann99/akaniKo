import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { isLand, type Listing } from "@/data/listings";
import { formatPrice, formatLandSurface } from "@/lib/format";
import { PremiumBadge } from "./PremiumBadge";
import { t } from "@/lib/i18n";

export function ListingCard({ listing }: { listing: Listing }) {
  const land = isLand(listing.type);
  const badge = land
    ? listing.type === "terrain_agricole" ? t.card_badge_agricole : t.card_badge_terrain
    : listing.transaction === "location" ? t.card_badge_location : t.card_badge_vente;

  return (
    <Link to="/annonce/$id" params={{ id: listing.id }} className="group block">
      {/* Image */}
      <div
        className="card-img-wrap relative aspect-[4/3] overflow-hidden rounded-md border"
        style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}
      >
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className="card-img h-full w-full object-cover"
        />
        {listing.premium && (
          <div className="absolute left-3 top-3">
            <PremiumBadge />
          </div>
        )}
        <span
          className="mono-label absolute right-3 top-3 rounded-sm px-2 py-1"
          style={{
            backgroundColor: "color-mix(in oklab, var(--bg) 80%, transparent)",
            color: "var(--accent)",
            backdropFilter: "blur(8px)",
            border: "1px solid var(--line)",
            fontSize: "0.6rem",
          }}
        >
          {badge}
        </span>
      </div>

      {/* Infos */}
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3
            className="font-serif text-lg leading-snug group-hover:underline underline-offset-4 decoration-1"
            style={{ color: "var(--ink)" }}
          >
            {listing.title}
          </h3>
          <p
            className="mt-1 flex items-center gap-1 text-xs"
            style={{ color: "var(--ink-faint)" }}
          >
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{listing.neighborhood}, {listing.city}</span>
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-sm font-medium" style={{ color: "var(--ink)" }}>
            {formatPrice(listing.price, listing.transaction)}
          </div>
          <div className="mt-0.5 text-xs" style={{ color: "var(--ink-faint)" }}>
            {land
              ? formatLandSurface(listing.surface, listing.landUnit)
              : `${listing.surface} ${t.unit_sqm} · ${listing.rooms} ${t.card_rooms_short}`}
          </div>
        </div>
      </div>
    </Link>
  );
}
