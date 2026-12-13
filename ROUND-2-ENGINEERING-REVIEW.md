# Find MW v1.3 — Round 2 engineering and UX review

Target: v1.2 audit patch. This is a static source review and local-preview improvement pass, not a production security or device QA sign-off.

## Changes made

1. **Persistence hydration race:** the previous mount effects could write initial defaults before stored values had finished loading. Persistence now waits for hydration.
2. **Toast lifecycle:** a previous timeout could dismiss a newer message early. Toast timers are now replaced and cleaned up on unmount.
3. **Saved collection semantics:** saved businesses and shortlisted products are now presented separately. Product shortlist keys identify both the sample provider and selected product, rather than saving the whole business by mistake. Legacy ambiguous shortlist entries are discarded during migration.
4. **Listing detail identity:** clicking a product/service showcase now carries the selected item into its detail view instead of always showing the first product.
5. **Request prefill correctness:** starting a request from a provider or listing now starts with a clean description rather than accidentally reusing a previous AI prompt. Starting a new request also clears stale form content.
6. **Request follow-up controls:** local customer request drafts can be reopened as a copy, closed or deleted. Locally composed provider responses can be seen in the customer request view on the same browser, with explicit disclosure that no real customer notification is sent.
7. **Listing draft consistency:** both listing creation entry points now use the same save handler. Drafts retain description, category, type and optional numeric MWK price; drafts can be deleted.
8. **Business profile draft persistence:** business type, name, category, description and public area now persist locally alongside the existing brand assets.
9. **Profile language preference:** language is controlled and persisted rather than an uncontrolled select that silently resets.
10. **Recently viewed:** opening a provider adds it to a small, deduplicated local history and persists it.
11. **Search reset:** clearing filters resets query, category, provider type, sort and location together.
12. **Nearby empty state:** the interface now explains when the illustrative data has no providers in the selected area.
13. **Media read failures:** empty files and FileReader errors/aborts now receive clear feedback.
14. **Accessibility / trust:** removed nested button semantics from the home feed image tile; removed the admin entry from the public mobile drawer; voice input is visibly unavailable and its control is disabled instead of presenting a fake recording flow.
15. **Small UI refinements:** disabled-control styling, request response spacing and mobile action sizing.

## Important limitations still present

- This remains a **local-first front-end prototype**. It is not a functioning production marketplace.
- No Supabase Auth, session management, server-side role checks, database reads/writes, tested RLS, server APIs, secure object storage, or cross-device sync are implemented.
- Admin screens remain sample UI and are not a secure admin system. The public menu no longer advertises admin access, but no security boundary should be inferred from that.
- Find AI is still scripted. It does not call an LLM, interpret Chichewa, search canonical records or return grounded provider matches.
- Voice recording/transcription is not implemented.
- Request matching, provider quote delivery, push/email/SMS notifications, moderation, verification and audit logging are not connected.
- Media previews still use browser storage and a small file cap. This is only for local demonstration; production media requires scoped upload intents, server validation, processing and moderation.
- Sample businesses and remote illustrative images are not real listings. No real availability, prices, ratings or verification are claimed.

## Verification

- ZIP extraction and source inspection completed.
- TypeScript `transpileModule` parse pass completed with **zero syntax diagnostics** for the main TSX component.
- `tsc --noEmit --noResolve` reports only unresolved React, lucide-react and alias modules because project dependencies could not be installed in this environment. This is not a successful full typecheck.
- `npm install --no-audit --no-fund` timed out. Therefore Next.js production build, browser E2E, responsive-device QA and accessibility automation remain unverified.

## Next production engineering sequence

1. Inspect and map the existing Supabase schema and policies before changing anything.
2. Implement Auth and server-derived customer/business/admin roles.
3. Implement canonical profile/listing/search APIs and contract tests.
4. Implement request lifecycle, provider eligibility, quote persistence and notifications.
5. Implement secure media pipeline and moderation.
6. Implement grounded Find AI over the same eligible records used by Explore and matching.
7. Add Playwright tests, accessibility checks, low-bandwidth tests and Android viewport QA.

Do not label this release production-ready until those gates pass.
