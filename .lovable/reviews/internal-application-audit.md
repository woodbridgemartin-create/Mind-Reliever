# Mind Reliever — initial internal application audit

## Verified now
- All 19 existing public and internal URLs returned HTTP 200 on direct opening, with no captured browser exceptions at the tested tablet size (876 × 610).
- Dashboard → Day 1 navigation works in the browser.
- The current programme availability type errors were repaired centrally. The latest automatic check reports **build OK**.
- Contact now has its own title and sharing description; the marketing homepage appearance was not changed.
- Routing and six other wellbeing tests pass. **Two assessment tests fail:** the score currently runs in the opposite direction to the test expectations and the existing score summaries. Existing results have not been rewritten.

## Problems and incomplete functionality
- Profile opens, but its pale cards inherit light text, making the name and statistics almost invisible. Shared headings and programme descriptions use dark/light-theme tokens against a navy shell. This is a theme-boundary problem across multiple sections, not just Profile.
- Help & support launches email; there is no in-app support request form or secure request storage.
- No account authentication, database, account recovery, real logout, server account deletion or account-owned records exist. The app uses local browser storage.
- Subscription is a non-working pricing preview with four tiers and manually entered prices; this conflicts with the new quarterly/annual-only provider-priced membership model.
- Tools, assessment, programme and progress screens exist, but their detailed interactions, timers and persistence have not yet been fully verified. Audio is explicitly unavailable; it does not pretend to play.
- A display name is prefilled, but check-ins, assessments and progress are initially empty; no membership status can be verified.

## Current architecture and packaging
- Existing project: React/TanStack Start web application with a Cloudflare-targeted deployment configuration. No replacement project is needed.
- No connected Lovable Cloud backend or existing database integration was found.
- PWA preparation exists: manifest, app icons and service-worker source. This is **not** proof of a tested installable/offline PWA.
- No Capacitor dependencies, Android project, Gradle configuration, native Play Billing implementation or Android package was found. No Android build or Play purchase can currently be tested.
- No configured Google Play, Stripe or Resend integration was found in project code. External app-store configuration cannot be inferred from source files.

## Preservation requirements
Keep the public marketing homepage and existing programme/assessment content. Retain existing local data until the user explicitly imports it into their signed-in account. Do not silently replace local or account data. Keep subscription expiry separate from deletion of wellbeing information.

## Billing compliance research — checked 5 December 2026
Google's current Billing Choice programme lists the UK as available from 30 June 2026. Its requirements include programme enrolment, user choice, country eligibility, billing-choice APIs, applicable service fees and reporting authorised alternative transactions within 24 hours. This establishes programme availability, **not this application's enrolment or eligibility**.

Source: https://support.google.com/googleplay/android-developer/answer/17161464?hl=en

Stripe must remain unavailable inside an Android distribution until the actual native integration, programme enrolment and reporting requirements are satisfied. No unrestricted Android checkout will be added.

## Outstanding checks
Signed-in flows, data import, actual membership access, support submission, email delivery, payment verification, renewals/cancellations/expiry, native Android purchases, all breathing patterns/durations, and mobile/desktop contrast checks require later stages. None is reported as working yet.
