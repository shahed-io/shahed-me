import fs from "fs";
import path from "path";
import { pool } from "./db";

async function initDb() {
  const dbDir = path.resolve(__dirname, "../../../database");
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
