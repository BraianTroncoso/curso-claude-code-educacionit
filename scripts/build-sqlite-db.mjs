#!/usr/bin/env node
// Compiles infra/sqlite/{schema,seed}.sql into infra/sqlite/educacionit.db.
// Always regenerates from scratch (no mtime cache) — it's sub-second and a
// stale .db after editing schema.sql/seed.sql is a worse failure mode than
// a redundant rebuild. Writes atomically (temp file + rename) so concurrent
// `npm run dev`/`dev:neil`/`dev:elportugues` invocations on one machine
// can't race-corrupt the shared file.
import Database from 'better-sqlite3';
import { readFileSync, rmSync, renameSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SQLITE_DIR = join(ROOT, 'infra', 'sqlite');
const SCHEMA_PATH = join(SQLITE_DIR, 'schema.sql');
const SEED_PATH = join(SQLITE_DIR, 'seed.sql');
const DB_PATH = join(SQLITE_DIR, 'educacionit.db');
const TMP_PATH = `${DB_PATH}.${process.pid}.tmp`;

const schema = readFileSync(SCHEMA_PATH, 'utf8');
const seed = readFileSync(SEED_PATH, 'utf8');

if (existsSync(TMP_PATH)) rmSync(TMP_PATH);

const db = new Database(TMP_PATH);
try {
  db.pragma('foreign_keys = ON');
  db.exec(schema);
  db.exec(seed);
} finally {
  db.close();
}

renameSync(TMP_PATH, DB_PATH);
console.log(`✓ infra/sqlite/educacionit.db rebuilt from schema.sql + seed.sql`);
