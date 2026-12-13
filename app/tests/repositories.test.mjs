import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const repositoryPath = fileURLToPath(new URL('../src/repositories/bookmark.repository.ts', import.meta.url));
const repository = await readFile(repositoryPath, 'utf8');

test('bookmark table uses unique verse references and creation timestamps', () => {
  assert.match(repository, /CREATE TABLE IF NOT EXISTS bookmarks/);
  assert.match(repository, /verse_ref TEXT PRIMARY KEY NOT NULL/);
  assert.match(repository, /created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP/);
});

test('reading activity records each verse once per local calendar day', () => {
  assert.match(repository, /CREATE TABLE IF NOT EXISTS reading_activity/);
  assert.match(repository, /PRIMARY KEY \(activity_date, verse_ref\)/);
  assert.match(repository, /INSERT OR IGNORE INTO reading_activity \(activity_date, verse_ref\) VALUES \(\?, \?\)/);
  assert.match(repository, /SELECT DISTINCT activity_date FROM reading_activity ORDER BY activity_date DESC/);
});

test('daily verse goal is persisted and constrained between one and ten', () => {
  assert.match(repository, /daily_goal INTEGER NOT NULL DEFAULT 1 CHECK \(daily_goal BETWEEN 1 AND 10\)/);
  assert.match(repository, /ON CONFLICT\(id\) DO UPDATE SET daily_goal = excluded\.daily_goal/);
  assert.match(repository, /Math\.min\(10, Math\.max\(1, Math\.round\(goal\)\)\)/);
});

test('saved verses are ordered newest first with deterministic tie ordering', () => {
  assert.match(repository, /SELECT verse_ref FROM bookmarks ORDER BY created_at DESC, verse_ref ASC/);
});

test('bookmark lookups and mutations use parameterized references', () => {
  assert.match(repository, /SELECT verse_ref FROM bookmarks WHERE verse_ref = \?/);
  assert.match(repository, /DELETE FROM bookmarks WHERE verse_ref = \?/);
  assert.match(repository, /INSERT INTO bookmarks \(verse_ref\) VALUES \(\?\)/);
});

test('bookmark toggle returns the resulting saved state', () => {
  assert.match(repository, /if \(existing\) \{[\s\S]*?return false;[\s\S]*?\}[\s\S]*?INSERT INTO bookmarks[\s\S]*?return true;/);
});

test('reading progress keeps one row and upserts the latest verse', () => {
  assert.match(repository, /CREATE TABLE IF NOT EXISTS reading_progress/);
  assert.match(repository, /id INTEGER PRIMARY KEY CHECK \(id = 1\)/);
  assert.match(repository, /SELECT verse_ref FROM reading_progress WHERE id = 1/);
  assert.match(repository, /ON CONFLICT\(id\) DO UPDATE SET[\s\S]*?verse_ref = excluded\.verse_ref/);
});

test('database connection is initialized once and reused', () => {
  assert.match(repository, /let databasePromise: Promise<SQLite\.SQLiteDatabase> \| undefined/);
  assert.match(repository, /if \(!databasePromise\)/);
});

test('daily reminder preferences are stored locally with a single-row upsert', () => {
  assert.match(repository, /CREATE TABLE IF NOT EXISTS reminder_preferences/);
  assert.match(repository, /SELECT enabled, hour, minute FROM reminder_preferences WHERE id = 1/);
  assert.match(repository, /ON CONFLICT\(id\) DO UPDATE SET[\s\S]*enabled = excluded\.enabled[\s\S]*hour = excluded\.hour[\s\S]*minute = excluded\.minute/);
});