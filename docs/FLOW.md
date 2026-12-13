# User flows — Gita Reels

## Navigation

```text
App
 ├─ Home (vertical verse feed)
 │   └─ Verse detail
 ├─ Explore
 │   ├─ Scripture overview
 │   ├─ Chapter list
 │   ├─ Chapter verse list
 │   └─ Topic collection
 ├─ Daily verse
 │   └─ Today's selected verse → full verse detail / reflection
 └─ Settings
     └─ Optional local daily reminder → choose time / disable
 ├─ Saved
 │   └─ Verse detail
 └─ Profile / Settings
     ├─ Reading progress
     ├─ Language & text size
     ├─ Reminder preferences
     └─ About, sources & privacy
```

## Feed gestures and actions
- Swipe up/down: move one verse in the active feed mode.
- Double tap card: toggle like with haptic/visual feedback; bookmark remains a separate explicit action.
- Tap detail affordance or verse body: open detail screen.
- Audio control: play/pause; stop on feed item change unless user explicitly enables continuous listening.
- Share: open native share sheet with generated verse card.

## First-run flow
Launch → choose Hindi/English UI language → optional reminder setup → Home feed. Sign-in is optional and prompted only when the user requests cross-device sync.

## Explore flow
Explore → Bhagavad Gita → chapter → verse → detail. Chapter and verse ordering must remain canonical.

## Offline flow
Cached verse → render immediately → show offline indicator for uncached content → queue user state changes → sync on reconnect. Avoid silently showing stale translations as newly updated.

## Error/empty states
- Feed loading: skeleton placeholder.
- No network + cache: continue reading cached content.
- No network + no cache: explain connection requirement and offer retry.
- Empty Saved: explain bookmark/like actions.
- Audio unavailable: disable playback with clear message; text remains usable.