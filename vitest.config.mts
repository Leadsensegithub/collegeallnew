import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const src = fileURLToPath(new URL("./src", import.meta.url));
const emptyModule = fileURLToPath(new URL("./tests/support/empty-module.ts", import.meta.url));

// Run through `npm test` (scripts/vitest.mjs), not `npx vitest`, on Windows.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": src,
      // `server-only` throws outside React Server Components; unit tests run
      // server modules directly, so stub it out here.
      "server-only": emptyModule,
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}", "tests/unit/**/*.test.{ts,tsx}"],
    exclude: ["e2e/**", "node_modules/**"],
    setupFiles: ["./tests/support/setup-dom.ts"],
    // Mirror next.config.ts `trailingSlash: true`, which next/link reads from
    // this variable (Vitest does not load next.config).
    env: { __NEXT_TRAILING_SLASH: "true" },
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
  },
});
