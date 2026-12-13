import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const repository = await readFile(new URL('../src/repositories/bookmark.repository.ts', import.meta.url), 'utf8');
const screen = await readFile(new URL('../app/chapter/[chapter].tsx', import.meta.url), 'utf8');
const feed = await readFile(new URL('../app/(tabs)/index.tsx', import.meta.url), 'utf8');

test('chapter resume query is parameterized, bounded to valid chapters and unique by verse', () => {
  assert.match(repository, /getReadVerseRefsForChapter\(chapter: number\)/);
  assert.match(repository, /chapter < 1 \|\| chapter > 18/);
  assert.match(repository, /SELECT DISTINCT verse_ref FROM reading_activity WHERE verse_ref LIKE \?/);
  assert.match(repository, /`\$\{chapter\}\.%`/);
});

test('home feed exposes a one-tap resume action for the last-read verse', () => {
  assert.match(feed, /setResumeReference\(reference \?\? null\)/);
  assert.match(feed, /PICK UP WHERE YOU LEFT OFF/);
  assert.match(feed, /accessibilityLabel=\{`Continue reading at Bhagavad Gita/);
  assert.match(feed, /listRef\.current\?\.scrollToIndex\(\{ index: resumeIndex, animated: true \}\)/);
});

test('chapter screen shows progress, marks explored verses and resumes at the first unread verse', () => {
  assert.match(screen, /getReadVerseRefsForChapter\(chapterNumber\)/);
  assert.match(screen, /CONTINUE READING/);
  assert.match(screen, /verses\.find\(\(verse\) => !readRefs\.includes\(verse\.ref\)\)/);
  assert.match(screen, /EXPLORED/);
  assert.match(screen, /accessibilityLabel=\{`Open verse/);
});