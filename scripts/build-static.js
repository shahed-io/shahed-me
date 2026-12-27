"use strict";

const path = require("path");
const { execSync } = require("child_process");

execSync("npx next build", {
  cwd: path.resolve(__dirname, ".."),
  stdio: "inherit",
  env: {
    ...process.env,
    STATIC_EXPORT: "true",
  },
});
