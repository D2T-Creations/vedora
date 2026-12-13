import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'vedora.db';

let databasePromise: Promise<SQLite.SQLiteDatabase> | undefined;

async function getDatabase() {
  if (!databasePromise) {
    databasePromise = (async () => {
      const database = await SQLite.openDatabaseAsync(DATABASE_NAME);
      await database.execAsync(`
        CREATE TABLE IF NOT EXISTS bookmarks (
          verse_ref TEXT PRIMARY KEY NOT NULL,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS reading_activity (
          activity_date TEXT NOT NULL,
          verse_ref TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (activity_date, verse_ref)
        );
        CREATE TABLE IF NOT EXISTS reading_goal_preferences (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          daily_goal INTEGER NOT NULL DEFAULT 1 CHECK (daily_goal BETWEEN 1 AND 10)
        );
        CREATE TABLE IF NOT EXISTS reminder_preferences (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          enabled INTEGER NOT NULL DEFAULT 0,
          hour INTEGER NOT NULL DEFAULT 8,
          minute INTEGER NOT NULL DEFAULT 0,
          updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE TABLE IF NOT EXISTS reading_progress (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          verse_ref TEXT NOT NULL,
          updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
      `);
      return database;
    })();
  }

  return databasePromise;
}

/** Return the verse references read in one chapter, for chapter-level resume actions. */
export async function getReadVerseRefsForChapter(chapter: number): Promise<string[]> {
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 18) return [];
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ verse_ref: string }>(
    'SELECT DISTINCT verse_ref FROM reading_activity WHERE verse_ref LIKE ? ORDER BY CAST(SUBSTR(verse_ref, INSTR(verse_ref, \'.\') + 1) AS INTEGER) ASC',
    `${chapter}.%`,
  );
  return rows.map((row) => row.verse_ref);
}

export interface ChapterReadingProgress {
  chapter: number;
  versesRead: number;
}

/** Count unique verses read in each chapter, regardless of how many days they were revisited. */
export async function getChapterReadingProgress(): Promise<ChapterReadingProgress[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ chapter: number; verses_read: number }>(
    `SELECT CAST(SUBSTR(verse_ref, 1, INSTR(verse_ref, '.') - 1) AS INTEGER) AS chapter,
            COUNT(DISTINCT verse_ref) AS verses_read
     FROM reading_activity
     WHERE INSTR(verse_ref, '.') > 1
     GROUP BY chapter
     ORDER BY chapter ASC`,
  );
  return rows.map((row) => ({ chapter: row.chapter, versesRead: row.verses_read }));
}

export interface ReadingHistoryEntry {
  activityDate: string;
  verseRef: string;
}

/** Return locally recorded verse reads, newest day and verse first. */
export async function getReadingHistory(limit = 100): Promise<ReadingHistoryEntry[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ activity_date: string; verse_ref: string }>(
    'SELECT activity_date, verse_ref FROM reading_activity ORDER BY activity_date DESC, verse_ref ASC LIMIT ?',
    Math.max(1, Math.min(500, Math.floor(limit))),
  );
  return rows.map((row) => ({ activityDate: row.activity_date, verseRef: row.verse_ref }));
}

/** Clear reading activity and the saved resume position without touching bookmarks or preferences. */
export async function clearReadingHistory(): Promise<void> {
  const database = await getDatabase();
  await database.withTransactionAsync(async () => {
    await database.runAsync('DELETE FROM reading_activity');
    await database.runAsync('DELETE FROM reading_progress');
  });
}

export interface ReadingStats {
  todayCount: number;
  currentStreak: number;
  bestStreak: number;
  totalReadingDays: number;
}

export async function recordReadVerse(reference: string, activityDate: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    'INSERT OR IGNORE INTO reading_activity (activity_date, verse_ref) VALUES (?, ?)',
    activityDate,
    reference,
  );
}

export async function getReadingActivityDates(): Promise<string[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ activity_date: string }>(
    'SELECT DISTINCT activity_date FROM reading_activity ORDER BY activity_date DESC',
  );
  return rows.map((row) => row.activity_date);
}

export async function getTodayReadVerseCount(activityDate: string): Promise<number> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) AS count FROM reading_activity WHERE activity_date = ?',
    activityDate,
  );
  return row?.count ?? 0;
}

export async function getDailyReadingGoal(): Promise<number> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ daily_goal: number }>(
    'SELECT daily_goal FROM reading_goal_preferences WHERE id = 1',
  );
  return row?.daily_goal ?? 1;
}

export async function saveDailyReadingGoal(goal: number): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO reading_goal_preferences (id, daily_goal) VALUES (1, ?)
     ON CONFLICT(id) DO UPDATE SET daily_goal = excluded.daily_goal`,
    Math.min(10, Math.max(1, Math.round(goal))),
  );
}

export interface ReminderPreferences {
  enabled: boolean;
  hour: number;
  minute: number;
}

export async function getReminderPreferences(): Promise<ReminderPreferences> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ enabled: number; hour: number; minute: number }>(
    'SELECT enabled, hour, minute FROM reminder_preferences WHERE id = 1',
  );
  return row ? { enabled: row.enabled === 1, hour: row.hour, minute: row.minute } : { enabled: false, hour: 8, minute: 0 };
}

export async function saveReminderPreferences(preferences: ReminderPreferences): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO reminder_preferences (id, enabled, hour, minute, updated_at)
     VALUES (1, ?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(id) DO UPDATE SET
       enabled = excluded.enabled,
       hour = excluded.hour,
       minute = excluded.minute,
       updated_at = CURRENT_TIMESTAMP`,
    preferences.enabled ? 1 : 0,
    preferences.hour,
    preferences.minute,
  );
}

export async function getSavedVerseRefs(): Promise<string[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<{ verse_ref: string }>(
    'SELECT verse_ref FROM bookmarks ORDER BY created_at DESC, verse_ref ASC',
  );
  return rows.map((row) => row.verse_ref);
}

export async function isVerseSaved(reference: string): Promise<boolean> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ verse_ref: string }>(
    'SELECT verse_ref FROM bookmarks WHERE verse_ref = ?',
    reference,
  );
  return Boolean(row);
}

export async function toggleSavedVerse(reference: string): Promise<boolean> {
  const database = await getDatabase();
  const existing = await database.getFirstAsync<{ verse_ref: string }>(
    'SELECT verse_ref FROM bookmarks WHERE verse_ref = ?',
    reference,
  );

  if (existing) {
    await database.runAsync('DELETE FROM bookmarks WHERE verse_ref = ?', reference);
    return false;
  }

  await database.runAsync('INSERT INTO bookmarks (verse_ref) VALUES (?)', reference);
  return true;
}

export async function getLastReadVerseRef(): Promise<string | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ verse_ref: string }>(
    'SELECT verse_ref FROM reading_progress WHERE id = 1',
  );
  return row?.verse_ref ?? null;
}

export async function saveLastReadVerseRef(reference: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO reading_progress (id, verse_ref, updated_at)
     VALUES (1, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(id) DO UPDATE SET
       verse_ref = excluded.verse_ref,
       updated_at = CURRENT_TIMESTAMP`,
    reference,
  );
}