import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('translation selectors expose labelled selected states and usable touch targets', () => {
  const screens = [
    '../app/(tabs)/index.tsx',
    '../app/search.tsx',
    '../app/daily.tsx',
    '../app/verse/[ref].tsx',
  ].map(read);

  for (const screen of screens) {
    assert.match(screen, /accessibilityRole="radio"/);
    assert.match(screen, /accessibilityLabel="English (translation|results)"/);
    assert.match(screen, /accessibilityState=\{\{ selected: language === 'english' \}\}/);
    assert.match(screen, /accessibilityLabel="Hindi (translation|results)"/);
    assert.match(screen, /accessibilityState=\{\{ selected: language === 'hindi' \}\}/);
  }

  assert.match(screens[0], /languageOption: \{[^}]*minHeight: 44/);
  assert.match(screens[1], /languageOption: \{[^}]*minHeight: 44/);
  assert.match(screens[2], /languageOption: \{[^}]*minHeight: 44/);
  assert.match(screens[3], /languageOption: \{[^}]*minHeight: 44/);
});

test('dynamic reading progress and reminder controls provide screen-reader feedback', () => {
  const home = read('../app/(tabs)/index.tsx');
  const settings = read('../app/settings.tsx');
  const saved = read('../app/(tabs)/saved.tsx');

  assert.match(home, /accessibilityLiveRegion="polite"/);
  assert.match(home, /accessibilityLabel=\{`\$\{readingStats\.todayCount\} of \$\{dailyGoal\} verses read today`\}/);
  assert.match(home, /goalAdjust: \{ width: 44, height: 44/);
  assert.match(settings, /accessibilityRole="switch"/);
  assert.match(settings, /accessibilityHint="Schedules or cancels your daily local notification"/);
  assert.match(settings, /accessibilityLiveRegion="polite"/);
  assert.match(settings, /timeAdjust: \{ width: 48, height: 48/);
  assert.match(saved, /accessibilityLabel=\{`Read saved verse \$\{item\.ref\}`\}/);
});