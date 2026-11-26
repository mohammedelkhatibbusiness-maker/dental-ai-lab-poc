import "server-only";
import Database from "better-sqlite3";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { seedDatabase } from "./seed";

const databasePath = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "dental-ai-lab.sqlite");
mkdirSync(path.dirname(databasePath), { recursive: true });

const db = new Database(databasePath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.exec(readFileSync(path.join(process.cwd(), "lib", "db", "schema.sql"), "utf8"));
seedDatabase(db);

export default db;
