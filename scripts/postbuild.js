"use strict";

/**
 * Hostinger's post-build check looks for an output directory (default `dist`) at the
 * repository root. This project is a Node.js web app (Express + Next.js, started via
 * `server.js`), so the real artifacts live in `backend/dist` and `frontend/.next`.
 * This step creates a root `dist/` with the public static assets and a build manifest
 * so the check always finds an output directory, whatever framework preset is stored.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const publicDir = path.join(root, "frontend", "public");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, dist, { recursive: true });
}

fs.writeFileSync(
  path.join(dist, "build-manifest.json"),
  JSON.stringify(
    {
      app: "shahed-me",
      type: "node-web-app",
      entry: "server.js",
      start: "npm start",
      backendBuild: "backend/dist",
      frontendBuild: "frontend/.next",
      builtAt: new Date().toISOString(),
    },
    null,
    2
  )
);

console.log("[postbuild] Created root dist/ output directory for Hostinger.");
