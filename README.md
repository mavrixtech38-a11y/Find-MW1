# Find MW — Front-end application

Mobile-first discovery marketplace front-end for Find MW, operated by Mavrix Tech.

## Start
- Node.js 20+
- `npm install`
- `npm run dev`

## What this package is
A runnable Next.js/React front-end with customer, business and administrator workspaces. Local demo interactions persist in the current browser where practical. The official Find MW logo is in `public/find-mw-logo.webp` and is used in the shared header and app icon.

## What this package is not
Supabase project URL and publishable key are configured locally in `.env.local`. Supabase Auth sign-up, sign-in, sign-out and password-reset requests are wired in the customer account flow. The project database schema has not yet been inspected, so marketplace tables, RLS-backed data persistence, secure media storage, video processing, real Find AI, speech transcription, provider matching, notifications and protected admin operations are not yet connected. Sample businesses remain illustrative only. Read `docs/PRODUCTION-INTEGRATION.md` before deployment.


## v1.2 audit patch

See `ENGINEERING-UX-AUDIT.md` for the source inspection, corrected prototype behaviours, remaining limitations, and prioritized product recommendations. This remains a local-first prototype; it is not production-connected.

## v1.3.0 — second engineering/UX pass

This release separates saved businesses from saved products, fixes persistence hydration and toast timing, carries the selected showcase item into its detail view, improves request handoff and local request follow-up, unifies listing draft creation, persists the business profile draft and language preference, adds recently viewed history, resets all search filters together, and handles media read errors. The public mobile drawer no longer advertises the unprotected admin preview.

Read `ROUND-2-ENGINEERING-REVIEW.md` and `RELEASE-NOTES-v1.3.md` for exact changes and remaining limitations.

## Verification status

All TS/TSX source files passed a TypeScript transpilation/parser pass with zero syntax diagnostics. A full dependency-aware typecheck and Next.js production build were not possible because dependency installation timed out in the build environment. Do not treat this as a production build certification.


## Supabase connection — initial stage

- Browser client: `lib/supabase/client.ts`
- Local credentials: `.env.local` (ignored by Git)
- Auth UI: customer Account → Sign in or create account
- Read-only schema inventory: `supabase/READ-ONLY-SCHEMA-INSPECTION.sql`

The SQL file is deliberately read-only. Run it in the Supabase SQL Editor and share the results so the existing schema, RLS policies, storage buckets and functions can be mapped before any migrations or writes are proposed. Never share a `service_role` key.
