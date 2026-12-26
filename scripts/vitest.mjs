// Launches Vitest with a normalised working directory.
//
// Why: on Windows, when the project is opened as "d:\..." (lowercase drive,
// as VS Code often does), Node resolves Vitest's modules under two different
// path spellings, loads them twice, and every test file fails with
// "Vitest failed to find the runner". Starting Vitest from "D:\..." avoids it.
// On other platforms this is a plain pass-through.
import { spawnSync } from "node:child_process";
import path from "node:path";

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const vitestBin = path.join(cwd, "node_modules", "vitest", "vitest.mjs");

const result = spawnSync(process.execPath, [vitestBin, ...process.argv.slice(2)], {
  cwd,
  stdio: "inherit",
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
