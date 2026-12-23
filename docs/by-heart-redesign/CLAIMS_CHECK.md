# Landing page claims, checked against the app

Checked 23 December 2026 against the `by-heart` repo at `6c64ee60`, by reading code. Nothing was run on a phone. No page wording was changed.

## Open items

### 1. Landing page sentence: changed

It now says: "Your notes and the memories you save stay on your phone. We never receive them." The daily answers were dropped from it, because the app sends each check-in to PostHog (`daily_gate_completed`).

This holds only if session replay hides the notes, and that is not verified. The app's `PRE_RELEASE_CHECKLIST.md` says names and Notes answers shown as plain text are probably captured, and `ANALYTICS.md` says to treat replay as able to show text. To settle it: watch one recording from a real phone, then mask Notes and Today (`ReplayMask`) or turn replay off.

### 2. Privacy policy: updated, not yet pushed

The app's `docs/compliance/PRIVACY_POLICY_APP.md` (not committed there) and the site's copy in `.policy-sync/by-heart/` now match, dated December 23, 2026. Added: check-in answers, quiz results, relationship length, subscriptions (RevenueCat), error reports (Sentry), email (Resend, app and website), app updates (Expo), and what account deletion leaves behind.

Still open:

- The policy now says text from notes and check-ins may be visible in a session recording. That contradicts "We never receive them" on the landing page until the app masks that text or replay is turned off. Then update section 2.3 and the sentence in section 2.2.
- Section 4 says analytics data, error reports and purchase records may not be removed automatically on account deletion. PostHog removal becomes automatic once `POSTHOG_PERSONAL_API_KEY` and `POSTHOG_PROJECT_ID` are set; the sentence can then change.
- The website sign-up form is switched off and its backend is not built. The policy describes it as planned in `BY_HEART_WAITLIST_PLAN.md` (email confirmation).
- No legal review.

## Matches the app

| Claim | Where |
| --- | --- |
| Three ideas a day | A day's pack holds one to three ideas (`today-copy.ts`), so "three" is the usual number |
| Four check-in answers: Close, Steady, Distant, Strained | `daily-gate.ts`. A follow-up chip asks about the day |
| Strained makes the ideas gentler | `faq.ts`, rough-day card |
| Last 60 days of check-ins | `checkin-card.tsx` |
| Last-minute birthday plan | `quest-tracks-content.ts`, a 3-day plan |
| Rest day any time, no streaks or points | `faq.ts`, check-in gate |
| App Lock with face, fingerprint or PIN | Account tab, lock components |
| Discreet reminders | "Discreet notifications" switch |
| Plans, finished ideas and added dates sync; notes, check-in history and memories don't | `sync-tables.ts` |
| Sample ideas are real ones | `validation.ts`, `romance.ts`, `space.ts` |
| Articles and talks from Gottman, TED, NPR, Psychology Today | `content.ts` |
| Monthly or yearly, try before paying | Paywall, `trial-config.ts` |
