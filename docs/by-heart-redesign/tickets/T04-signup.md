# T04 · Signup form

**Goal:** one component for all four signup spots, which works with or without the waitlist behind it.

**Files:** new `src/components/by-heart/Signup.astro`, one line in `.env.example`.

## Two versions

`PUBLIC_BYHEART_WAITLIST_URL` decides which one is built.

**Not set (today):** no form. **New copy:** "Coming soon to iPhone and Android." plus one button:

| Where | Button |
| --- | --- |
| Landing, hero and end | "Read the blog", to `/by-heart/blog/` |
| Blog index and articles | "See how it works", to `/by-heart/#how` |

Leave out nearby text that asks for an email, or repeats "coming soon".

**Set:** the form from the mock.

- Props: `placement` (`hero`, `end`, `blog`, `article`), which also picks the row or stacked layout. Field ids must be unique, since the landing page has two forms.
- Button "Keep me posted". Small print: "We'll send launch news, plus the odd tip or offer. Unsubscribe any time. Privacy policy", with the last two words linked.
- A hidden trap field for bots: out of the tab order and hidden from screen readers.

## Sending

- POST JSON: `email`, `signup_page` (the path only), and the trap field.
- Expected replies: 200 accepted, 400 invalid email, anything else is a failure. **The waitlist function must be built to match.**
- Messages, from the waitlist plan, shown in a `role="status"` line:

| Case | Text |
| --- | --- |
| Sent | **Check your inbox.** Tap the link we sent to confirm your spot. |
| Bad email | That email doesn't look right. Check it and try again. |
| Failed | Something went wrong on our side. Try again in a minute. |

- Block double sends. Keep the typed address after a failure. Give up after 10 seconds and show the failure text.
- On success, send the analytics event `waitlist_submitted` with the page path. **Never the email.** Put PostHog's `ph-no-capture` class on the form.

## Done when

- [ ] Built without the variable: no form and no form script on any page.
- [ ] Built with it, against a small local test server: sent, bad email, failure and timeout all show the right text.
- [ ] It works by keyboard alone, and each message is announced.
- [ ] No request to PostHog contains the email.
- [ ] The check prints `PASS`.
- [ ] Commit: `reskin(by-heart T04): signup form, off until the waitlist is live`
