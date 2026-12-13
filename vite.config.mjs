import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "build",
    rolldownOptions: {
      output: {
        // Keep a stable download target for previously shared résumé URLs.
        assetFileNames: ({ names }) => names.some(name => name.endsWith(".pdf"))
          ? "[name][extname]"
          : "assets/[name]-[hash][extname]",
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
});
