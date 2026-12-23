# Landing page claims, checked against the app

Checked 23 December 2026 against the `by-heart` repo at `6c64ee60`, by reading code. Nothing was run on a phone. No page wording was changed.

## Open items

### 1. Landing page sentence: changed

It now says: "Your notes and the memories you save stay on your phone. We never receive them." The daily answers were dropped from it, because the app sends each check-in to PostHog (`daily_gate_completed`).

This holds only if session replay hides the notes, and that is not verified. The app's `PRE_RELEASE_CHECKLIST.md` says names and Notes answers shown as plain text are probably captured, and `ANALYTICS.md` says to treat replay as able to show text. To settle it: watch one recording from a real phone, then mask Notes and Today (`ReplayMask`) or turn replay off.

### 2. Privacy policy: proposed wording, not applied

`PRIVACY_POLICY_PROPOSED.md` is the app's `docs/compliance/PRIVACY_POLICY_APP.md` with check-in answers, quiz results, relationship length and subscriptions added, and the "never transmitted" sentences corrected. Needed before launch. The app repo and `.policy-sync/` are unchanged, so the live policy still says check-ins are never sent and that there are no subscriptions.

Still open in that wording:

- "All on-screen text and images are masked" (section 2.3) depends on the replay check above.
- Sentry (error reports) and marketing email (Resend) are not in the policy.
- Section 4 does not say whether deleting an account removes the PostHog data. The app removes it only if two PostHog variables are set on the server.
- The "Last updated" date is written in `src/pages/by-heart/legal/privacy/index.astro`.
- The site's copy has a cookie policy sentence that the app's file lacks. Keep it when copying the file to `.policy-sync/`.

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
