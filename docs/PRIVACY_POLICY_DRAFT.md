# Vedora privacy policy — pre-release draft

**Status:** Draft for product and legal review. Do not publish until the contact details, distribution channels, and final production behavior have been verified.

**Last reviewed:** 2026-12-14  
**Effective date:** To be set before public release  
**Operator:** [Legal name / entity]  
**Privacy contact:** [Public support or privacy email]

## 1. Scope

This notice describes the current Vedora mobile app implementation in this repository. It is not a statement about future features, the mobile operating system, app stores, or third-party services. Update it whenever the app begins collecting or transmitting additional information.

## 2. Information stored on your device

The current app stores the following app data in a local SQLite database named `vedora.db` on your device:

- Bookmarked verse references.
- Your last-read verse reference.
- Verse references read on each local calendar date, used to calculate reading activity and streaks.
- Your daily reading goal.
- Your daily reminder enabled state and selected time.

The current implementation does not require an account to use these features. This data is used to provide the app's reading, bookmark, progress, goal, and reminder features. It is not currently synced to a Vedora server by these repository features.

## 3. Notifications

Daily reminders are optional. If you enable them, Vedora asks the operating system for notification permission and schedules a repeating local notification on your device. The reminder time and enabled setting are stored locally. The current reminder implementation does not send reminder content through a Vedora push-notification server. You can turn reminders off in the app or revoke notification permission in your device settings.

## 4. Sharing

When you choose to share a verse or create a verse card, the app prepares text or an image and opens the operating system's share interface. The destination you select may receive the content under that service's own privacy terms. Vedora does not choose the recipient for you.

## 5. Network access and third parties

The scripture corpus is bundled with the app for offline reading. A Supabase client placeholder exists in the codebase, but the current app does not configure a Supabase project or implement account-based sync. No analytics or crash-reporting SDK is currently configured in the mobile app.

Chapter audio playback is designed to use an optional HTTPS media host. No audio base URL or recordings are included in the current release configuration. If audio hosting is enabled later, the host may receive standard connection information such as your IP address and request metadata. This policy must be reviewed and updated with the actual host, its operator, and its terms before enabling that feature in a public release.

Your device platform and any app-store provider may independently process information under their own policies. This draft does not describe or control those practices.

## 6. Retention and deletion

The app's reading data remains in its local database until it is removed by the app, the operating system, or you. The current app does not yet provide a dedicated in-app command to export or erase all local data. Uninstalling the app will generally remove its app-local database, subject to device backup and operating-system behavior. Do not promise server-side deletion or account deletion: the current app has no configured account service.

## 7. Children

The intended age range and any child-specific data practices must be decided before public release. Do not publish this draft as a child-directed app policy without a separate review of applicable requirements.

## 8. Security

Local app data is stored using the device's app storage and SQLite. No storage method or internet transmission can be guaranteed completely secure. Users should keep their devices and operating systems up to date.

## 9. Changes and contact

We may revise this notice when the app changes. The published version should show its effective date and a working privacy contact. For privacy questions or requests, contact: **[Public support or privacy email]**.

## Pre-release verification checklist

- [ ] Replace operator and contact placeholders with verified details.
- [ ] Verify actual production build permissions and all SDK/network behavior.
- [ ] Decide target countries, age rating, and applicable privacy-law obligations; obtain qualified review.
- [ ] Review app-store disclosures against the shipped binary and any third-party SDKs.
- [ ] If audio, analytics, crash reporting, accounts, sync, or ads are enabled, document each provider and update this notice first.
- [ ] Add a user-facing, publicly hosted policy URL and link it from the app and store listing.