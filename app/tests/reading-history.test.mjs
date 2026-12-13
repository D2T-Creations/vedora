import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const repository = await readFile(new URL('../src/repositories/bookmark.repository.ts', import.meta.url), 'utf8');
const history = await readFile(new URL('../app/history.tsx', import.meta.url), 'utf8');
const layout = await readFile(new URL('../app/_layout.tsx', import.meta.url), 'utf8');
const settings = await readFile(new URL('../app/settings.tsx', import.meta.url), 'utf8');

test('reading history repository returns bounded local activity records newest first', () => {
  assert.match(repository, /export async function getReadingHistory\(limit = 100\)/);
  assert.match(repository, /ORDER BY activity_date DESC, verse_ref ASC LIMIT \?/);
  assert.match(repository, /Math\.max\(1, Math\.min\(500, Math\.floor\(limit\)\)\)/);
});

test('reading history screen groups dates and links each recorded verse', () => {
  assert.match(history, /getReadingHistory\(500\)/);
  assert.match(history, /grouped\.entries\(\)/);
  assert.match(history, /router\.push\(`\/verse\/\$\{reference\}`\)/);
  assert.match(history, /YOUR HISTORY IS STORED LOCALLY/);
  assert.match(layout, /name="history"/);
  assert.match(settings, /router\.push\('\/history'\)/);
});

test('reading history can be cleared without deleting bookmarks or preferences', () => {
  const resetMethod = repository.match(/export async function clearReadingHistory[\s\S]*?\n}/)?.[0] ?? '';
  assert.match(resetMethod, /DELETE FROM reading_activity/);
  assert.match(resetMethod, /DELETE FROM reading_progress/);
  assert.doesNotMatch(resetMethod, /DELETE FROM bookmarks|DELETE FROM reminder_preferences|DELETE FROM reading_goal_preferences/);
  assert.match(settings, /Clear reading history\?/);
  assert.match(settings, /Saved verses and reminder settings will stay/);
  assert.match(settings, /accessibilityLabel="Clear reading history and progress"/);
});