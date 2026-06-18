import { spawn } from "child_process";
import { fileURLToPath } from "url";
import path from "path";

// Scripts are in ui/scripts/, so go up to ui, then up to root
const rootDir = fileURLToPath(new URL("../..", import.meta.url));
const isWindows = process.platform === "win32";

function start(command, args, label, options = {}) {
  const child = spawn(command, args, {
    cwd: rootDir,
    stdio: ["ignore", "pipe", "pipe"],
    shell: isWindows,
    env: process.env,
    ...options
  });

  child.stdout.on("data", (chunk) => process.stdout.write(`[${label}] ${chunk}`));
  child.stderr.on("data", (chunk) => process.stderr.write(`[${label}] ${chunk}`));

  return child;
}

const backend = start(isWindows ? "mvn.cmd" : "mvn", ["-f", "backend/pom.xml", "spring-boot:run"], "backend");
const ui = start(isWindows ? "npm.cmd" : "npm", ["run", "dev:ui"], "ui");

let shuttingDown = false;
function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of [ui, backend]) {
    if (!child.killed) child.kill();
  }
  process.exit(code);
}

backend.on("exit", (code) => {
  console.error(`[backend] exited with code ${code}`);
  shutdown(code ?? 1);
});

ui.on("exit", (code) => {
  console.error(`[ui] exited with code ${code}`);
  shutdown(code ?? 1);
});

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

