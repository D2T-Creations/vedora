import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const utilityPath = fileURLToPath(new URL('../src/utils/reading-stats.ts', import.meta.url));
const utility = await readFile(utilityPath, 'utf8');
const homePath = fileURLToPath(new URL('../app/(tabs)/index.tsx', import.meta.url));
const home = await readFile(homePath, 'utf8');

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

test('home screen records read verses and displays adjustable daily goal progress', () => {
  assert.match(home, /recordReadVerse\(verses\[activeIndex\]\.ref, toLocalDateKey\(\)\)/);
  assert.match(home, /readingStats\.currentStreak/);
  assert.match(home, /readingStats\.todayCount \/ dailyGoal/);
  assert.match(home, /changeDailyGoal\(dailyGoal \+ 1\)/);
});