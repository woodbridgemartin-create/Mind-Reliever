# Mind Reliever internal application upgrade

## Audit summary
The existing app has 19 working page URLs and real local wellbeing tools/content, but its internal light/dark styles clash badly. Profile opens but some text is unreadable. Accounts, account storage, support submissions and verified memberships are absent. Pricing is an outdated preview. The project is a web app with PWA preparation, **not an existing native Android package**.

The programme build errors have been repaired and the automatic check reports **build OK**. Dashboard → Day 1 was verified in the browser. Seven tests pass; two assessment tests expose a scoring-direction mismatch. Existing scoring and saved results have not been changed.

## Stage 1 — repair the internal experience
- Leave the public marketing homepage unchanged.
- Apply one navy/white/soft-neutral/teal system to internal pages, headings, cards, forms, dialogs and selected/disabled controls. Keep pale-card text dark and navy-surface text light.
- Check dashboard, all tools, the 18-question assessment, all 15 lessons, progress and Profile in actual rendered views.
- Investigate the assessment scoring mismatch without silently recalculating historical results; retain the 18 questions and document any required correction before applying it.
- Preserve working features and genuine activity history; keep unavailable audio clearly unavailable.

## Stage 2 — accounts and safe private storage
- Enable Lovable Cloud in this existing project for email/password accounts, verification, password recovery and private account storage. The brief already requests names, email and preferences, so profile data is required.
- Protect internal wellbeing pages while keeping registration, verification/recovery and the public website accessible.
- Store profiles, check-ins, assessment responses/results, programme attempts/reflections, exercises and activity against the signed-in user, with owner-only access.
- Offer an explicit, repeat-safe import of existing device data after sign-in. Keep the original local copy and never overwrite account records silently.
- Make Profile support editing, password change, sign-out, data export and confirmed account deletion.
- Update privacy statements to describe the storage actually implemented.

## Stage 3 — support and membership presentation
- Replace internal email-launch links with an in-app support page: FAQs, account help, billing help, technical help and a secure support form with genuine submission confirmation.
- Store requests privately and notify the support team once email sending is configured and tested.
- Replace the internal four-tier preview with **one membership**, billed quarterly or annually. Display only actual provider prices; until available, clearly show that purchasing is unavailable.
- Show verified trial/plan/status/renewal details on the dashboard and Profile once providers supply them. Eligible trials last three days, with clear start/end and renewal disclosures.

## Stage 4 — verified subscriptions and email lifecycle
- Enable Stripe only after the required payment setup confirmation; create products only from the owner's actual pricing details.
- Verify subscriptions server-side and maintain one account entitlement across providers. Prevent duplicate active subscriptions and handle pending, failed, grace, cancelled and expired states.
- Restrict paid features on verified expiry while preserving profile, membership management, billing support and account deletion access. Never delete saved wellbeing information because membership ended.
- Configure Resend for welcome, trial and subscription messages, payment failures, cancellations and support notifications. Use genuine events, duplicate prevention and durable scheduling for reminders.
- Keep authentication emails with the account service; do not use Formspree, Zapier or Make.

## Stage 5 — Android billing, only after native prerequisites
- Do not claim this web/PWA project is an Android app or add a cosmetic Play purchase button.
- First obtain the existing native Android package/source if one exists elsewhere. Otherwise a separate supported native Android integration layer is needed; this Lovable project itself cannot supply or verify a native Android build.
- The native layer must use supported Play Billing, actual quarterly/annual products and configured trial offers, purchase restoration and server purchase verification.
- Keep Android Stripe unavailable until programme enrolment, eligible countries, Google's required choice experience/APIs, transaction reporting and fees are satisfied.
- Current Google guidance lists UK Billing Choice availability from 30 June 2026 and alternative transaction reporting within 24 hours; verify the owner's actual programme enrolment rather than assuming it.

## Owner input and external prerequisites
1. Approve connecting Lovable Cloud when its permission prompt appears.
2. Confirm payment setup when prompted; supply quarterly/annual prices and actual provider product configuration afterward. No prices will be invented.
3. Supply the Android package/source, Play Console app/product/offer identifiers, API access and programme-enrolment evidence for Android purchase work. Store credentials only through secure project settings.
4. Configure Resend credentials and a verified sending domain before transactional email delivery can be tested.
5. Decide which paid features the membership includes before access restrictions are activated; no existing feature will be silently paywalled.

## Technical approach
- Keep the existing TanStack Start architecture and shared controls; scope internal theme tokens so the marketing homepage is preserved.
- Use generated Cloud clients, authenticated TanStack server functions and owner-scoped access policies. Use explicit table grants as well as row-level security.
- Use signed webhook/server endpoints for provider events and Worker-compatible email/API calls. Do not introduce Supabase Edge Functions into this framework.
- Use durable workflow scheduling for delayed emails; browser timers are only for the interactive breathing tools.
- Retain programme attempts and reflections through voluntary restarts and account import.

## Verification and reporting
At each stage, record what changed, what actually works, the automatic build result, checks performed and remaining prerequisites. Run targeted tests plus real browser flows at desktop/tablet/mobile sizes. Registration, recovery, signed-in persistence, support, entitlements and payments are complete only after genuine end-to-end verification—not demonstration states.

Full initial findings: the internal application audit in the project review documents. Native Android purchases and unconfigured email/payment integrations remain explicitly blocked until prerequisites are provided.
