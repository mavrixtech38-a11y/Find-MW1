# Find MW — Front-end coverage and implementation boundary

This release is a substantially expanded, runnable front-end prototype. It is designed to exercise the customer, provider and administrator journeys against local demonstration data. It is **not** a production-connected marketplace and does not claim that live services are operating.

## Customer experience — implemented in the client
- Responsive customer shell with Home, Explore, Find AI, Saved and Account navigation.
- Official Find MW logo in the shared application header and browser icon.
- National location selector, business/product/service search, category browsing, provider-type filtering, sorting and empty states.
- Business profile and listing detail layouts, saved provider/product shortlist interaction, follow and like controls, report action.
- Discover feed tabs: For You, Following, Nearby and New. The tabs use local sample records; ranking and locality are not live.
- Vertical short-form discovery stream with uploaded local demo videos and sample visual cards; native video controls are available for selected local video files.
- Customer profile editor, profile photo selection, display name, language preference control and notification preference toggle.
- Find AI conversation interface with Chichewa/English/mixed-language prompts, typed fallback, consent gate and request handoff. Responses are scripted demo guidance, not a connected model.
- Customer request form, review and locally saved request drafts; request privacy note and public-area-only location model.
- Light, dark and pink customer themes; local preferences and saved activity persist in browser storage.

## Business/provider experience — implemented in the client
- Separate business workspace with overview and navigation for profile, listings, requests, media, team/access and settings.
- Onboarding for storefront, home-based, online seller, mobile, independent service provider and hybrid business models.
- Business profile editor entry point, logo/profile photo and cover image selection, public service-area field and private-address warning.
- Product/service listing draft creation, optional price and description fields, locally persisted drafts.
- Media library with image/video file selection, local previews, attachment target selection, remove action and local vertical-feed inclusion for uploaded videos.
- Request inbox, team access, analytics/settings and notification surfaces are represented as workspace modules; real matched requests, invitations and live analytics require backend integration.

## Administrator experience — implemented in the client
- Separate administration workspace and navigation for overview, business review, verification, reports/moderation, categories/locations, language review, audit log and platform settings.
- Sample moderation/review queue interactions to demonstrate review and resolve flows.
- Clear warning that this client view does not grant admin privileges. Every privileged operation must be enforced on the server and audited.

## Important local-demo constraints
- All supplied business records are synthetic examples. Do not treat names, images, ratings, prices, locations or verification labels in demo data as real marketplace records.
- User-selected images/videos are stored as browser-local data URLs. The local preview limits each selected file to 1.2 MB to reduce browser storage failures. This is not a substitute for object storage.
- Local data belongs to one browser/device and can be cleared by the user. It is not shared across customers, businesses or administrators.
- Feed tabs are UI states over sample data, not a recommendation engine. No production pagination, eligibility checks or ranking service is connected.
- Find AI is a scripted interface. It does not transcribe voice, call an LLM, query marketplace records or return provider matches.
- Requests and listings are saved locally as drafts; no business is notified and no quote is delivered.
- Administrator actions affect only the sample queue in the current browser. No real business/content is approved, suspended, removed or verified.

## Backend work required before a live launch
1. Supabase Auth, account recovery, role membership and secure session handling.
2. PostgreSQL schema integration and row-level security for customers, businesses, listings, media, follows, saves, requests, quotes, notifications, reports and audit events. Existing database structures must be inspected before any schema change.
3. Server-authorized media upload sessions, private storage, MIME/size/duration validation, malware checks, thumbnails/posters, transcoding, moderation state and signed/public delivery URLs.
4. Canonical discovery/search services with publication and privacy eligibility, cursor pagination, ranking/diversity and consistent source records for Explore, feed, Find AI and request matching.
5. Grounded Find AI orchestration for Chichewa, English and code-switching; voice capture/transcription with editable transcript, consent and privacy/quality gates.
6. Request matching, provider notification, quote/response workflow, customer comparison, closure/cancellation and notification preferences.
7. Protected administrator APIs, permission checks, verification evidence review, moderation reasons, immutable audit trail, category/location management and analytics.
8. Automated unit, integration, accessibility, security, upload, low-bandwidth, offline/retry and end-to-end tests; production deployment and monitoring.

## Product boundaries retained from master specification v2.0
- Discovery and connection are the initial product focus. Payments, checkout, delivery dispatch/tracking and full social networking are not included here.
- A saved product shortlist is distinct from a transactional cart or checkout.
- Home-based providers expose a public locality/service area, not a private residential street address or exact coordinates.
- Registration is not verification. Verification labels must only come from authoritative server records.
- Voice features must not be represented as live until the speech service, consent, editable transcript and quality/privacy gates are implemented.

## Run locally
1. Use Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Next.js.
4. Run `npm run build` before deployment.

The included `.env.example` documents integration placeholders. No live Supabase credentials are included.
