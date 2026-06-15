import { LISTINGS, type Listing, type PropertyType, type Transaction, isLand } from "@/data/listings";

export type Filters = {
  query: string;
  transaction: Transaction | "all";
  types: PropertyType[];
  priceMin: number;
  priceMax: number;
  surfaceMin: number;
  surfaceMax: number;
  rooms: number | null; // null = any, 5 = 5+
  features: string[];
  premiumOnly: boolean;
};

export const PRICE_BOUNDS = {
  vente: { min: 0, max: 5_000_000_000 },
  location: { min: 0, max: 15_000_000 },
  all: { min: 0, max: 5_000_000_000 },
};

export const SURFACE_BOUNDS = { min: 0, max: 2500 };

export const defaultFilters = (): Filters => ({
  query: "",
  transaction: "all",
  types: [],
  priceMin: PRICE_BOUNDS.all.min,
  priceMax: PRICE_BOUNDS.all.max,
  surfaceMin: SURFACE_BOUNDS.min,
  surfaceMax: SURFACE_BOUNDS.max,
  rooms: null,
  features: [],
  premiumOnly: false,
});

export function applyFilters(listings: Listing[], f: Filters): Listing[] {
  const q = f.query.trim().toLowerCase();
  return listings.filter((l) => {
    if (f.transaction !== "all" && l.transaction !== f.transaction) return false;
    if (f.types.length && !f.types.includes(l.type)) return false;
    if (l.price < f.priceMin || l.price > f.priceMax) return false;
    // surface : terrains agricoles en ha, on les convertit pour comparaison
    const surfM2 = l.landUnit === "ha" ? l.surface * 10000 : l.surface;
    if (surfM2 < f.surfaceMin || surfM2 > f.surfaceMax) return false;
    if (f.rooms !== null && !isLand(l.type)) {
      if (f.rooms === 5 ? l.rooms < 5 : l.rooms !== f.rooms) return false;
    }
    if (f.features.length && !f.features.every((feat) => l.features.includes(feat)))
      return false;
    if (f.premiumOnly && !l.premium) return false;
    if (q) {
      const hay = `${l.title} ${l.city} ${l.neighborhood} ${l.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: "appartement", label: "Appartement" },
  { value: "maison", label: "Maison" },
  { value: "studio", label: "Studio" },
  { value: "villa", label: "Villa" },
  { value: "bungalow", label: "Bungalow" },
  { value: "terrain", label: "Terrain" },
  { value: "terrain_agricole", label: "Terrain agricole" },
];

export const PROPERTY_TYPE_LABELS = PROPERTY_TYPES.reduce(
  (acc, t) => {
    acc[t.value] = t.label;
    return acc;
  },
  {} as Record<PropertyType, string>,
);

export { LISTINGS };
