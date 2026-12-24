import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import deployment from "./vercel.json" with { type: "json" };

export default defineConfig({
  plugins: [
    react(),
    {
      name: "preview-legacy-resume",
      configurePreviewServer(server) {
        // Vite's SPA fallback would return HTML for previously shared PDF links.
        const { source, destination } = deployment.rewrites[0];
        const [prefix, suffix] = source.split(":hash");
        server.middlewares.use((req, _res, next) => {
          const path = req.url.split("?")[0];
          if (path.startsWith(prefix) && path.endsWith(suffix) &&
              /^[a-zA-Z0-9_-]+$/.test(path.slice(prefix.length, -suffix.length))) {
            req.url = destination;
          }
          next();
        });
      },
    },
  ],
  preview: {
    headers: Object.fromEntries(deployment.headers[0].headers.map(({ key, value }) => [key, value])),
  },
  build: {
    sourcemap: false,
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
