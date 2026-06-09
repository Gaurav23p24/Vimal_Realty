# Implementation Plan — Phase 1

## What We Are Building

A monorepo with a Next.js 14 frontend and a NestJS backend. Three pages: Home, Properties, About Us. Properties page fetches live data from the API. Everything else is static.

---

## Monorepo Setup

Initialize a Turborepo monorepo.

```
/
├── apps/
│   ├── web/          # Next.js 14 (App Router), TypeScript, Tailwind
│   └── api/          # NestJS, TypeScript
├── packages/
│   └── types/        # Shared TypeScript interfaces only
├── turbo.json
└── package.json
```

Root `package.json` uses `npm workspaces`. Turborepo handles build pipeline.

`turbo.json` pipeline:
- `build` depends on upstream `build`
- `dev` runs all apps in parallel

---

## Shared Types — `packages/types`

Create one file: `index.ts`

```ts
export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: 'office' | 'retail' | 'industrial' | 'mixed-use';
  sqft: number;
  available: boolean;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
  };
  error?: string;
}
```

This is the contract between frontend and backend. Both apps import from `@repo/types`.

---

## Backend — `apps/api`

**Stack:** NestJS, TypeScript strict, runs on port 4000.

### Bootstrap
- `main.ts` — sets global prefix `/api/v1`, enables CORS for the frontend origin, validates env vars on boot.
- `app.module.ts` — imports `PropertiesModule` and `HealthModule`.

### Environment
```
PORT=4000
FRONTEND_URL=http://localhost:3000
```
Validate with `@nestjs/config` + Joi or class-validator. App must throw at startup if required vars are missing.

### Modules to create

**`HealthModule`**
- `GET /api/v1/health` → returns `{ status: 'ok' }`
- Purpose: confirm the API is reachable.

**`PropertiesModule`**
- `GET /api/v1/properties` → returns `ApiResponse<Property[]>`
- Data is an in-memory array of 6–8 seeded properties. No database.
- Use a `PropertiesService` that holds the seed data and returns it.
- `PropertiesController` calls the service, wraps result in `ApiResponse`.

### Seed data shape (example)
```ts
{
  id: '1',
  title: '400 Market Street Office Tower',
  location: 'Charlotte, NC',
  price: 4200000,
  type: 'office',
  sqft: 12400,
  available: true,
}
```
Include a realistic mix of types and availability statuses.

---

## Frontend — `apps/web`

**Stack:** Next.js 14 App Router, TypeScript strict, Tailwind CSS, runs on port 3000.

### Environment
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Directory structure
```
app/
├── layout.tsx          # Root layout: font, Navbar, Footer
├── page.tsx            # Home
├── properties/
│   └── page.tsx        # Properties listing
├── about-us/
│   └── page.tsx        # About Us
components/
├── Navbar.tsx
├── Footer.tsx
└── PropertyCard.tsx
lib/
└── api.ts              # Fetch wrapper — all API calls go here
```

### `lib/api.ts`

Single function `getProperties()` that fetches from `NEXT_PUBLIC_API_URL/api/v1/properties` and returns `Property[]`. Throws on non-200. This is the only place API URLs are constructed.

### Pages

**Home (`/`)**
Server Component. No data fetching on this page.  
Sections:
1. Hero — headline, subheadline, CTA button linking to `/properties`
2. Brief value proposition — 3 short points (e.g. "Verified Listings", "Commercial Expertise", "Market Data")
3. Teaser row — static text pointing users to browse properties

**Properties (`/properties`)**
Server Component. Calls `getProperties()` at render time.  
Layout:
- Page heading
- Filter bar (static UI only — no filter logic yet, renders as visual placeholder)
- Grid of `PropertyCard` components (2 cols mobile, 3 cols desktop)

`PropertyCard` receives a single `Property` and displays: title, location, type badge, sqft, price, availability indicator.

**About Us (`/about-us`)**  
Server Component. No data fetching.  
Sections:
1. Company statement — who we are, what we do
2. Three focus areas (e.g. Office, Retail, Industrial)
3. Contact prompt with email or contact CTA

### Shared Components

**`Navbar`**  
Logo left, links right: Home, Properties, About Us. Active link highlighted. Mobile: hamburger menu with a simple toggled list.

**`Footer`**  
Company name, nav links, copyright year.

**`PropertyCard`**  
Props: `property: Property`. Renders card with all fields. Price formatted as USD. Type displayed as a colored badge. Available/unavailable as a small status dot.

---

## Dev Commands

From the repo root:
```bash
npm install          # install all workspaces
npm run dev          # starts api on :4000, web on :3000 concurrently
npm run build        # builds both apps
npm run typecheck    # tsc --noEmit across all workspaces
```

---

## Order of Implementation

1. Scaffold monorepo root (`package.json`, `turbo.json`, workspace config)
2. Create `packages/types` with shared interfaces
3. Scaffold NestJS app — `HealthModule` first, confirm API boots and `/health` responds
4. Add `PropertiesModule` with seed data, confirm `GET /api/v1/properties` returns correct shape
5. Scaffold Next.js app — confirm it boots and root route renders
6. Build `Navbar` and `Footer`, wire into root `layout.tsx`
7. Build `Home` page
8. Build `PropertyCard`, then `Properties` page with live API fetch
9. Build `About Us` page
10. Run `typecheck` across the full monorepo — fix all errors
11. Verify: single `npm run dev` from root boots both apps correctly

---

## Out of Scope for Phase 1

- Authentication
- Database (Postgres, Prisma, or otherwise)
- Search or filter logic
- Property detail pages
- Image uploads or media storage
- Deployment configuration
- Testing setup

These are Phase 2+ concerns. Do not add them now.