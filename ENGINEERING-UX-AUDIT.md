# Find MW v1.1 — Engineering & UX audit

Audit target: `find-mw-frontend-v1.1.zip` (source snapshot supplied in this conversation)
Audit type: static source inspection and targeted local-preview corrections. This is not a production security review or a browser/device QA sign-off.

## Executive assessment

The visual direction is a useful starting point: clear brand presence, soft cool-grey surfaces, green accents, mobile-first navigation, a distinct Find AI entry point, and separate customer/business/admin workspace concepts. The current build is nevertheless a **local interaction prototype**, not a functioning marketplace. Its largest product risk is that several screens resemble real workflows while their actions only update browser state or show a toast.

The next release should prioritise truthful interaction, predictable navigation, a coherent data model and accessibility before adding more decorative features.

## Findings — confirmed in source

### Critical product / trust gaps

1. **Admin area is discoverable from the public mobile menu.** It is a local preview, but the navigation presents an Administrator area without sign-in or role gating. Keep it visibly marked as a non-production preview or remove it from customer navigation until protected server-side roles exist. Hiding a link is not security; the eventual routes and APIs must enforce roles.
2. **Authentication is a dead-end mock.** Email/phone and password inputs are not state-bound or submitted. Sign-in, registration and recovery only display notices. Do not present these as usable account actions.
3. **Find AI is scripted.** It appends one canned response, has no language detection, no structured intent extraction, no canonical search, and no provider grounding. The UI correctly discloses this, but should not imply a live assistant.
4. **Voice note is not recorded or transcribed.** The original button changed a recording flag and showed a fake transcript-preview state. The patch now tells users voice recording is not available rather than simulating a successful recording. Real voice needs permission handling, recording lifecycle, upload, transcription, editable transcript, retention and failure states.
5. **Customer requests are local drafts only.** “Review request” marks a local ready state; “Save draft” writes to local storage. There is no server submission, provider eligibility matching, quote delivery or customer notification.
6. **Business responses do not reach customers.** Quote text is stored locally in the same browser and the UI explicitly says no customer is notified. A real response needs persisted provider response records, customer-facing comparison, status and notification.
7. **Business and admin workspaces are not protected.** Workspace switching is a front-end state change. Never rely on it for authorization; role checks must be server-side and backed by database RLS.

### Functional bugs / misleading controls corrected in this audit patch

1. **Location picker did not affect search results.** The selected area was only displayed. Search results now filter against the sample locality when a district is selected; “Malawi” keeps the nationwide sample set.
2. **Nearby feed did not use the selected locality.** It now filters the local sample cards by the selected district.
3. **Following feed could look broken when empty.** Added a clear empty state when the user follows no sample businesses.
4. **“New” feed mode had no date/ranking data.** Removed the unsupported tab instead of pretending the sample records had recency ordering.
5. **AI-to-request handoff could lose the user's message.** The AI composer clears after sending; the request handoff previously read the now-empty composer. The last submitted AI message is now retained for the request draft handoff.
6. **Voice control simulated recording.** Removed the fake recording-state transition and now clearly discloses that voice recording is unavailable in this preview.
7. **Provider type filter used “Mobile” while the sample record model uses “Mobile business”.** Aligned the option value.
8. **Sample category labels did not line up with the category taxonomy.** Aligned the demo fashion and health labels so those category filters can return their intended sample records.

## Additional defects / risks still present

