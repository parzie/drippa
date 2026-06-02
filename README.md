# Drippa

Fashion e-commerce store, built to later evolve into a social platform for sharing outfits.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 |
| Database / Auth | Supabase |
| Payments | Stripe (USD) · Wompi (COP) |
| State | Zustand |
| i18n | next-intl (EN / ES) |
| Hosting | Vercel |

## Project structure

```
src/
  app/
    [locale]/
      (store)/        # Product listing, cart, checkout
      (admin)/        # Product and order management
      (auth)/         # Login, register, forgot password
    actions/          # Server actions (auth, checkout)
  components/
    store/            # Navbar, ProductCard, CartView, …
    auth/             # AuthForm
    ui/               # Shared primitives
  lib/
    supabase/         # Client, server, storage helpers
    stripe/           # Payment intent helpers (planned)
    wompi/            # COP payment helpers (planned)
  i18n/
    messages/         # en.json, es.json
  store/              # Zustand cart store
  types/              # database.ts and shared types
supabase/
  schema.sql          # Database schema
```

## Getting started

```bash
pnpm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Locales

Routes are prefixed with the locale: `/en/products`, `/es/products`.  
Supported: `en` (default) and `es`.

## Roadmap

- [x] Product catalog
- [x] Cart (Zustand, currency-aware display)
- [x] Auth (login / register / forgot password)
- [ ] Checkout — Stripe (USD) + Wompi (COP)
- [ ] Admin panel — product and order management
- [ ] Social features — outfit sharing, follows, likes
