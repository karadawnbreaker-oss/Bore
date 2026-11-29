import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    target: "ES2020",
    outDir: "dist",
    // Empty outDir before building so stale assets never ship.
    emptyOutDir: true,
  },
});
