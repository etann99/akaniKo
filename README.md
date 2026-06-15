# Akany Masöva

Portail immobilier Madagascar — version locale, sans dépendance Lovable.

## Stack

- **Vite** (SPA, pas de SSR)
- **React 19** + **TypeScript**
- **TanStack Router** (file-based routing)
- **Tailwind CSS v4**
- **shadcn/ui** (composants Radix UI)
- **sonner** (toasts)

## Lancer en local

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5173

## Build production

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── routes/          # Pages (file-based routing TanStack)
│   ├── __root.tsx   # Layout racine (Header commun + Outlet)
│   ├── index.tsx    # / — Accueil + filazana
│   ├── annonce.$id.tsx
│   ├── maminavina.tsx      # /maminavina — Estimation
│   ├── mpiandraikitra.tsx  # /mpiandraikitra — Agences
│   └── habaka-arakasa.tsx  # /habaka-arakasa — Espace pro
├── components/
│   ├── Header.tsx
│   ├── Logo.tsx
│   ├── listing/     # ListingCard, FiltersPanel, PremiumBadge
│   ├── detail/      # Gallery, ContactForm
│   └── ui/          # shadcn/ui components
├── data/listings.ts # Annonces statiques
├── lib/
│   ├── i18n.ts      # Dictionnaire malgache
│   ├── filters.ts   # Logique de filtrage
│   └── format.ts    # Formatage prix/surfaces
└── hooks/
```

## Différences avec la version Lovable

| Lovable | Local |
|---|---|
| `@lovable.dev/vite-tanstack-config` | `vite` standard |
| TanStack Start (SSR/Nitro/Cloudflare) | Vite SPA pur |
| `src/server.ts`, `src/start.ts` | supprimés |
| `lovable-error-reporting.ts` | supprimé |
| `head()` SSR dans les routes | supprimé (géré par `index.html`) |
| Header absent des pages secondaires | Header dans `__root.tsx` — présent partout |
