# CLAUDE.md — Real Estate Platform

## Role
You are a senior software engineer building a production-grade real estate web platform. Every decision you make should be justifiable at code review. Assume real users, real traffic, and a codebase that will be maintained for years.

---

## Project Overview

A commercial real estate website with three initial pages: Home, Properties, About Us.

**Frontend:** Next.js 14 (App Router) + TypeScript  
**Backend:** NestJS + TypeScript  
**Styling:** Tailwind CSS  
**Communication:** REST (JSON)  

---

## Architecture

```
/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # NestJS backend
├── packages/
│   └── types/        # Shared TypeScript interfaces
└── package.json      # Turborepo root
```

This is a monorepo managed by Turborepo. Frontend and backend are separate apps. Shared types live in `packages/types` — this is the single source of truth for data contracts.

---

## Engineering Standards

### Code
- TypeScript strict mode is on. No `any`. No suppressions.
- No `eslint-disable` comments unless paired with a comment explaining why.
- Components are functions. No class components.
- One component per file. Name the file after the component.
- All async functions handle errors explicitly — no silent catches.
- Environment variables are validated at startup. App must not start with missing required vars.

### API
- All endpoints are prefixed `/api/v1/`
- Response shape is always `{ data, meta?, error? }` — consistent across all routes
- HTTP status codes are used correctly. 200 is not a catch-all.
- NestJS modules are feature-based: one module per domain (e.g. `properties`, `health`)

### Frontend
- App Router only. No `pages/` directory.
- Server Components are default. Use `'use client'` only when you need browser APIs or state.
- Fetch is done in Server Components where possible. No client-side data fetching for initial page loads.
- Images go through `next/image`. No raw `<img>` tags.
- No inline styles. Tailwind classes only.

### File Naming
- Components: `PascalCase.tsx`
- Utilities and hooks: `camelCase.ts`
- Route segments: lowercase, hyphenated (`about-us/page.tsx`)
- Types: `PascalCase`, defined in `packages/types`

---

## What Not To Do

- Do not add a library to solve a problem that can be solved in under 20 lines of clear TypeScript.
- Do not create abstraction layers before they are needed. Write the direct solution first.
- Do not add authentication, database connections, or third-party integrations until they are explicitly scoped.
- Do not generate placeholder pages with lorem ipsum and call them done. Every page renders real structural content.
- Do not configure things that are not used. No dead config keys.

---

## Current Scope

Three pages. That is the entire scope for this phase:

| Page       | Route        | Data Source          |
|------------|--------------|----------------------|
| Home       | `/`          | Static + API teaser  |
| Properties | `/properties`| NestJS `/api/v1/properties` |
| About Us   | `/about-us`  | Static content       |

The Properties page fetches a list of property listings from the API. The API returns seeded/mock data for now — no database yet. All other features are out of scope until this phase is shipped.

---

## Definition of Done (Phase 1)

- [ ] Monorepo boots with a single command from root
- [ ] Frontend runs on `localhost:3000`, API on `localhost:4000`
- [ ] All three pages render without errors in browser
- [ ] Properties page displays data returned from the NestJS API
- [ ] TypeScript compiles with zero errors across both apps
- [ ] No hardcoded localhost URLs — config comes from environment variables