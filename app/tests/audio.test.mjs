import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const featurePath = fileURLToPath(new URL('../src/features/audio/recitation.ts', import.meta.url));
const playerPath = fileURLToPath(new URL('../src/features/audio/RecitationPlayer.tsx', import.meta.url));
const versePath = fileURLToPath(new URL('../app/verse/[ref].tsx', import.meta.url));
const feature = await readFile(featurePath, 'utf8');
const player = await readFile(playerPath, 'utf8');
const verse = await readFile(versePath, 'utf8');

test('recitation URLs require a valid chapter and HTTPS media base URL', () => {
  assert.match(feature, /chapter < 1 \|\| chapter > 18/);
  assert.match(feature, /base\.protocol !== 'https:'/);
  assert.match(feature, /chapter-\$\{chapter\}\.mp3/);
  assert.match(feature, /EXPO_PUBLIC_GITA_AUDIO_BASE_URL/);
});

test('player exposes all 18 chapters as a selectable playlist with chapter navigation', () => {
  for (const contract of ['getGitaChapters()', 'chapters.map((item)', 'selectChapter(item.n)', 'player.replace(nextSource)', 'Previous chapter', 'Next chapter', 'activeChapter === 1', 'activeChapter === 18']) {
    assert.ok(player.includes(contract), `Playlist should implement ${contract}`);
  }
});

test('player supports progress, seeking, playback and safe app-background pause', () => {
  for (const contract of ['useAudioPlayer', 'useAudioPlayerStatus', 'player.play()', 'player.pause()', 'player.seekTo(target)', 'AppState.addEventListener', "state !== 'active'", 'status.isBuffering']) {
    assert.ok(player.includes(contract), `Player should implement ${contract}`);
  }
});

test('verse detail displays chapter recitation and explains when licensed audio is unavailable', () => {
  assert.match(verse, /<RecitationPlayer chapter=\{verse\.chapter\} \/>/);
  assert.match(player, /Recording coming soon/);
  assert.match(player, /licensed recitation/);
});