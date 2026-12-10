"use strict";

const path = require("path");

try {
  const dotenv = require("./backend/node_modules/dotenv");
  dotenv.config({ path: path.join(__dirname, ".env") });
  dotenv.config({ path: path.join(__dirname, "backend", ".env") });
} catch {
  // Environment variables provided by host (e.g. Hostinger hPanel)
}

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

if (!process.env.BACKEND_INTERNAL_URL) {
  process.env.BACKEND_INTERNAL_URL = `http://127.0.0.1:${port}`;
}

const { app } = require("./backend/dist/app");
const next = require("./frontend/node_modules/next");

const nextApp = next({
  dev: false,
  dir: path.join(__dirname, "frontend"),
});
const handle = nextApp.getRequestHandler();

async function main() {
  await nextApp.prepare();

  // Handle all non-/api routes with Next.js
  app.use((req, res) => handle(req, res));

  const server = app.listen(port, host, () => {
    console.log(`[Shahed Platform] Unified Express + Next.js server listening on http://${host}:${port}`);
  });

  const shutdown = (signal) => {
    console.log(`[Shahed Platform] Received ${signal}, closing server...`);
    server.close(() => process.exit(0));
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((err) => {
  console.error("[Shahed Platform] Fatal startup error:", err);
  process.exit(1);
});
