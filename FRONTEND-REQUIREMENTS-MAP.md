# Find MW v2.0 requirements → front-end map

| Requirement area | Front-end surface | Current status |
|---|---|---|
| Brand identity | Shared topbar, app icon | Original supplied logo included |
| Customer navigation | Home, Explore, Find AI, Saved, Account | Client navigation implemented |
| Search and categories | Explore search, filters, category browser | Local demo records only |
| Visual discovery | Feed modes and vertical short-form stream | UI and local demo interactions; no live ranking/pagination |
| Customer profile | Profile editor and avatar upload | Browser-local only |
| Business profile | Onboarding, logo/avatar, cover, public service area | Browser-local only |
| Catalogue | Product/service draft editor | Browser-local only; no publish API |
| Media | Image/video selection, preview, media library | Local preview only; no secure storage/transcoding/moderation |
| Saved/follow/like | Customer saved list and feed interactions | Browser-local only |
| Find AI | Conversation UI, bilingual prompts, request handoff | Scripted UI; no model, retrieval or real speech service |
| Voice requests | Consent and recording-state UI | No actual recording/transcription pipeline |
| Customer requests | Create, review, save local draft | No matching/notifications to providers |
| Provider response | Business request inbox and quote composer | Local demo draft/response only |
| Notifications | Preference control | No notification service or delivery |
| Trust and moderation | Report action, admin sample queue | No real report persistence or enforcement |
| Verification | Admin verification workspace entry | No identity/evidence verification service |
| Admin operations | Separate workspace and sample queues | Not protected by server authorization |
| Analytics | Business/admin module entry points | No live analytics data |
| Low bandwidth/accessibility | Responsive layout, native controls, labels | Requires device/browser QA and production performance testing |
| Privacy | Public locality language and home-address warning | Server enforcement still required |
| Cart/checkout/payments/delivery | Excluded | V3 scope; saved shortlist is not checkout |

This map deliberately distinguishes a visible/interactable front-end from a connected and enforceable backend capability.
