"use strict";

const { execSync } = require("child_process");

execSync("npx next build", {
  cwd: __dirname + "/..",
  stdio: "inherit",
  env: {
    ...process.env,
    STATIC_EXPORT: "true",
  },
});
