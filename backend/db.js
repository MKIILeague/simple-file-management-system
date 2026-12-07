import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

// Keep the default beside this module and let Docker place it on a volume.
const databasePath = process.env.SQLITE_PATH || fileURLToPath(new URL('./notes.db', import.meta.url));
const db = new DatabaseSync(databasePath);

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
