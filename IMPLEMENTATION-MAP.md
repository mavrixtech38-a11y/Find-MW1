# Find MW implementation map — frontend v0.2

Authority: `Find_MW_Consolidated_Project_Documentation_v2.0`, dated 13 December 2026, read together with founder-approved conversation changes. Where older document wording conflicts with a later founder-approved product decision, the later decision is recorded below for design intent; schema/API changes still require review.

## Founder decisions applied
- Discovery-first marketplace; not a static directory or a general social network.
- Mobile-first, national access across Malawi; manual locality selection must work without GPS.
- Customer bottom navigation: Home, Explore, Find AI, Saved, Account.
- Find AI is the prominent central action. Customer requests can begin through Find AI or contextual provider/listing actions.
- Standard customer theme uses soft cool-grey background, white surfaces, charcoal text and green accent; red is removed from the app UI.
- Pink theme uses pink as the primary accent with roughly 40% pink visual presence and 60% neutral surfaces; dark mode has its own complete palette.
- Saved products/businesses form a persistent shortlist, not a checkout/payment cart. No V1 checkout, payment, dispatch or delivery tracking.
- Three distinct experiences: customer, business and protected administrator.
- Direct customer-to-business chat is deferred; Find AI conversation and structured request/response flow are the V1 interaction paths.
- All demo content must be visibly illustrative and must never imply verified/live providers.

## Frontend screen map

### Customer
| Screen | Route/state | Implemented in prototype | Production dependency still needed |
|---|---|---|---|
| Discover home | `discover` | Hero, universal search, location selector, Find AI entry, category shortcuts, feed cards, showcase panel, business CTA | Real feed API, ranking, approved brand logo asset, real licensed/provider media |
| Explore/search | `results` | Search input, category/type filters, sort, no-results state, provider cards | Canonical server search, Chichewa synonyms, pagination, location/radius filters |
| Categories | `categories` | Category grid and navigation | Authoritative category taxonomy and translations |
| Business profile | `business` | Profile, public locality, demo warning, showcase items, save and request actions | Real profile/listing records, approved contact channels, publication and verification states |
| Listing detail | `listing` | Detail placeholder, shortlist action, request action | Real listing fields, price semantics, stock freshness, media |
| Find AI | `ai` | Conversation layout, English/Chichewa/mixed examples, typed composer, consent notice, voice-state preview, request handoff | Server-side model orchestration, grounded retrieval, Chichewa evaluations, speech-to-text, transcript correction, voice privacy controls |
| Request creation/review | `requests` | Need, category, locality, optional budget, review and local draft state | Authenticated request API, eligible-provider matching, notification and response workflow |
| Saved | `saved` | Saved provider cards and empty state; local persistence | Supabase favourites/shortlist persistence across devices and listing-level entities |
| Account/auth | `auth` | Sign-in/register/recovery entry states | Supabase Auth, secure sessions, validation, account settings, interests, notification preferences |

### Business workspace
- Overview: profile completion, listing and request placeholders.
- Guided onboarding: storefront, home-based, online, mobile, service provider and hybrid; business details; category; public operating area; public preview.
- Business profile: profile preview/edit entry and location privacy explanation.
- Listings: draft creation shell with title and optional price.
- Requests: inbox empty state.
- Media: upload entry and validation/moderation explanation.
- Team & access: scoped team invitation entry.
- Settings: business settings entry.

Production dependencies: authenticated business membership, scoped permissions, server validation, full CRUD, secure media pipeline, moderation, request matching, notifications and team access controls.

### Administrator workspace
- Overview and modules for business review, verification, reports/moderation, categories/locations, language review, audit log and platform settings.
- The preview explicitly grants no admin privileges. Production access must be enforced by server-side authorization and RLS, not UI visibility.

Production dependencies: admin role matrix, MFA, moderation/report APIs, evidence access controls, audit trails, reviewer-specific least privilege and protected operations.

## Interaction and trust rules
- Demo business names/images are prototype fixtures only. Do not use them as launch content.
- No fabricated ratings, popularity, availability, opening hours, stock or provider contact details.
- No private residential address or exact coordinates in public profile data.
- Find AI must never create provider facts; results must be canonical eligible records and must be revalidated server-side.
- Voice processing requires explicit consent, visible recording state, transcript review/correction and transient raw-audio handling by default.
- Customer request review must disclose the information shared with matched providers; request submission must be explicit.
- High-impact business/admin actions require confirmation, permission checks and audit records.
- Buttons that currently show a prototype notice are intentionally not presented as connected production actions.

## QA review record
1. **Product-scope pass:** compared primary navigation, discovery, request flow and release boundaries against PRD/SRS/WFP v2.0.
2. **UX coverage pass:** checked customer, business and admin screen inventories against UXD/WFP sections.
3. **Trust/privacy pass:** checked demo labelling, address privacy, verification semantics, AI grounding and voice consent boundaries.
4. **Interaction pass:** checked local search/filter/save/theme/request-preview/navigation interactions and documented non-connected controls.
5. **Responsive/accessibility pass:** added narrow-screen breakpoints, keyboard-operable cards, visible focus styles, labels/ARIA names and reduced-motion CSS. This is a code review, not device/browser certification.
6. **Packaging pass:** ZIP archive integrity verified.
7. **Build verification:** not completed. Dependency installation timed out in this environment, so Next.js production compilation and runtime browser QA remain unverified.

## Explicitly not production-ready
- Supabase project credentials/schema have not been inspected or modified. No migration was generated or applied.
- No Supabase Auth, RLS policies, database queries, storage buckets or real API endpoints are connected.
- OpenAI, speech-to-text, text-to-speech, maps/geocoding, push/email notifications and moderation services are not connected.
- The AI and voice UI is a prototype; it does not actually call a model or record/transcribe audio.
- Admin screens are visual shells and do not grant permissions.
- No automated tests, security tests, Lighthouse run, device matrix, or Vercel deployment verification has been completed.

## Next engineering gates
1. Inspect the existing Supabase schema and policies read-only; reconcile against DBD v2.0 before proposing migrations.
2. Confirm GitHub repository access and commit the source to a dedicated feature branch; no repository is currently confirmed accessible from the integration.
3. Implement and test Auth, profiles, business memberships and RLS before wiring protected screens.
4. Connect canonical businesses/categories/listings/search and real media records.
5. Implement request creation, provider eligibility, response/quote workflow and notifications.
6. Implement Find AI server-side with structured validation and retrieval over canonical records; run native-speaker Chichewa evaluation.
7. Implement voice-note processing only after consent, retention and provider quality gates pass.
8. Complete admin permissions, moderation and audit trail.
9. Run automated tests, accessibility checks, responsive device checks, security tests and production build before deployment.
