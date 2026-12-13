# Production integration contract

This front-end uses the supplied Supabase project URL and publishable key for the browser client and has an initial Supabase Auth sign-up/sign-in/password-reset flow. Marketplace data integration must wait until the current schema, policies, buckets, functions and environment configuration have been inspected. Do not create a replacement schema or overwrite existing integrations by assumption. Run `supabase/READ-ONLY-SCHEMA-INSPECTION.sql` in the Supabase SQL Editor to collect the inventory; it makes no changes.

## Required server-owned capabilities
- `auth`: sign-up, sign-in, sign-out, recovery, verified session and role membership.
- `businesses`: create/update profile, business type, category, public service areas, contacts, verification state and owner membership.
- `catalogue`: product/service CRUD, seller-supplied price/availability freshness, media associations and publication status.
- `media`: authenticated upload intent, upload completion, processing state, moderation state, thumbnail/poster and delivery URL.
- `discovery`: unified search, feed modes, canonical eligible records, cursor pagination and ranking/diversity.
- `engagement`: saves, follows, likes, recently viewed and reports.
- `requests`: create/review/submit, eligible-provider matching, provider responses/quotes, customer comparison, close/cancel.
- `ai`: grounded retrieval over eligible canonical records; typed Chichewa/English/code-switching; voice consent, transcription and editable transcript.
- `notifications`: in-app events, preferences and delivery status.
- `admin`: server-enforced permissions, moderation/verification actions with reasons, audit trail, taxonomy/location management.

## Current connection status
- Configured: project URL and publishable key in local `.env.local`.
- Wired: Supabase browser client and email/password Auth UI.
- Not yet verified from this build environment: live network handshake, email delivery/confirmation settings and successful sign-in.
- Not yet connected: marketplace database reads/writes, RLS-backed user/business records, Storage buckets, server-side authorization and production admin roles.

## Client integration rules
1. Never trust a client-supplied role, business ID, verification badge, publication status or media URL. The server derives and validates ownership and permissions.
2. Keep private residential addresses and exact home coordinates out of public business responses by default.
3. Search, feed, AI retrieval and request matching must share the same publication and privacy eligibility rules.
4. Do not fabricate stock, availability, pricing, reviews, ratings, verification or provider matches.
5. Use cursor pagination and stable IDs; do not duplicate feed records when fetching subsequent pages.
6. Keep media pending until processing and moderation gates complete. Orphaned uploads must not become discoverable.
7. Require a reason for privileged moderation/verification actions and persist immutable audit events.
8. Keep voice recording optional, consent-based and separate from typed request submission; show and allow editing of transcripts before submission.

## Release boundaries
V1: responsive marketplace, profiles, catalogue, search, typed bilingual discovery, customer requests, grounded Find AI and moderation.
V1.x: scrollable media feed, photos/short videos, galleries, saved/follow features, feed moderation and voice-note flow after quality/privacy gates.
V2: improved ranking, reviews, advanced geographic discovery, analytics, promotions, expanded notifications and spoken responses.
V3: checkout, payments, orders, courier integration, delivery tracking and broader native mobile applications.

A persistent saved-product shortlist is supported as a discovery feature; it must not be represented as payment checkout.
