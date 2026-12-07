# Mind Reliever interior redesign and completion

## Confirmed scope
- Leave the finished public homepage’s appearance, content and behaviour unchanged.
- Use deep navy navigation, white/light-lavender content surfaces, indigo/violet accents, clear typography and the existing Mind Reliever logo. This replaces the previous internal teal direction.
- Preserve the 15-day programme, exercises, reflections, assessments, account profiles and all saved user information.
- **Free:** breathing, other exercises, ambient sounds, check-ins and assessments.
- **Membership:** programme participation and recorded guided audio. Saved history, profile, settings, export and billing/support remain accessible after expiry.
- **Trial:** explicit activation, no payment method, exactly 72 hours, no automatic charge or conversion into a subscription.
- **Prices:** £17.99 every 3 months or £49.99 every 12 months.

## Findings from inspection
- Current checks report errors in the wellbeing cloud-saving functions and provider. Repair these before relying on cross-device saving.
- Wellbeing saving has two function modules with inconsistent validation, and the provider contains automatic adoption/upload of device data. Replace that behaviour with explicit, repeat-safe import while keeping original copies.
- Internal pages have no route-level sign-in guards in the inspected route files; private server functions already use authentication middleware. Preserve that protection and complete page protection.
- The database contains `profiles` and `wellbeing_data`; preserve both rather than rebuilding the backend.
- Audio currently uses browser-generated noise. Catalogue cards for recordings have no audio URLs; genuine recording playback and downloads cannot be declared working yet.
- Membership currently has no configured prices or verified trial implementation. Payment eligibility recommends **Paddle** for this non-medical digital membership; the inspected project secrets contain no payment credentials.

## 1. Stabilise accounts and private saving
- Repair the reported errors using the existing Cloud clients and account/wellbeing providers; do not reset tables or data.
- Preserve the single account sign-in subscription and bearer-token attachment.
- Complete signed-in page protection without changing existing page URLs. Keep registration, recovery and public pages accessible.
- Load and save only the authenticated user’s information. Handle account switching, sign-out, failed saves and concurrent device changes without exposing another account’s cached data or silently overwriting newer information.
- Offer an explicit device-data import with a preview, duplicate prevention and original-copy retention. Never import simply because someone signs in.
- Verify names/preferences, password recovery, exports and existing data-management controls. Correct outdated storage statements only after the relevant behaviour is verified; do not add pretend account deletion.

## 2. Redesign the complete interior
- Scope the new theme to internal pages and dialogs, including dialogs rendered outside the page container, so shared styling cannot alter the public homepage.
- Refresh dashboard, programme overview, all lessons, completion/restart screens, exercise library, breathing, relaxation, audio, check-ins/reflections, assessment/results, progress, profile/settings, membership and support.
- Prioritise next activity and programme progress on the dashboard, with clear access to free tools, audio, reflections and account settings.
- Present stages as **Days 1–5 Awareness**, **Days 6–10 Relaxation**, and **Days 11–15 Moving Forward**, preserving lesson text and voluntary history-preserving restarts.
- Use readable dark text on pale content, light text on navy navigation, consistent selected/disabled/error states, accessible controls and restrained motion.
- Check mobile, tablet and desktop layouts, long labels, forms, menus and dialogs. Keep the existing logo consistent rather than introducing another mark.

## 3. Audit and repair audio
- Inspect repository assets, Cloud storage and every referenced URL; publish an inventory distinguishing verified recordings, generated sounds and missing assets.
- Keep browser-generated ambient sounds clearly named and free. Test play, pause, resume, restart, errors and cleanup; never attach fake duration, seek or download controls to an endless sound.
- Use one playback owner so starting any sound stops the previous track, including across page changes.
- For genuine recordings, implement and test loading, play/pause/resume, restart, seek, elapsed time, actual duration and protected access. Enable downloads only where a real downloadable file exists.
- Keep missing recordings unavailable with an honest label. Ask for licensed source recordings if none are found; do not substitute generated narration without approval.

## 4. Implement the card-free trial and access rules
- Persist a server-owned activation and immutable expiry exactly **72 hours** later. Repeated requests, device changes, concurrent clicks and client clock changes must not restart it.
- Require a verified signed-in account and explicit activation. Display remaining time, exact end date and the fact that no charge follows expiry.
- At expiry, stop new programme participation and recorded-audio access while retaining free tools and access to saved history/account management.
- Enforce membership on server-delivered paid content and actions, not just buttons. Do not leave paid lessons or recording URLs openly available through browser bundles or public assets.
- Add email-identity-based eligibility checks and rate limits to reduce repeat trials. **A card-free trial cannot reliably identify the same person behind different verified email accounts.** Do not claim complete prevention across new identities or introduce invasive device fingerprinting; report this limitation explicitly.

## 5. Connect real website subscriptions
- Recommend Lovable’s built-in **Paddle** payments, which fits this digital membership and handles billing/tax administration. Obtain separate payment-setup confirmation before enabling it.
- After setup, create one membership with the exact GBP quarterly and annual prices. Clearly disclose the full renewal amounts and terms before checkout; present annual as best value with an accurate like-for-like comparison.
- Keep the free trial separate from paid checkout. Purchasing requires a separate explicit agreement; no payment method is collected during trial activation.
- Build genuine plan selection, checkout, verified confirmation, membership status, renewal dates, cancellation/management, payment-failure and expiry handling.
- Update access only from server-verified provider records/events, with duplicate-event protection and checks preventing duplicate active subscriptions. A checkout return or button click never grants access.
- Verify test purchases first. Live payments require Paddle approval/configuration and a genuine live-flow check; show purchasing unavailable until ready.
- Keep website billing separate from Google Play. Native Android billing is not part of this interior update and must not be presented as connected.

## Technical safeguards
- Retain TanStack Start, AccountProvider, WellbeingProvider, AppShell, generated Cloud clients and existing owner-scoped policies.
- Add only necessary trial, membership and event records, with explicit grants, owner-only reads and server-only entitlement writes. Use database migration tools; no destructive replacement of existing tables.
- Use authenticated server functions for private actions and signature-verified server endpoints for payment events, compatible with the deployed runtime.
- Preserve assessment scoring versions: higher future scores mean greater wellbeing; historical results keep their original values and legacy interpretation safeguards.
- Inspect page metadata and add unique non-visual metadata where required; do not redesign the public homepage.

## Verification and completion report
- Run targeted tests for exact prices, 72-hour expiry, repeat activation, free/paid permissions, user isolation, import duplication, scoring versions, lesson progression and restart history.
- Exercise real signed-in flows with test accounts: save a check-in/reflection, complete a lesson, reload, read it in a second browser, switch accounts and confirm isolation.
- Check every interior page and central interaction at mobile/tablet/desktop sizes, including direct navigation, refresh, dialogs, contrast and console errors. Compare the public homepage before/after to confirm it is unchanged.
- Verify audio against actual assets and payment flows against the actual provider, including cancellation and failure cases. Never describe unavailable recordings or unconfigured live payments as tested.
- Provide a concise final report: redesigned screens, preserved features, audio results, trial status, test/live payment status and remaining configuration or owner input.

## External dependencies
- Separate approval to enable Paddle, followed by its required live verification/configuration.
- Licensed guided-audio files if the storage audit finds none.
- Complete prevention of repeat trials using different identities is not guaranteed with a card-free trial; account-level and verified-email protections will be reported honestly.
