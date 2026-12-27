"use strict";

/**
 * Copies the Next.js static export (`out/`) into root `dist/` so Hostinger
 * serves the full Next.js website even when the hosting preset points to `dist/`,
 * while `dist-server/` + `.next/` remain ready for `node server.js`.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const staticOut = path.join(root, "out");
const publicDir = path.join(root, "public");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

if (fs.existsSync(staticOut)) {
  fs.cpSync(staticOut, dist, { recursive: true });
} else if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, dist, { recursive: true });
}

const htaccessSrc = path.join(publicDir, ".htaccess");
if (fs.existsSync(htaccessSrc)) {
  fs.copyFileSync(htaccessSrc, path.join(dist, ".htaccess"));
  if (fs.existsSync(staticOut)) {
    fs.copyFileSync(htaccessSrc, path.join(staticOut, ".htaccess"));
  }
}

fs.writeFileSync(
  path.join(dist, "build-manifest.json"),
  JSON.stringify(
    {
      app: "shahed-me",
      type: "nextjs-express-unified",
      entry: "server.js",
      start: "npm start",
      backendBuild: "dist-server",
      frontendBuild: ".next",
      staticExport: fs.existsSync(staticOut),
      builtAt: new Date().toISOString(),
    },
    null,
    2
  )
);

console.log("[postbuild] Populated root dist/ with Next.js export for Hostinger.");
