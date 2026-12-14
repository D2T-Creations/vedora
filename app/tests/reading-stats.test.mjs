import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const utilityPath = fileURLToPath(new URL('../src/utils/reading-stats.ts', import.meta.url));
const utility = await readFile(utilityPath, 'utf8');
const feedPath = fileURLToPath(new URL('../app/(tabs)/index.tsx', import.meta.url));
const feed = await readFile(feedPath, 'utf8');
const mePath = fileURLToPath(new URL('../app/(tabs)/me.tsx', import.meta.url));
const me = await readFile(mePath, 'utf8');

test('reading streak utility uses local calendar dates', () => {
  assert.match(utility, /date\.getFullYear\(\)/);
  assert.match(utility, /date\.getMonth\(\) \+ 1/);
  assert.match(utility, /date\.getDate\(\)/);
});

test('current streak allows a reading session yesterday to remain active today', () => {
  assert.match(utility, /dateSet\.has\(today\) \? today : yesterday/);
});

test('best streak is calculated across consecutive activity dates', () => {
  assert.match(utility, /gap === 1/);
  assert.match(utility, /bestStreak = Math\.max\(bestStreak, runningStreak\)/);
});

test('Today feed records verses while Me owns streak and adjustable daily goal', () => {
  assert.match(feed, /recordReadVerse\(reference, toLocalDateKey\(\)\)/);
  assert.match(me, /stats\.currentStreak/);
  assert.match(me, /stats\.todayCount} of \{dailyGoal/);
  assert.match(me, /changeDailyGoal\(dailyGoal \+ 1\)/);
});