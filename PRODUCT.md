# Product

<!-- impeccable:product-schema 1 -->

Scope: the At Home Labs studio pages (`/`, `/about/`, the site-wide 404). Breakup Reset (`/breakup-reset/**`) and By Heart (`/by-heart/**`) are separate products with their own looks and are not covered here.

## Platform

web

## Users

- People who found one of the studio's apps (Breakup Reset, By Heart) and want to see who is behind it before trusting it with something personal.
- App store and platform reviewers (Apple, Google, partners) checking that the developer is real: support contact, privacy, legitimacy.
- Collaborators, press and partners considering working with or writing about the studio.

## Product Purpose

The studio home exists to build trust in the studio. Success: a visitor leaves convinced that a real, careful small studio makes these apps, and can find each app and a way to make contact. Routing into the apps and getting in touch are secondary to that.

## Positioning

At Home Labs is a small app studio that makes calm, focused apps for personal moments (a breakup, a relationship) and keeps them free of pressure: Breakup Reset is free with no ads or paywall and keeps journal entries on the phone; By Heart is a private daily habit. The studio page speaks for both without taking either app's identity.

## Operating Context

- Visitors often arrive from an app store listing, an app's settings or legal pages, or a support email, usually on a phone.
- The page sits above two strongly branded product sites; it must not look like either of them.
- Contact is by email: athomelabs.studio@gmail.com. The legal entity is CommunicateIT (shown in the footer).

## Capabilities and Constraints

- Astro static site on Netlify. Studio pages use `StudioLayout.astro`, `BaseLayout.astro`, `SiteHeader.astro`, `SiteFooter.astro` and `src/styles/studio.css`; `BaseLayout`, `SiteHeader`, `SiteFooter` and `global.css` are shared with By Heart, so studio-only changes belong in studio files.
- Page `<title>` and meta description of `/` and `/about/` stay as they are.
- Open decision: whether the studio gets its own logo mark (none exists today; the name is set in type).

## Brand Commitments

- Headline and tagline stay as written: "We build tools to help you thrive." and "Changing the world (a little) by making helpful apps (slowly)."
- App names and their own logos are used as each app provides them (Breakup Reset: three-dot rising mark, `/breakup-reset/logos/logo-mark.svg`; By Heart: `/by-heart/logo.svg`).

## Evidence on Hand

- Two live apps on the App Store and Google Play, each with a public site, privacy policy and terms on athomelabs.eu.
- About page copy: "a small app studio based in Poland … focused, calm products that respect your time."
- No testimonials, press, user numbers or ratings are on file; do not invent them.

## Product Principles

1. Trust before promotion: show who makes the apps and how to reach them, plainly.
2. Neutral ground: the studio frames each app equally and borrows neither app's look.
3. Calm and respectful, matching what the apps promise (no pressure, privacy).
