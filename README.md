# StudioOS multi-tenant booking + CRM + finance

This repository contains a Next.js (App Router) blueprint for a white-label, multi-tenant booking/CRM/light-ERP platform for photography studios. Key features:

- Multi-tenant studios with per-tenant branding tokens
- Public booking wizard (service → schedule → details → review)
- Admin console for bookings, invoices, payments, finance (GL, P&L, Balance Sheet)
- Prisma schema for all core entities
- Tailwind CSS token setup for white-label theming
- PWA-ready manifest

## Directory structure
```
app/
  (marketing)/
    page.tsx
    pricing/page.tsx
    features/page.tsx
    contact/page.tsx
  (booking)/[studioSlug]/
    layout.tsx
    page.tsx
    book/
      page.tsx
      schedule/page.tsx
      details/page.tsx
      review/page.tsx
  (studio-admin)/[studioSlug]/admin/
    layout.tsx
    invoices/page.tsx
    finance/
      gl/page.tsx
      reports/page.tsx
    settings/brand/page.tsx
  api/
    bookings/route.ts
    invoices/route.ts
    payments/route.ts
    studios/[studioSlug]/theme/route.ts
  manifest.json
components/
lib/
prisma/
  schema.prisma
```

## Getting started
1. Install dependencies and Prisma client.
2. Set `DATABASE_URL` for PostgreSQL.
3. Run `prisma migrate dev` to generate tables.
4. Start Next.js: `npm run dev`.

## Theming tokens
Tailwind is configured to read CSS variables so every studio can inject its palette, fonts, and radius via layout components.

## Finance flows
Invoices and payments create journal entries to keep the general ledger balanced. The finance reports pull from journal lines to show P&L and Balance Sheet snapshots.
