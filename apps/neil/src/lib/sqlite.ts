import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), '..', '..', 'infra', 'sqlite', 'educacionit.db');

export const db = new Database(DB_PATH, { readonly: true, fileMustExist: true });
