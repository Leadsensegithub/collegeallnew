import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import process from "node:process";

const port = process.env.E2E_PORT ?? "3100";
const baseURL = `http://localhost:${port}`;
const env = {
  ...process.env,
  APP_ENV: "staging",
  SITE_INDEXING: "deny",
  NEXT_PUBLIC_APP_URL: baseURL,
  NEXT_PUBLIC_SITE_NAME: "CollegeAll",
};

function run(commandArgs) {
  const result = spawnSync(process.execPath, commandArgs, { stdio: "inherit", env });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

// Clear stale Turbopack cache so Windows production builds stay deterministic.
fs.rmSync(".next", { recursive: true, force: true });

const buildStatus = run(["node_modules/next/dist/bin/next", "build"]);
if (buildStatus !== 0) process.exit(buildStatus);

const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--port", port],
  { stdio: "inherit", env },
);
let serverError;
server.on("error", (error) => (serverError = error));

let ready = false;
const deadline = Date.now() + 240_000;
while (!ready && Date.now() < deadline) {
  if (server.exitCode !== null || serverError) break;
  try {
    const response = await fetch(baseURL);
    ready = response.status < 500;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}

let testStatus = 1;
try {
  if (!ready) throw serverError ?? new Error(`Next.js did not become ready at ${baseURL}`);
  testStatus = run(["node_modules/@playwright/test/cli.js", "test", ...process.argv.slice(2)]);
} catch (error) {
  console.error(error);
} finally {
  if (server.exitCode === null) {
    if (process.platform === "win32") {
      spawnSync("taskkill.exe", ["/PID", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      server.kill("SIGTERM");
      await new Promise((resolve) => server.once("exit", resolve));
    }
  }
}

process.exit(testStatus);
