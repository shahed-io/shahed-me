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

const GONE_BLOG_SLUGS = new Set([
  "/blog/reactjs-developer-in-dhaka-hire-md-shahed",
  "/blog/best-web-developer-in-bangladesh-2026-md-shahed",
  "/blog/best-web-developer-in-bangladesh",
  "/blog/seo-services-in-bangladesh-md-shahed",
  "/blog/nextjs-developer-bangladesh-md-shahed",
  "/blog/e-commerce-website-development-bangladesh",
  "/blog/digital-marketing-consultant-bangladesh-md-shahed",
  "/blog/freelance-web-developer-bangladesh-md-shahed",
  "/blog/how-to-rank-on-google-in-bangladesh-2026-guide",
]);

async function main() {
  await nextApp.prepare();

  // Explicitly return 410 Gone for dead legacy .php/.rss URLs and removed old blog slugs
  // so search engines de-index them immediately instead of seeing soft 404s.
  app.use((req, res, nextMiddleware) => {
    const cleanPath = (req.path || "/").replace(/\/+$/, "") || "/";
    if (
      cleanPath.endsWith(".php") ||
      cleanPath.endsWith(".rss") ||
      GONE_BLOG_SLUGS.has(cleanPath)
    ) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      res.status(410).type("text/plain").send("410 Gone");
      return;
    }
    nextMiddleware();
  });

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
