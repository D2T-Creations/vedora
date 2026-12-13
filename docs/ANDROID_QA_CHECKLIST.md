# Vedora Android release QA

Run this checklist on at least one lower-end Android phone and one current Android phone before internal testing or Play Store release. Record device model, Android version, app build, tester, date and any reproduction steps for failures.

## Core reading
- [ ] Fresh install opens the feed without a blank screen or crash.
- [ ] Swipe through verses; chapter labels, references and translations stay in sync.
- [ ] English/Hindi switch updates the meaning without changing the verse.
- [ ] Open verse details, chapter browser, daily verse and search results.
- [ ] Save and unsave verses; saved list survives app restart.
- [ ] Last-read resume works after navigation and app restart.

## Reading data
- [ ] Read multiple verses on one day; daily count does not double-count revisits.
- [ ] Reading streak, daily goal, chapter progress and insights update correctly.
- [ ] History opens the correct verse; calendar date filter shows correct day.
- [ ] Clear-history confirmation works; bookmarks and reminder preferences remain.
- [ ] Cancel clear-history confirmation; no data changes.

## Device behavior and accessibility
- [ ] Test small screens, landscape, system font sizes 100%, 130% and 200%.
- [ ] Verify nested verse scrolling when text exceeds the card.
- [ ] Complete TalkBack pass for tabs, verse controls, progress, dialogs and settings.
- [ ] Verify touch targets, focus order, selected states and spoken labels.
- [ ] Background/restore app during reading; no lost state or stuck loading.
- [ ] Check performance while rapidly swiping and searching on lower-end hardware.

## Notifications, sharing and audio
- [ ] Reminder remains off until user opts in; deny permission and verify graceful state.
- [ ] Enable reminder, change time, restart app and verify persisted preference.
- [ ] Disable reminder and verify scheduled notification is cancelled.
- [ ] Export and share a verse card; verify image text, attribution and Hindi rendering.
- [ ] Verify audio screen explains that recordings are unavailable when no licensed URL is configured.
- [ ] If approved audio is configured, test play, pause, seek, chapter change and app-background pause.

## Offline and release checks
- [ ] Launch in airplane mode; feed, chapters, saved verses and search remain usable.
- [ ] No unexpected network request, permission prompt or account requirement blocks reading.
- [ ] Verify privacy policy and terms links before public release; replace draft placeholders and obtain legal review.
- [ ] Confirm scripture translation, audio and artwork rights for the exact release assets.
- [ ] Install the EAS preview APK on a clean device and repeat smoke tests.
- [ ] Capture screenshots and complete Play Store listing only after release gates pass.

## Sign-off
- Device / Android version:
- App build:
- Tester / date:
- Blocking issues:
- Sign-off: