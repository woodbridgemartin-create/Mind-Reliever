# Mind Reliever app — UX, UI and responsive audit (8 Dec 2026)

Checked: 15 signed-in screens at 1440, 1280, 820, 375 and 320 px wide, using a temporary test account (no real data touched), plus signed-out access. No code was changed.

Good news first: no screen scrolls sideways at any size, every screen has one clear page title, and the forest-green and cream look is already in place on most screens.

## 1. Critical problems

| # | Where | Problem | Fix |
|---|---|---|---|
| C1 | Lesson pages (`/programme/1`… — `programme.$day.tsx`) | **Every lesson fails to open.** Opening Day 1 shows "This page did not load". The lesson is fetched on the server before the sign-in details are available, so it is refused. | Load the lesson in the browser after sign-in (or make this page browser-only), and show a friendly "Start your trial to open this lesson" panel instead of an error when access is missing. |
| C2 | Saving (`state/wellbeing.tsx`, `lib/account/wellbeing.functions.ts`) | Two unresolved code errors remain from the last session, and the console shows "Cloud save failed" on several screens. Check-ins and progress may not reach the account. | Fix the two errors, then test: save a check-in, reload, open in a second browser. Show a small "Saved" / "Not saved — retry" status instead of failing silently. |
| C3 | Private screens (`/programme`, `/progress`, `/profile`, `/tools/*`, `/assessment`, `/subscription`) | Only `/app` asks people to sign in. Signed-out visitors can open the other private screens directly. | Move these screens behind the same sign-in check as `/app`, keeping their web addresses. |
| C4 | Error and "not found" pages (`__root.tsx`) | They use the old purple and navy colours; the "Go home" button is dark text on navy and almost unreadable. | Restyle both pages in cream/forest, and keep them inside the app frame for signed-in users. |
| C5 | Progress → "Your 15-day journey" card (`progress.tsx`) | Text on this card is nearly invisible (pale on cream). | Use the standard dark-green text colours. |

## 2. Mobile and responsive problems

| # | Where | Problem | Fix |
|---|---|---|---|
| M1 | Exercise library filters (`tools.exercises.tsx`) | Category chips run off the edge with no hint there are more; chips are 36 px tall. | Show a fade or wrap onto two rows; make chips at least 44 px tall. |
| M2 | Buttons across Relaxation, Audio, Exercises | "Begin practice", "Play sound", "Start" are 36 px tall — below the comfortable 44 px tap size. | Raise to 44 px. |
| M3 | Profile switches (`profile.tsx`) | Preference switches are 48×28 px; legal links are 17 px tall. | Make the whole row tappable; give links more height. |
| M4 | Dashboard text links ("All tools", "Full progress", "View history") | 16 px tall, hard to tap. | Turn into proper small buttons. |
| M5 | Mobile bottom bar (`app-shell.tsx`) | Membership and Support are hidden on phones (only a small help icon top-right). | Add a Membership/Support entry in Profile and a labelled help icon. |
| M6 | Dashboard on phone (`_authenticated.app.tsx`) | The page is very long (about 4.7 screens): welcome audio card and streak card push "Begin day one" well below the fold. | Put the next step first; shrink or drop the audio card on phones. |
| M7 | Programme page on phone | About 7.5 screens long. | Group the 15 days into the three stages with collapsible sections. |

## 3. Visual inconsistencies

| # | Where | Problem | Fix |
|---|---|---|---|
| V1 | Assessment (`assessment.tsx`) | Uses teal, slate and a lavender gradient; navy title. | Restyle in forest/sage/cream like the rest. |
| V2 | Contact (`contact.tsx`) and some shared pieces (dialog, select, switch) | Teal and grey-blue colours remain. | Swap to the app's colours. |
| V3 | Logo | The sign-in page shows the rising-arcs logo; inside the app a different heart-and-leaf drawing is used. | Use the real Mind Reliever logo everywhere. |
| V4 | Desktop sidebar (`app-shell.tsx`) | The "Mind Reliever" name is dark green on dark green, so only the tagline shows. | Use cream text for the name. |
| V5 | Small text everywhere | Many labels are 9–11 px (sidebar, card labels, "ACTIVITY STREAK"). | Minimum 12 px for labels, 14 px for body text. |
| V6 | Colours written by hand | Most screens hard-code 30–100 separate colour values each, which is why shades drift between screens. | Move to one shared set of named colours, then restyle screen by screen. |
| V7 | Cards and corners | Mix of very round (2 rem) and medium corners and several shadow styles. | One card style, one button style, one corner size per element type. |

