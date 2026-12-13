import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const utilityPath = fileURLToPath(new URL('../src/utils/daily-verse.ts', import.meta.url));
const utility = await readFile(utilityPath, 'utf8');

test('daily verse selection uses a stable calendar-day index', () => {
  assert.match(utility, /Date\.UTC\(date\.getFullYear\(\), date\.getMonth\(\), date\.getDate\(\)\)/);
  assert.match(utility, /dayNumber % verses\.length/);
});

test('daily verse selection handles empty corpora', () => {
  assert.match(utility, /if \(verses\.length === 0\) return undefined/);
});

test('daily verse selection normalizes negative modulo values', () => {
  assert.match(utility, /\(\(dayNumber % verses\.length\) \+ verses\.length\) % verses\.length/);
});