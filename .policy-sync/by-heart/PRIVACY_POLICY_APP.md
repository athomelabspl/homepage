## 1. General information

- **App name**: By Heart
- **Data controller**: CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków, NIP: 9512512357
- **Contact e-mail**: athomelabs.studio@gmail.com

The Controller is the controller of your personal data with regard to the data you provide voluntarily in the app or that is processed while you use the app, and of the data you enter in the By Heart sign-up form on our website.

Cookies on our website are described in the [cookie policy](https://athomelabs.eu/cookies/).

---

## 2. What data we process

By Heart is a private, single-player app. One person uses it — your partner does not create an account, does not sign in, and does not see anything inside the app. Any information about your partner (preferences, dates, notes) is entered by you and used only to power the suggestions shown to you.

### 2.1 Account and login data

- e-mail address
- authentication data: password (in non-plain form), or, if you sign in with Google or Apple, the identifier and profile data those providers share under OAuth/Sign in with Apple
- session data (e.g., timestamps; infrastructure logs may include technical information such as IP address and user agent)

**Where we store it**: on the server side, with Supabase Auth. Beyond authentication, Supabase also stores your **progress** within the app (§2.2a below) — it does not store your profile, vault, or daily-log content, which stays on your device (§2.2). Some details taken from it are sent to our analytics provider, as listed in §2.3.

### 2.2 Your profile, vault, and daily logs (local only, device-backed-up)

Your profile, vault and daily logs are stored in a local database (SQLite) **on your device**. They are not synced to our backend. A few details taken from them, listed in §2.3, are sent to our analytics provider. The local data includes:

- your name, your partner's name, and other profile details, including what you tell the app about your partner: preferences, what tends to help or make things worse, notable dates (birthday, anniversary), gift/date ideas, and similar notes (the "vault")
- your daily check-ins (how things feel that day)
- any photos you attach to a vault entry or a memory
- app settings, such as whether App Lock or Discrete Mode is enabled

Apart from the details listed in §2.3, we do not receive this data. It is protected the same way any other data on your phone is: through your device's own backup system (iCloud Backup on iOS, or your Android device's backup to your Google account), if you have that enabled. If you lose your device, delete the app, or move to a new device without that backup enabled, this data cannot be recovered — by you or by us. Deleting your account (see §4) also deletes this local data from the device you delete it on.

### 2.2a What is different: your progress

A separate, smaller set of information — which daily actions you've completed, which multi-day plans ("Game Plans") you have running and their status, calendar events you've added, and which suggestions you've passed on — **does** sync to our backend, so that this part of the app stays consistent if you use it on more than one device. This is deliberately narrower than §2.2: it is bookkeeping about your activity in the app, not the content of what you wrote about your partner.

### 2.3 Analytics data

We use PostHog for product analytics on the mobile app (this is not active on web). This includes event data such as which screens you view and how often you open the app, together with basic technical information (app version, platform). The data is linked to your account identifier.

It also includes some information about you and your relationship:

- **check-in answers**: each time you complete a daily check-in, we send your answer (close, steady, distant or strained), any follow-up option you pick (for example that one of you is stressed, or that you have been arguing), whether you are seeing your partner, and your living arrangement
- **quiz results**: what the quiz found matters most in your relationship, whether you completed it, and for each quiz step whether you answered, chose "not sure" or skipped
- **relationship length**: a range only (under 1 year, 1 to 3 years, 3 to 10 years, or 10 years or more), not your anniversary date
- **subscription**: your plan (monthly, yearly or none), whether you are in the free trial, and trial and renewal events
- **app setup**: your living arrangement, whether your time zones differ if you are long distance, how many occasions you have set up (as a range), your reminder pace, whether you allowed notifications or signed up for email, and whether App Lock, Discrete Mode or crisis mode is on
- **failed sign-ins**: the sign-in method, the step that failed and the domain part of your email address

We do not send vault content, notes, or other free text you enter to analytics. We do not record your screen.

**Where we process it**: with our analytics provider, PostHog (EU cloud).

### 2.4 Purchases

By Heart is a monthly or yearly subscription that can start with a free month. Purchases, including the free month, are made through the Apple App Store or Google Play, which hold your payment details. We do not receive your card details.

We use RevenueCat to manage subscriptions. It receives your account identifier and information about your purchases, such as the product, purchase and renewal dates and subscription status. When you start a subscription, the app also sends it the prices you were shown and your phone's time zone.

During your free month, we store its end date, the store, your plan and its price, your time zone, and whether the plan is set to start. We use them only to email you before the free month ends. We delete them when RevenueCat tells us the free month is over, or when you delete your account. We need this to keep our promise to remind you.

We also store the date your account was created.

### 2.5 Error reports

We use Sentry to find and fix crashes and errors in the mobile app. A report can include your account identifier, your device model and operating system, the app version, the screens and network activity that led up to the error, and the error message. Email addresses are removed from error messages before they are sent, and Sentry's collection of default personal information is turned off. Sentry stores these reports in the EU (Germany).

### 2.6 Email

