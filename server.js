"use strict";

const path = require("path");

try {
  const dotenv = require("dotenv");
  dotenv.config({ path: path.join(__dirname, ".env") });
} catch {
  // Environment variables provided by host (e.g. Hostinger hPanel)
}

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

if (!process.env.BACKEND_INTERNAL_URL) {
  process.env.BACKEND_INTERNAL_URL = `http://127.0.0.1:${port}`;
}

const { app } = require("./dist-server/app");
const next = require("next");

const nextApp = next({
  dev: false,
  dir: __dirname,
});
const handle = nextApp.getRequestHandler();

const REDIRECT_301_MAP = new Map([
  ["/md-shahed", "/"],
  ["/md-shahed-web-developer", "/about"],
  ["/timeline", "/about"],
  ["/bangladesh-web-development", "/services"],
  ["/shahed-business", "/services"],
  ["/digital-consulting", "/services"],
  ["/skills", "/services"],
]);

const GONE_410_PATHS = new Set([
  "/blog/reactjs-developer-in-dhaka-hire-md-shahed",
  "/blog/best-web-developer-in-bangladesh-2026-md-shahed",
  "/blog/best-web-developer-in-bangladesh",
  "/blog/seo-services-in-bangladesh-md-shahed",
  "/blog/nextjs-developer-bangladesh-md-shahed",
  "/blog/e-commerce-website-development-bangladesh",
  "/blog/digital-marketing-consultant-bangladesh-md-shahed",
  "/blog/freelance-web-developer-bangladesh-md-shahed",
  "/blog/how-to-rank-on-google-in-bangladesh-2026-guide",
  "/feed",
  "/rss",
]);

const NOINDEX_PREFIXES = ["/dashboard", "/admin"];

async function main() {
  await nextApp.prepare();

  app.use((req, res, nextMiddleware) => {
    const rawHost = String(req.headers.host || "").toLowerCase();
    if (rawHost.startsWith("www.")) {
      const targetHost = rawHost.slice(4);
      const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
      res.redirect(301, `${proto}://${targetHost}${req.originalUrl}`);
      return;
    }

    // Security & language signals for public HTML/assets
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

    const rawPath = req.path || "/";
    const cleanPath = rawPath.replace(/\/+$/, "") || "/";
    const queryIndex = req.originalUrl.indexOf("?");
    const queryString = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";

    // Long-lived caching for static images & icons to speed up repeat loads on BD mobile networks
    if (
      rawPath.startsWith("/images/") ||
      rawPath === "/favicon.ico" ||
      rawPath === "/icon-192.png" ||
      rawPath === "/icon-512.png" ||
      rawPath === "/apple-touch-icon.png" ||
      rawPath === "/og-image.jpg"
    ) {
      res.setHeader("Cache-Control", "public, max-age=2592000, stale-while-revalidate=86400");
    }

    // 1. Enforce canonical non-trailing-slash URLs for subpaths in a single 301 hop
    if (
      rawPath.length > 1 &&
      rawPath.endsWith("/") &&
      !rawPath.startsWith("/api/") &&
      !rawPath.startsWith("/_next/")
    ) {
      const target = REDIRECT_301_MAP.get(cleanPath) || cleanPath;
      res.redirect(301, `${target}${queryString}`);
      return;
    }

    // 2. Single-hop 301 redirects for legacy profile/service slugs
    const redirectTarget = REDIRECT_301_MAP.get(cleanPath);
    if (redirectTarget) {
      res.redirect(301, `${redirectTarget}${queryString}`);
      return;
    }

    // 3. Explicit 410 Gone for legacy .php/.rss URLs and removed blog slugs
    if (
      cleanPath.endsWith(".php") ||
      cleanPath.endsWith(".rss") ||
      GONE_410_PATHS.has(cleanPath)
    ) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      res.status(410).type("text/plain").send("410 Gone");
      return;
    }

    // 4. Enforce X-Robots-Tag: noindex, nofollow on private portal/admin routes
    if (NOINDEX_PREFIXES.some((prefix) => cleanPath === prefix || cleanPath.startsWith(`${prefix}/`))) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
    }

    nextMiddleware();
  });

  // Handle all non-/api routes with Next.js (renders 404 status + not-found.tsx for unknown URLs)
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
