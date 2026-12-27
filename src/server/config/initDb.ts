import fs from "fs";
import path from "path";
import { pool } from "./db";

function resolveDatabaseDir(): string {
  const candidates = [
    path.resolve(__dirname, "../../../database"),
    path.resolve(__dirname, "../../database"),
    path.resolve(process.cwd(), "database"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "schema.sql"))) {
      return dir;
    }
  }
  throw new Error(`Could not locate database/schema.sql from ${__dirname}`);
}

async function initDb() {
  const dbDir = resolveDatabaseDir();
  const schemaSql = fs.readFileSync(path.join(dbDir, "schema.sql"), "utf8");
  const seedSql = fs.readFileSync(path.join(dbDir, "seed.sql"), "utf8");

  console.log("[DB Init] Applying schema.sql...");
  await pool.query(schemaSql);
  console.log("[DB Init] Applying seed.sql...");
  await pool.query(seedSql);
  console.log("[DB Init] PostgreSQL schema and seed applied successfully.");
  await pool.end();
}

initDb().catch((err) => {
  console.error("[DB Init] Failed:", err);
  process.exit(1);
});
