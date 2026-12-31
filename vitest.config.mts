import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@test": at("./test"),
      "@": at("./src"),
      // These two throw outside Next's bundler.
      "server-only": at("./test/support/empty-module.ts"),
      "client-only": at("./test/support/empty-module.ts"),
    },
  },
  test: {
    include: ["test/**/*.test.{ts,tsx}"],
    setupFiles: ["test/setup.ts"],
    environment: "jsdom",
    env: { NEXT_PUBLIC_APP_ID: "1", NEXT_PUBLIC_APP_KEY: "test-key" },
  },
});
