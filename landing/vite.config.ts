/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "/gymward" on the default github.io URL (set by the Pages deploy), "/" otherwise.
const base = (process.env.BASE_PATH || "").replace(/\/$/, "") + "/";

export default defineConfig({
  base,
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globals: true,
  },
});
