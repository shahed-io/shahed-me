"use strict";

/**
 * Copies the Next.js static export (`frontend/out`) into root `dist/` so Hostinger
 * serves the full Next.js website even when the hosting preset points to `dist/`,
 * while `backend/dist` + `frontend/.next` remain ready for `node server.js`.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const staticOut = path.join(root, "frontend", "out");
const publicDir = path.join(root, "frontend", "public");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

if (fs.existsSync(staticOut)) {
  fs.cpSync(staticOut, dist, { recursive: true });
} else if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, dist, { recursive: true });
}

fs.writeFileSync(
  path.join(dist, "build-manifest.json"),
  JSON.stringify(
    {
      app: "shahed-me",
      type: "nextjs-express-fullstack",
      entry: "server.js",
      start: "npm start",
      backendBuild: "backend/dist",
      frontendBuild: "frontend/.next",
      staticExport: fs.existsSync(staticOut),
      builtAt: new Date().toISOString(),
    },
    null,
    2
  )
);

console.log("[postbuild] Populated root dist/ with Next.js export for Hostinger.");
