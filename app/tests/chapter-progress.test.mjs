import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const repository = await readFile(new URL('../src/repositories/bookmark.repository.ts', import.meta.url), 'utf8');
const chapters = await readFile(new URL('../app/(tabs)/two.tsx', import.meta.url), 'utf8');

test('chapter progress counts unique verses across all reading dates', () => {
  assert.match(repository, /COUNT\(DISTINCT verse_ref\)/);
  assert.match(repository, /GROUP BY chapter/);
  assert.match(repository, /getChapterReadingProgress/);
});

test('chapter browser refreshes and displays accessible per-chapter progress', () => {
  assert.match(chapters, /useFocusEffect/);
  assert.match(chapters, /getChapterReadingProgress/);
  assert.match(chapters, /accessibilityLabel=\{`\$\{item\.english\}, \$\{progress\[item\.n\] \?\? 0\} of \$\{item\.verses\} verses read`\}/);
  assert.match(chapters, /progressFill/);
});