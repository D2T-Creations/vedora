import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const corpusPath = fileURLToPath(new URL('../src/data/gita/corpus.json', import.meta.url));
const corpus = JSON.parse(await readFile(corpusPath, 'utf8'));

test('corpus contains all 700 canonical verses', () => {
  assert.equal(corpus.verses.length, 700);
  assert.equal(corpus.counts.verses, 700);
});

test('corpus contains all 18 chapters', () => {
  assert.equal(corpus.chapters.length, 18);
  assert.equal(corpus.counts.chapters, 18);
});

test('every verse has a unique chapter.verse reference', () => {
  const references = corpus.verses.map(({ ref }) => ref);
  assert.equal(new Set(references).size, references.length);

  for (const verse of corpus.verses) {
    assert.equal(verse.ref, `${verse.chapter}.${verse.verse}`);
  }
});

test('every verse has the required Sanskrit, transliteration and translations', () => {
  for (const verse of corpus.verses) {
    for (const field of ['sanskrit', 'iast', 'english', 'hindi']) {
      assert.equal(typeof verse[field], 'string', `${verse.ref}: ${field} must be a string`);
      assert.ok(verse[field].trim().length > 0, `${verse.ref}: ${field} must not be empty`);
    }
  }
});

test('chapter verse totals match the verses assigned to each chapter', () => {
  for (const chapter of corpus.chapters) {
    const actualCount = corpus.verses.filter((verse) => verse.chapter === chapter.n).length;
    assert.equal(actualCount, chapter.verses, `Chapter ${chapter.n} verse count mismatch`);
  }
});

test('verses are ordered by chapter and verse number', () => {
  for (let index = 1; index < corpus.verses.length; index += 1) {
    const previous = corpus.verses[index - 1];
    const current = corpus.verses[index];
    const isOrdered = current.chapter > previous.chapter
      || (current.chapter === previous.chapter && current.verse > previous.verse);
    assert.ok(isOrdered, `Unexpected order at ${current.ref}`);
  }
});