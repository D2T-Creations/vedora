import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const repositoryPath = fileURLToPath(new URL('../src/repositories/gita.repository.ts', import.meta.url));
const screenPath = fileURLToPath(new URL('../app/search.tsx', import.meta.url));
const repository = await readFile(repositoryPath, 'utf8');
const screen = await readFile(screenPath, 'utf8');

test('verse search is local and searches scripture, translations and references', () => {
  assert.match(repository, /export function searchVerses\(query: string, limit = 700\)/);
  for (const field of ['verse.ref', 'verse.sanskrit', 'verse.iast', 'verse.english', 'verse.hindi']) {
    assert.ok(repository.includes(field), `Search should include ${field}`);
  }
  assert.match(repository, /tokens\.every\(\(token\) => searchableText\.includes\(token\)\)/);
});

test('search normalizes diacritics and includes related term definitions', () => {
  assert.match(repository, /\.normalize\('NFD'\)/);
  assert.match(repository, /replace\(\/\[\\u0300-\\u036f\]\/g, ''\)/);
  assert.match(repository, /term\.gloss/);
  assert.match(repository, /chapter\?\.english/);
});

test('search screen provides bounded results, language switching and verse navigation', () => {
  assert.match(screen, /const RESULT_LIMIT = 80/);
  assert.match(screen, /searchVerses\(deferredQuery, RESULT_LIMIT \+ 1\)/);
  assert.match(screen, /router\.push\(`\/verse\/\$\{item\.ref\}`\)/);
  assert.match(screen, /setLanguage\('hindi'\)/);
  assert.match(screen, /accessibilityLabel="Search Bhagavad Gita verses"/);
});
