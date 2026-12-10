import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const externalPort = process.env.PORT || "3000";
const backendPort =
  process.env.BACKEND_PORT || (externalPort === "5000" ? "5001" : "5000");

const backendInternalUrl = `http://127.0.0.1:${backendPort}`;

console.log(`[Shahed Platform] Starting Express API on internal port ${backendPort}...`);
const backend = spawn(process.execPath, ["dist/index.js"], {
  cwd: path.join(__dirname, "backend"),
  stdio: "inherit",
  env: {
    ...process.env,
    PORT: backendPort,
  },
});

backend.on("error", (err) => {
  console.error("[Shahed Platform] Backend process error:", err);
});

const nextBin = path.join(
  __dirname,
  "frontend",
  "node_modules",
  "next",
  "dist",
  "bin",
  "next"
);

console.log(`[Shahed Platform] Starting Next.js Frontend on 0.0.0.0:${externalPort}...`);
const frontend = spawn(
  process.execPath,
  [nextBin, "start", "-H", "0.0.0.0", "-p", externalPort],
  {
    cwd: path.join(__dirname, "frontend"),
    stdio: "inherit",
    env: {
      ...process.env,
      PORT: externalPort,
      BACKEND_INTERNAL_URL: backendInternalUrl,
    },
  }
);

frontend.on("exit", (code) => {
  console.log(`[Shahed Platform] Next.js exited with code ${code ?? 0}`);
  backend.kill("SIGTERM");
  process.exit(code ?? 0);
});

function shutdown(signal) {
  console.log(`[Shahed Platform] Received ${signal}, shutting down...`);
  frontend.kill("SIGTERM");
  backend.kill("SIGTERM");
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