- Browser `localStorage` is being used for profile images, cover images and media data URLs. This is fragile, device-specific, quota-limited and unsuitable for video. Use authenticated object storage for real media and IndexedDB only if a local offline cache is deliberately required.
- `FileReader` has no explicit error/abort handling; file validation checks size and broad MIME prefix only. Production must validate actual file signatures, dimensions, duration, codecs and server-side limits.
- `notify()` starts independent timeouts. A previous timeout can clear a newer toast early. Replace with a managed timer or a toast queue.
- Local-storage writes happen for every change and the catch handler can repeatedly raise a storage warning. Add debounced, key-scoped persistence and explicit recovery/clear-cache behaviour.
- Preferred language in the profile is an uncontrolled `<select>` and is not saved. It should be a controlled preference tied to the account.
- Theme selection is exposed in business/admin workspaces although the agreed initial theme controls are customer-facing. Restrict it to the customer shell or deliberately approve a shared theme system.
- “Create listing” has two paths; the dedicated quick-create screen only displays a toast and does not save a draft. Consolidate to one listing form and one save handler.
- Listing drafts omit important fields (category, media associations, visibility, condition/availability where relevant); the description is not included in the stored listing object.
- Media target association is only a text label; it does not reference a canonical listing/profile ID. Media may become orphaned once real data is introduced.
- Saved businesses and the “shortlist” use separate arrays but are shown together. The approved product shortlist/cart direction is for saved products, not a second way to save the same business. Model saved businesses and saved product IDs separately and label them clearly.
- The listing detail page is a generic placeholder based on `selected.products[0]`; the product chips do not pass which product was clicked. A real listing detail route must use a canonical listing ID.
- The business profile “Report profile” action only appends an ID locally; there is no report reason, confirmation, abuse protection or admin workflow.
- Business onboarding's finish action does not persist a business profile, and the business logo/cover are not integrated into the onboarding profile preview.
- Business contact methods (phone/WhatsApp), hours, service areas, and listing visibility are missing from the edit flow.
- Admin queue entries are hard-coded sample strings. “Review” is a toast; “Resolve” removes the string with no reason or audit trail. Keep this clearly labelled sample-only until real moderation entities and audited actions exist.
- The search is a small in-memory substring filter over six synthetic businesses. It is not unified search, typo-tolerant, paginated, multilingual or backed by canonical records.
- Feed content is a small grid plus a mixed sample/video gallery, not the continuous discovery feed specified in the master document. No canonical listing association, ranking, pagination, deduplication or moderation eligibility is implemented.
- Several interactive image containers use `role="button"` with nested buttons (e.g. save control inside the clickable image). Avoid nested interactive semantics; use a non-interactive media container and separate accessible actions, or restructure with sibling controls.
- Many icon-only controls and form labels need a complete keyboard/focus and screen-reader pass. Test 320px width, 360px Android, tablet and desktop, zoom/reflow, contrast and reduced motion.
- External Unsplash demo images depend on third-party availability and are not suitable as the product's default production imagery. Use licensed, controlled assets and deliberate fallbacks.

## What I would add — prioritised

### P0 — before calling it a usable V1

- Real Supabase Auth with email/phone strategy, account recovery, session refresh and server-side role resolution.
- Customer, business owner/member, admin and super-admin authorization boundaries; tested RLS; protected admin routes and audit events.
- Canonical business, product, service, category, location, media, request and response records; validation at API boundaries.
- Unified search with real filters, location semantics, no-result/loading/error states and pagination.
- Business profile completion and listing lifecycle: draft → submitted → moderation → published/rejected, with clear reasons.
- Customer request lifecycle: draft → review → confirm → match eligible providers → responses/quotes → compare → close/cancel.
- Grounded Find AI that only returns revalidated published records; typed Chichewa/English/code-switching, clarification and structured request review.
- Proper upload pipeline: scoped upload intent, progress, retry, image/video validation, poster/thumbnail generation, moderation and deletion.

### P1 — make discovery genuinely useful

- Continuous feed with server cursor pagination, duplicate prevention, skeleton/loading, retry and offline states.
- Explainable deterministic ranking first: relevance, category, locality, freshness, listing completeness and bounded engagement; include cold-start and small-business diversity.
- Canonical product/service cards and detail pages; save/follow actions with sign-in prompts and cross-device sync.
- Saved products shortlist separate from saved businesses; include quantity only if it is a planning shortlist, not a checkout cart.
- Provider contact panel with verified phone/WhatsApp/contact methods and public service area; never expose private residential addresses.
- Customer-facing quote comparison, request status timeline and notification centre.

### P2 — quality and scale

- Chichewa voice note capture only after speech-quality/privacy gates, transcript correction and retention controls.
- Reviews/ratings only in the approved later release, with abuse and moderation protections.
- Business analytics, sponsored placements (clearly labelled), promotions and improved recommendations.
- Installable PWA behaviour, caching strategy and eventual native mobile apps after the responsive web foundation is stable.

## What does not make sense to add now

- Full checkout, payment processing, inventory/stock reservation, delivery dispatch or courier tracking. These are later-release scope and would distract from trusted discovery and request matching.
- Public star ratings/reviews before the trust, moderation and abuse controls are ready.
- A complex machine-learning recommendation service before real usage data exists. Start with explainable rules and fairness/diversity constraints.
- Live voice conversation before Chichewa transcription quality, consent, retention and graceful text fallback are proven.
- Microservices, a separate analytics warehouse or elaborate staff/team permission UI before the modular monolith and core role model are stable.
- More decorative dashboards, fake metrics, sample verification badges or pretend admin actions. These increase apparent completeness without operational value.

## Verification performed for this patch

- Unpacked and inspected the exact v1.1 archive and source files.
- Applied the targeted corrections listed above.
- Ran TypeScript's parser/type-check command in no-resolution mode. It reported missing framework/library modules and React typings because dependencies are not installed; it did not report a syntax parse error in the edited component. This is **not** a successful project typecheck.
- Full Next.js build, browser interaction tests, accessibility audit and Android-device QA remain unverified because dependencies were unavailable in this runtime. Do not treat this patch as production-ready.
