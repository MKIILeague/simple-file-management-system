import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

// Resolve the database relative to this file so the launch directory does not matter.
const databasePath = fileURLToPath(new URL('./notes.db', import.meta.url));
const db = new Database(databasePath);

db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
