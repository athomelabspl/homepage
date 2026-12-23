# Landing page claims, checked against the app

Checked 23 December 2026 against the `by-heart` repo at `6c64ee60`, by reading code. Nothing was run on a phone. No page wording was changed.

## Needs a decision before release

### 1. The daily check-in answer is sent to analytics

The page says: "Your notes, your daily answers and the memories you save stay on your phone. We never receive them."

The app sends each check-in to PostHog as `daily_gate_completed`, with the answer (`vibe_score`, 0 to 3), the follow-up chip (including "stressed" and "fighting"), whether they are seeing their partner, and the living arrangement.

- `src/store/useUserStore.ts`, `trackDailyGateCompleted(...)`
- `src/services/analytics/featureTracks.ts`
- I found no setting that turns analytics off.

Notes and memories do stay on the phone. The privacy policy has the same problem: section 2.2 lists daily check-ins as "never transmitted to our servers".

Options: change the app to stop sending the answer, or change the sentence on the page and in the policy. A shorter true sentence would be: "Your notes and the memories you save stay on your phone."

### 2. The privacy policy says there are no subscriptions

Policy section 2.4: "By Heart does not currently process in-app purchases or subscriptions." The app has a paywall with monthly and yearly plans and a 30-day free trial, and the page says "It'll be a monthly or yearly subscription." The page matches the app. The policy needs updating in the app repo before the store listing.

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
