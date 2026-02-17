import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import path from 'path';

// Ensure DB file is stored in a persistent location (or relative to executable)
const dbPath = process.env.DB_PATH || path.join(process.cwd(), 'cms.db');

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });
