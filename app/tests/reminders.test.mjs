import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const servicePath = fileURLToPath(new URL('../src/services/reminders.ts', import.meta.url));
const service = await readFile(servicePath, 'utf8');
const settingsPath = fileURLToPath(new URL('../app/settings.tsx', import.meta.url));
const settings = await readFile(settingsPath, 'utf8');

test('daily reminder requests permission before scheduling', () => {
  assert.ok(service.indexOf('getPermissionsAsync') < service.indexOf('requestPermissionsAsync'));
  assert.ok(service.indexOf('requestPermissionsAsync') < service.indexOf('scheduleNotificationAsync'));
});

test('daily reminder uses a repeating local daily trigger', () => {
  assert.match(service, /SchedulableTriggerInputTypes\.DAILY/);
  assert.match(service, /identifier: DAILY_REMINDER_ID/);
});

test('daily reminder can be cancelled and is unavailable on web', () => {
  assert.match(service, /cancelScheduledNotificationAsync\(DAILY_REMINDER_ID\)/);
  assert.match(service, /Platform\.OS === 'web'/);
});

test('settings exposes opt-in toggle and 15-minute time adjustment', () => {
  assert.match(settings, /accessibilityLabel="Enable daily reading reminder"/);
  assert.match(settings, /updateTime\(-15\)/);
  assert.match(settings, /updateTime\(15\)/);
});