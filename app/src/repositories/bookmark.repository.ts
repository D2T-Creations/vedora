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