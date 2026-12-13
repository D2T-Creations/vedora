import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const cardPath = fileURLToPath(new URL('../app/verse-card/[ref].tsx', import.meta.url));
const versePath = fileURLToPath(new URL('../app/verse/[ref].tsx', import.meta.url));
const layoutPath = fileURLToPath(new URL('../app/_layout.tsx', import.meta.url));
const card = await readFile(cardPath, 'utf8');
const verse = await readFile(versePath, 'utf8');
const layout = await readFile(layoutPath, 'utf8');

test('verse card contains Sanskrit, transliteration, selected translation and Vedora branding', () => {
  for (const contract of ['verse.sanskrit', 'verse.iast', 'verse.english', 'verse.hindi', 'BHAGAVAD GITA', 'VEDORA', 'source.publisher']) {
    assert.ok(card.includes(contract), `Card should include ${contract}`);
  }
});

test('verse card exports a high-quality PNG through the native share sheet', () => {
  assert.match(card, /captureRef\(cardRef\.current, \{ format: 'png', quality: 1/);
  assert.match(card, /Sharing\.shareAsync\(uri/);
  assert.match(card, /Sharing\.isAvailableAsync\(\)/);
});

test('verse detail links to the registered verse-card route', () => {
  assert.match(verse, /router\.push\(`\/verse-card\/\$\{verse\.ref\}`\)/);
  assert.match(layout, /Stack\.Screen name="verse-card\/\[ref\]"/);
});