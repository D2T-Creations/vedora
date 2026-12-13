import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const about = await readFile(new URL('../app/about.tsx', import.meta.url), 'utf8');
const layout = await readFile(new URL('../app/_layout.tsx', import.meta.url), 'utf8');
const settings = await readFile(new URL('../app/settings.tsx', import.meta.url), 'utf8');

test('about screen displays corpus metadata and links to its documented source', () => {
  assert.match(about, /getGitaCorpusMetadata/);
  assert.match(about, /metadata\.publisher/);
  assert.match(about, /metadata\.sourceUrl/);
  assert.match(about, /metadata\.counts\.verses/);
});

test('about screen provides a structured content correction route', () => {
  assert.match(about, /content-correction\.yml/);
  assert.match(about, /HOW WE HANDLE CORRECTIONS/);
  assert.match(layout, /name="about"/);
  assert.match(settings, /router\.push\('\/about'\)/);
});