# Engineering and content rules

## Engineering
1. TypeScript strict mode; avoid `any`. Prefer explicit domain types.
2. Keep routes thin. Put business logic in feature modules/hooks and data access in repositories.
3. Use TanStack Query for server state; Zustand only for client/UI state.
4. Do not call Supabase directly from deeply nested UI components.
5. Use stable IDs, typed navigation params and deterministic feed ordering.
6. Paginate and prefetch with strict bounds. Never fetch all media at feed startup.
7. Handle loading, error, empty, offline and retry states.
8. Keep animations subtle and avoid work on the JS thread where possible.
9. Stop or pause audio on navigation/background/interruption according to documented playback policy.
10. Add tests for data mapping, feed ordering, state persistence and critical user journeys.
11. Never commit `.env`, API secrets, service-role keys, signing credentials or personal data.
12. Use Expo-compatible package versions (`npx expo install` for native Expo dependencies).
13. Do not add a dependency without a clear need; document material architectural choices.

## Content and editorial
1. Never alter canonical Sanskrit text to fit a design; reflow or paginate it instead.
2. Every translation/commentary/audio/artwork item must have provenance and reuse permission.
3. Attribute translators, commentators, publishers and licenses in the product.
4. Clearly label translation vs commentary vs editorial application vs AI response.
5. Do not invent shlokas, verse references or quotations.
6. Keep multiple interpretations distinguishable and respectfully presented.
7. Provide a way to report inaccurate content and process corrections.

## UX and ethics
1. Reading must not require account creation.
2. Do not use guilt, fear or competitive ranking to drive spiritual engagement.
3. Notifications are opt-in, configurable and easy to disable.
4. No autoplay audio by default; respect mute and accessibility settings.
5. Double tap is an enhancement; provide visible accessible controls too.
6. No intrusive ads between every verse; preserve reading continuity.

## Git and delivery
1. Make focused commits with descriptive messages.
2. Run typecheck/lint/tests before declaring a feature complete.
3. Keep `docs/STATUS.md` and `docs/PLAN.md` current.
4. Do not claim a build/device test passed unless it was actually run.