## 4. User-experience improvements

| # | Where | Problem | Fix |
|---|---|---|---|
| U1 | Dashboard greeting | Shows "Welcome back, Your profile." when no name is set; the sidebar also says "Your profile". | Fall back to "Welcome back." and ask for a name during first sign-in. |
| U2 | Dashboard "Daily welcome" card | Opens by saying "Your browser may have blocked audio" before anyone pressed anything. | Show a simple "Play welcome" button; only mention blocking after a failed attempt. |
| U3 | Dashboard check-in | "How are you arriving today?" appears twice, one heading straight after the other. | Keep one heading. |
| U4 | First-time journey | After sign-up there is no short welcome to explain the order: assessment → Day 1 → daily check-in. | Add a 3-step "Getting started" card that ticks off as completed. |
| U5 | Trial and membership | Locked lessons show a padlock without saying why or how to unlock; membership is only reachable from Profile. | Explain on locked lessons ("Included with membership — start your free 3-day trial") with a direct button. |
| U6 | Wording about storage | Assessment says answers "stay in this browser"; Progress says "on this device"; Profile says some data is in the account. These disagree. | One accurate sentence used everywhere, once saving is verified (C2). |
| U7 | Audio | The tools page says recordings are "coming soon" while the Audio page plays generated sounds. | Label clearly: "Ambient sounds (free)" and "Guided recordings — not yet available". |
| U8 | Membership page heading | "One membership. Two ways to renew." while payment isn't available yet. | Lead with the trial and current status; show prices as "coming soon". |
| U9 | Sign-in page | The Lovable button has no logo and the Google button uses a plain letter G. | Use the official button styles. |

## 5. Accessibility improvements

- A1 Profile: one button and two links have no readable name for screen readers — add labels.
- A2 Contrast: C4, C5, V4 and V5 above fail readability.
- A3 Mood buttons and switches: check keyboard focus is visible on cream (outline currently pale sage).
- A4 Lesson and assessment steps: announce progress ("Question 3 of 18") to screen readers.
- A5 Respect the "Gentle motion" setting and the device's reduced-motion setting on hover lifts and animations.

## 6. Functional and data-saving risks

- R1 Saving errors (C2) — highest risk; until fixed, people may lose check-ins they think are saved.
- R2 Lesson access (C1) — no one can complete the programme right now, including trial users.
- R3 Mixed storage messages (U6) can mislead people about where private information lives.
- R4 Signed-out access (C3) — screens show device data to anyone using the same browser.
- Not checked: trial activation, completing a full lesson, completing the assessment, account switching and device import, because C1/C2 block them. These will be tested after Phase 1.

## Phased plan

1. **Phase 1 — make it work (C1–C5, R1–R4, A1).** Fix saving errors, lesson loading, sign-in protection, error page colours and invisible text. Verify with real saves, reloads and a second browser.
2. **Phase 2 — one visual system (V1–V7, A2, A3).** Shared colours, type sizes, card/button styles, the real logo; restyle Assessment, Contact and shared dialogs. Nothing on the public homepage changes.
3. **Phase 3 — phones and tablets (M1–M7).** Tap sizes, filter chips, shorter dashboard and programme on phones, Membership/Support reachable on mobile.
4. **Phase 4 — clearer journey (U1–U9, A4, A5).** Greeting, getting-started card, locked-lesson explanation, honest audio and storage wording, sign-in buttons.
5. **Phase 5 — full re-check.** Every screen at all five sizes, the full user journey with a test account, and a before/after comparison of the homepage.

Throughout: no changes to the homepage, accounts, saved data, database rules or membership rules, and no new paid services.
