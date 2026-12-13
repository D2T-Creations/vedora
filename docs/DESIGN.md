# Design system — Gita Reels

## Product feel
Premium, calm, devotional, contemporary and readable. The feed should feel immersive without resembling a noisy social network. Use respectful, source-aware artwork and avoid depicting a single artistic interpretation as canonical.

## Visual tokens

| Token | Value | Use |
|---|---|---|
| `background` | `#080D19` | App background |
| `surface` | `#111A2B` | Sheets and cards |
| `surfaceElevated` | `#19243A` | Raised controls |
| `saffron` | `#E9A23B` | Primary actions/accent |
| `antiqueGold` | `#D4AF70` | Decorative accent |
| `textPrimary` | `#FFFFFF` | Main text |
| `textSecondary` | `#A9B2C3` | Supporting text |
| `success` | `#65B891` | Positive feedback |

## Typography
- Sanskrit: Noto Serif Devanagari or another properly licensed Devanagari family.
- Hindi UI/body: Noto Sans Devanagari.
- English UI/body: Inter or system sans-serif.
- Use generous line height for shlokas; never shrink Sanskrit to fit a fixed box.
- Support dynamic type and user-adjustable verse text size.

## Verse card anatomy
1. Full-bleed optimized artwork or subtle gradient background.
2. Chapter and verse reference.
3. Sanskrit text with comfortable line length and line spacing.
4. Short selected-language meaning.
5. Detail affordance (“Read meaning”).
6. Actions: audio, like, bookmark, share.
7. Small source/translation attribution accessible from detail.

## Interaction
- Vertical paging with clear active-card state.
- Restrained transition and haptic feedback; respect reduced motion.
- Double tap is a shortcut, not the only way to like.
- Keep touch targets at least 44–48 dp where practical.
- Controls must have accessible labels and screen-reader hints.

## Responsive and performance
- Test small screens and large font settings.
- Keep text legible over imagery using scrims/solid surfaces, not heavy blur.
- Prefer image variants sized for device density; avoid loading full originals in feed.
- No autoplay audio by default.