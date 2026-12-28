| Field | Detail |
|---|---|
| **Last updated** | December 28, 2026 |

## 1. General information

- **App name**: Breakup Reset
- **Data controller**: CommunicateIT Agnieszka Twardosz, os. Piastów 5/41, 31-623 Kraków, NIP: 9512512357
- **Contact e-mail**: athomelabs.studio@gmail.com

The Controller is the controller of your personal data with regard to the data you provide voluntarily in the app or that is processed while you use the app.

If the Controller appoints a Data Protection Officer (DPO), the DPO’s contact details will be provided in an update to this policy. As of the date indicated in the document header, personal data matters are handled via the e-mail address provided above.

On our website, PostHog records page views, clicks and page loading speed without cookies. If you accept analytics cookies, it also records your visit, including scrolling and a replay of what was on screen. Cookies on our website are described in the [cookie policy](https://athomelabs.eu/cookies/).

---

## 2. What data we process (in brief)

Below we describe the categories of data and where they are typically stored (**on the server** or **locally on the device**). Depending on which features you use, some categories may not apply to you.

### 2.1 Account and login data

- e-mail address
- authentication data (password in non-plain form; the authentication provider stores it in encrypted/hashed form)
- login/session data (e.g., timestamps; system logs may also include technical information such as IP address and user agent)
- if you use external login (e.g., Google or Apple, via Sign in with Apple): identifiers and profile data provided by the login provider under OAuth

**Where we store it**: on the server side (Supabase Auth).

### 2.2 In-app profile data and settings

Depending on what you fill in within the app, this may include, among others:

- display name/alias in the app (if provided)
- language, time zone
- (optional) your gender (`user_gender`: `man`, `woman`, `non_binary`, or `not_given` when you skip the question) and your ex’s gender (`ex_gender`). Both are stored in your account to personalize the app’s wording. From version 1.1.1, `user_gender`, including `not_given`, is also sent to PostHog as a person property (see 2.7). `ex_gender` is used only to personalize wording. It is never sent to PostHog or to any other analytics.

**Where we store it**: on the server side (profile and settings) and partly locally (settings/state cache).

### 2.3 Program progress data

- points, streaks, activity dates and completed days
- completed challenges
- whether the quiz was completed and the result/type itself (e.g., personality type and component scores) `personality_type` is also a person property on your PostHog profile (see 2.7).

**Where we store it**: on the server side (progress and quiz result) and partly locally (progress/result cache).

### 2.3A Daily emotion check-in history (local)

- the daily emotion label you select in the check-in (e.g., sad, numb, okay)
- timestamps and day identifiers used to display your recent history in the app

**Where we store it**: locally on your device (AsyncStorage). This history is used to display your recent days and does not need to be stored in your backend account.

### 2.4 Sensitive content / user-entered content (if you use these features)

The app may store content entered by you, in particular:

- notes to completed challenges (the “notes” field)
- journal entries/reflections (may be stored locally on the device, depending on the feature)
- photos (from the camera or photo library) and voice recordings (from the microphone) added to the journal

Entries of this kind may contain sensitive information in a colloquial sense (e.g., descriptions of relationships, emotions). We do not encourage entering data you do not want to store.

**Where we store it**: challenge notes are stored only locally on the device and encrypted on the device (not on the server); journal/reflection entries may be stored locally on the device (depending on the feature), and text journal entries are encrypted on the device; photos and voice recordings are saved only locally on the device and are not sent to a server.

**Note**: photos and recordings exist only on your device. They cannot be recovered if you lose your phone or reset it.

### 2.5 Notifications

If you enable notifications, we process:

- the device push notification token (Expo push token)
- notification settings and preferences (on/off, types, time, time zone)

**Where we store it**: on the server side (token and preferences) and locally on the device (locally scheduled notifications).

### 2.6 (Optional) Steps / movement data (acknowledging a walk)

If you enable the **gentle movement acknowledgements** feature (e.g., a message like “You walked today. That counts.”), the app may read the **number of steps from your device** (Motion & Fitness / Activity Recognition) in order to:

- **acknowledge movement once per day** in the app,
- **(optional) automatically mark** a walk/movement-related challenge as completed if the app detects you have already walked that day.

**What exactly we store**:

- this feature’s preferences (on/off, delivery method: pop-up/push),
- the **flag “whether the movement acknowledgement has already been shown today”** (so-called *once-per-day gating*),
- (optional) the flag “whether automatic application to challenges has already been executed today”.

We do **not** create a “fitness dashboard” in the app and, as a rule, we **do not store step history** in your backend account as part of this feature.

**Where we store it**: locally on the device (AsyncStorage). Step data is used to compute the “movement today” signal and does not need to be sent to the server.

### 2.7 Analytics data (product analytics)

The app may collect analytics data about app usage (e.g., events, event properties, app version, platform, language, days since install) to develop the product and improve app performance. We use PostHog for this (details below).

From version 1.1.1, PostHog also keeps a profile for you, keyed to a pseudonymous device id and, when you are signed in, your user id. The app sets these person properties on that profile. It does not attach them to individual events:

- `user_gender` (`man`, `woman`, `non_binary`, or `not_given` when you skip the question). We use it to understand, in broad terms, who the audience is, for product and content decisions. We do not use it to give you different support from anyone else.
- `personality_type` (the quiz result)

`ex_gender` is not a PostHog person property.

We may include **non-identifying usage signals** in analytics event properties (e.g., the selected daily emotion label such as “sad” or “anxious”). We do **not** send journal text or other free-text content you enter to analytics.

After you delete your account, the app may send one anonymous PostHog event (`account_delete_reason`) holding only the reason id you chose, the app version and the interface language. It has no user id, e-mail address or device id. It uses a random one-off id and does not create a person profile. The question is optional (one tap, no text field). The app resets analytics on the device. It does not delete the PostHog person profile already stored for you (see section 7).

**Where we process it**: with the analytics provider (PostHog).

### 2.8 Purchases (voluntary support of the app)

If you make a “Support the App” purchase, we process information about your entitlement and support status via RevenueCat and the platform stores (Apple App Store / Google Play).

**Where we process it**: with the payment/subscription provider (RevenueCat) and in the platform stores; the app may cache support status locally.

---

## 3. Purposes of processing

We process data for the following purposes:

- **creating and operating an account** (registration, login, password reset, session management)
- **providing app features** (progress, quiz, content personalization, preferences)
- **notifications** (if enabled): reminders and messages about progress/achievements
- **product analytics**: understanding how the app works and improving quality (PostHog)
- **error diagnostics and app stability**: crash reports (Sentry)
- **handling financial support of the app** (if you use it): verifying entitlements and support status (RevenueCat)
- **marketing / newsletter**: only if you **give consent (opt-in)** and only to the extent the feature is enabled

---

## 3A. Legal bases for processing (Art. 6 GDPR)

Depending on the purpose, we process data on the basis of:

- **Art. 6(1)(b) GDPR (contract / provision of a service)**:
  - creating and operating an account
  - providing app features (progress, quiz, personalization within app operation)
  - notifications, if they result from the app’s settings and operation (while enabling notifications on the device itself is voluntary)
- **Art. 6(1)(f) GDPR (legitimate interests of the Controller)**:
  - ensuring security, preventing abuse, error diagnostics (including crash reports in Sentry), infrastructure maintenance, and pursuing/defending claims
  - product analytics used to maintain and improve the app, including the PostHog person properties `user_gender` and `personality_type` (see 2.7). Our legitimate interest is understanding the audience’s makeup in broad terms, for product and content decisions, and understanding how the app is used. We do not use `user_gender` to give individuals different support. You can object to this processing at any time, on grounds relating to your particular situation, by contacting the Controller (see 8.1).
- **Art. 6(1)(a) GDPR (consent)**:
  - marketing/newsletter (if enabled) – only after your voluntary opt-in

If processing is based on consent, you can withdraw it at any time, without affecting the lawfulness of processing carried out before withdrawal.

---

## 4. Where and how we store data

### 4.1 Server-side storage (backend)

We use Supabase as the app’s backend (authentication, database, server functions, notifications).

From the technical audit:

- the Supabase project is in region **`eu-central-1`**
- Supabase Storage (files) is currently empty (no buckets/objects at the time of the audit)

### 4.2 On-device storage (local)

The app stores some data locally on the device (AsyncStorage), e.g., progress, quiz result, and (depending on the features used) journal/reflection entries and other supporting data.

If you enable the gentle movement acknowledgements feature (steps), the app stores locally **only this feature’s preferences** and **daily flags** preventing the message from being shown more than once per day (without the need to store step history).

Photos and voice recordings added to the journal are saved only locally on the device. They are not sent to a server, are excluded from iCloud backup on iOS (on Android `allowBackup` is turned off), and are deleted when you delete your account. Text journal entries are encrypted on the device. **Photos and recordings cannot be recovered if you lose your phone or reset it.**

The mechanism for clearing local data when deleting an account is implemented in the app. In practice, it includes deleting, among other things, local progress data, history, and content saved in the app’s memory (the scope may vary depending on features used and app version).

---

## 5. Who we share data with (recipients / processors)

Depending on the features used, data may be processed by the following providers:

### 5.1 Supabase (backend and database hosting, authentication)

- Supabase processes account and session data as well as app data stored in the database (e.g., progress, profile, preferences). Challenge notes are not on the server; they are stored locally on the device.

### 5.2 PostHog (product analytics)

- PostHog processes analytics event data and event properties. From version 1.1.1 it also stores person properties (`user_gender`, `personality_type`) on a profile keyed to a pseudonymous device id and, when you are signed in, your user id. Those properties are not attached to individual events. `ex_gender` is not sent to PostHog. The `account_delete_reason` event in section 2.7 is separate: it uses a random one-off id and does not create a person profile. Deleting your account does not delete the person profile already stored (see section 7).
- In the current app configuration, analytics ingestion is set to the EU endpoint `https://eu.i.posthog.com`. Depending on provider configuration, analytics processing may still involve transfers outside the EEA.

### 5.2A Sentry (crash reports)

- On iOS and Android the app sends crash reports to Sentry (@sentry/react-native). A report contains only technical data about the error and the device, and a user identifier.
- Error messages are cleaned of e-mail addresses, identifiers and tokens. Request data and additional fields are removed. The content of your journal entries is not sent.
- Report data is stored in the EU region.
- We have a data processing agreement (DPA) with Sentry.
- Reports are kept for 30 days.

### 5.3 Payment providers / stores

- Apple App Store / Google Play and RevenueCat for payments and entitlement verification.

### 5.4 Notification providers

- Expo/Apple/Google for the technical delivery of push notifications (device token and delivery).

### 5.4A Resend (email delivery)

- Resend (Plus Five Five, Inc., USA) sends account emails (e.g., confirming your address, resetting your password) and, if you signed up, email updates. It processes your email address, the content of the messages and delivery data.

### 5.5 Authorized persons

- Authorized persons acting on behalf of the Controller may have access to data to the extent necessary to maintain and develop the app.

---

## 6. Security

We apply technical and organizational measures adequate to the processing risks.

Based on the technologies used:

- data transmission to backend services is carried out via an encrypted channel (TLS/HTTPS)
- authentication data is processed by Supabase Auth (passwords are stored in non-plain form; on the Supabase side, the `encrypted_password` column is visible)
- infrastructure providers may maintain technical logs (e.g., for security and diagnostics)

---

## 7. Data retention

We store data:

- **account and profile data**: for as long as the account is maintained, and then until the account is deleted or a valid deletion request is fulfilled (subject to legal exceptions)
- **PostHog person profile** (`user_gender`, `personality_type`, the pseudonymous device id and, if you were signed in, the user id): deleting your account does not delete this profile. The app only resets analytics on the device. You can ask the Controller by e-mail to delete the PostHog profile (see 8.1).
- **progress and in-app results data**: for as long as the account is maintained or until the account is deleted
- **notifications**: push token and preferences – until notifications are disabled, notification consent is withdrawn in the operating system, or the account is deleted
- **marketing data (if enabled and if consent was given)**: until consent is withdrawn or marketing communications are unsubscribed from, or until the data is no longer needed for the purpose for which it was collected
- **technical logs and security data**: for the period necessary to ensure security, detect abuse, and perform diagnostics (retention periods may vary depending on the infrastructure provider)

If specific retention periods are defined (e.g., for logs), the Controller will indicate them in an update to the policy.

---

## 8. Your rights

You have the right to:

- access your data
- rectify your data
- erase your data
- restrict processing
- data portability
- object (to the extent provided by law)

You have the right to lodge a complaint with the President of the Personal Data Protection Office (UODO) in Poland.

### 8.1 How to exercise your rights

To exercise your rights, contact the Controller via e-mail: **athomelabs.studio@gmail.com**.

To facilitate handling your request, describe which right you are invoking (e.g., access, deletion) and provide your account identifier (e.g., the e-mail used in the app). The Controller may request additional information only to the extent necessary to verify identity.

---

## 8A. Profiling and automated decision-making (Art. 22 GDPR)

The app may use app usage data and quiz results to **personalize content and recommendations** (e.g., tailoring content to personality type or progress). `personality_type` is also stored as a PostHog person property for product analytics (see 2.7).

The Controller **does not make** decisions about you based solely on automated processing that would produce legal effects concerning you or similarly significantly affect you (within the meaning of Art. 22 GDPR).

---

## 9. Transfers outside the EEA / to third countries

Depending on provider configurations and which features you use:

- In the audited configuration, Supabase operates in an EU region (`eu-central-1`).
- PostHog: analytics ingestion is set to `https://eu.i.posthog.com`. Depending on provider configuration and your use of features, processing may still involve transfers outside the EEA.
- Sentry: crash reports are stored in the EU region. Depending on the provider’s configuration, processing may still involve transfers outside the EEA. Transfers to Sentry (Functional Software, Inc., USA) rely on the EU-U.S. Data Privacy Framework or, where it does not apply, on the standard contractual clauses included in the data processing agreement.
- Resend: data about sent emails is stored in the United States.
- Stores (Apple/Google) and notification providers may process data in various jurisdictions.

Where transfers outside the EEA occur, compliance mechanisms provided by suppliers are used (e.g., standard contractual clauses), to the extent required.

---

## 9A. Whether providing data is mandatory

- **Account data (e-mail, login data)**: necessary to create and operate an account in the app.
- **Profile data (e.g., alias, `user_gender`, `ex_gender`)**: generally voluntary; omission may limit language personalization. From version 1.1.1, `user_gender` (including `not_given` when you skip the question) is also sent to your PostHog profile (see 2.7). `ex_gender` is stored in the account to personalize wording and is not sent to analytics.
- **Notifications**: voluntary; lack of consent in the operating system means no push notifications.
- **Steps/movement data (walk acknowledgement)**: voluntary; the feature works only if enabled in the app and permission is granted in the operating system. You can disable it at any time.
- **Camera, microphone and photos (photos and voice recordings in the journal)**: voluntary; access is optional and requires permission in the operating system. Photos and recordings are only on the device and cannot be recovered if you lose your phone or reset it.
- **Analytics**: the app has no analytics consent screen and no in-app analytics opt-out. Product analytics, including the `user_gender` person property, are based on legitimate interests (see 3A). You can object, or ask for erasure of the PostHog person profile, by contacting the Controller (see 8.1).

---

## 9B. Children’s data

The app is not directed at children. If the Controller becomes aware that it processes a child’s data without a legal basis, it will take steps to delete it.

Email updates (marketing/newsletter) are only for people aged 16 or older. By signing up for them, you confirm that you are at least 16. If the Controller learns that a younger person has signed up, it will remove them from the mailing list. This rule applies from the publication of version 1.1.2 of the app.

---

## 10. Contact

For personal data protection matters, contact the Controller:

- **E-mail**: athomelabs.studio@gmail.com

