import fs from "node:fs";
import crypto from "node:crypto";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import mdx from "fumadocs-mdx/vite";

// The SSR build hashes app.css *before* Tailwind transforms it, producing a
// different filename than the client build (TanStack/router#2899). We pin the
// CSS to a stable name derived from the source so both builds agree.
const cssHash = crypto
  .createHash("sha256")
  .update(fs.readFileSync("src/styles/app.css"))
  .digest("hex")
  .slice(0, 8);

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [mdx(), tailwindcss(), tanstackStart(), react()],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[assetInfo.names.length - 1];
          if (name === "app.css") {
            return `assets/app-${cssHash}.css`;
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  server: {
    allowedHosts: ["front.dev.vlxx.fr"],
    port: 5173,
  },
});
