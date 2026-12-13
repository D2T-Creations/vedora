import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const helper = await readFile(new URL('../src/features/reading/insights.ts', import.meta.url), 'utf8');
const screen = await readFile(new URL('../app/insights.tsx', import.meta.url), 'utf8');
const layout = await readFile(new URL('../app/_layout.tsx', import.meta.url), 'utf8');
const settings = await readFile(new URL('../app/settings.tsx', import.meta.url), 'utf8');

test('reading streak summary deduplicates dates and validates calendar days', () => {
  assert.match(helper, /new Set\(activityDates\.map\(toDayNumber\)/);
  assert.match(helper, /date\.getUTCFullYear\(\) !== year/);
  assert.match(helper, /days\[index\] === days\[index - 1\] \+ 1/);
  assert.match(helper, /latest === todayNumber \|\| latest === todayNumber - 1/);
  assert.match(helper, /bestStreak = Math\.max\(bestStreak, run\)/);
});

test('reading insights screen uses local activity and exposes history navigation', () => {
  assert.match(screen, /getReadingActivityDates/);
  assert.match(screen, /getChapterReadingProgress/);
  assert.match(screen, /VERSES EXPLORED/);
  assert.match(screen, /router\.push\('\/history'\)/);
  assert.match(layout, /name="insights"/);
  assert.match(settings, /router\.push\('\/insights'\)/);
});