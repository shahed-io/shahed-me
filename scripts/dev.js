"use strict";

const path = require("path");
const { spawn } = require("child_process");

const root = path.resolve(__dirname, "..");
const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";

const procs = [
  spawn(npmCmd, ["run", "dev:backend"], { cwd: root, stdio: "inherit" }),
  spawn(npmCmd, ["run", "dev:frontend"], { cwd: root, stdio: "inherit" }),
];

function shutdown(signal) {
  for (const proc of procs) {
    if (!proc.killed) {
      proc.kill(signal);
    }
  }
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

for (const proc of procs) {
  proc.on("exit", (code) => {
    if (code && code !== 0) {
      shutdown("SIGTERM");
    }
  });
}