We send the emails needed to run your account, such as confirming your address, resetting your password, or reminding you that a free month is about to end.

We also send **optional emails** about By Heart: news, features, ideas and offers. You can unsubscribe at any time. How you join the list depends on where you are, which the app reads from your phone's time zone:

- **United States**: creating an account in the app adds you to the list, and the sign-up screen says so.
- **United Kingdom**: creating an account in the app adds you to the list unless you tick "Don't email me".
- **Everywhere else**: you are added only if you tick the box and then confirm from the email we send you.

If you turn email on later in the app, or sign up on our website, we always ask you to confirm from an email.

When you use the sign-up form on our website, we keep a scrambled version of your IP address to stop the form being abused. We delete it at the first sign-up after 24 hours, so usually within a day or two. We rely on our legitimate interest in keeping the form secure.

The form is protected by Cloudflare Turnstile, which checks that you are not a bot. It loads when you select the form. Cloudflare then receives technical data such as your IP address and browser details. We rely on our legitimate interest in keeping the form secure. Cloudflare also uses this data, as a controller, to improve its bot detection. See the [Turnstile privacy notice](https://www.cloudflare.com/turnstile-privacy-policy/).

We store your email address, your subscription status, the wording you saw, where and when you signed up, your phone's time zone and, for the United States and United Kingdom, the country, the dates you confirmed or unsubscribed, which newsletters were sent to you, and your account identifier if you have an account. We rely on your consent, or, in the United States and United Kingdom, on the local rules that allow these emails with a notice and a way to opt out.

---

## 3. Purposes of processing

We process data for the following purposes:

- **creating and operating your account** (registration, sign-in, session management, password reset)
- **providing the app's features**, including the daily suggestion, your vault, check-ins, and reminders — most of this happens entirely on your device
- **managing your free trial and subscription**
- **product analytics**: understanding how the app is used so we can improve it
- **finding and fixing errors**
- **sending account emails**, and optional emails about By Heart if you are on the list
- **security and abuse prevention**

---

## 4. Data retention and deletion

- **Account data** (Supabase): kept for as long as your account exists.
- **Progress data** (Supabase — see §2.2a): kept for as long as your account exists.
- **Local data** (profile, vault, daily logs, photos): kept on your device for as long as the app is installed and you have not deleted your account.

You can delete your account at any time from the app's Account screen. Deleting your account:

1. removes your account and all associated rows from our backend (Supabase), including the cascading deletion of the `auth.users` record itself; and
2. wipes the local data on the device you deleted it from — your local database rows, any attachments, scheduled notifications, and app settings.

Deleting your account also unsubscribes you from our emails. We keep your address on the list, marked as unsubscribed, so that we do not email it again. If you want it erased, contact us.

Analytics data (PostHog), error reports (Sentry) and purchase records (RevenueCat) may not be removed automatically when you delete your account. Contact us and we will delete them.

Deleting your account does not cancel a subscription. Cancel it in the App Store or Google Play.

If you joined the list on our website without an account, we keep your address until you unsubscribe or ask us to delete it.

If you request deletion by e-mail instead of through the app, we will delete your backend account; local data on any device you no longer have access to cannot be remotely wiped, since it never reaches our servers in the first place.

---

## 5. Who we share data with

- **Supabase** (authentication and backend hosting): processes your account and session data, and your progress data (§2.2a).
- **PostHog** (product analytics): processes analytics event data, as described in §2.3.
- **RevenueCat** (subscription management): processes your account identifier and purchase information, as described in §2.4.
- **Sentry** (error reports): processes the data described in §2.5.
- **Resend** (email delivery): processes your email address and the emails we send you (§2.6).
- **Cloudflare** (bot protection on our website's sign-up form): processes technical data such as your IP address and browser details (§2.6).
- **Expo** (app updates): receives technical information such as your IP address, platform and app version when the app checks for an update.
- **Apple / Google**: process Sign in with Apple / Google sign-in data if you use those options, handle app distribution through the App Store / Google Play, and process subscription payments.
- **Authorized persons** acting on behalf of the Controller may access data to the extent necessary to operate and maintain the app.

---

## 6. Security

We apply technical and organizational measures appropriate to the risk. Data sent to our backend is transmitted over an encrypted connection (TLS/HTTPS). Where the app offers App Lock (biometric or PIN), enabling it adds a further layer of protection for local data on your device — we recommend using it if you share your device with others.

---

## 7. Your rights

For data we or our providers hold about you (such as your account, progress, analytics and email data), you have the right to access, rectify, erase, restrict, or port it, to object to processing, and to withdraw consent, to the extent provided by law. Contact us at **athomelabs.studio@gmail.com** to exercise these rights; local data can be exported or erased directly from the app.

You have the right to lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland, or with your local supervisory authority.

---

## 8. Children's data

The app is not directed at children and requires users to be at least 18 years old.

---

## 9. Changes to this policy

We may update this policy as the app changes — for example, before introducing a new analytics provider. We will update the "Last updated" date when we do.

---

## 10. Contact

For personal data protection matters, contact the Controller at **athomelabs.studio@gmail.com**.
