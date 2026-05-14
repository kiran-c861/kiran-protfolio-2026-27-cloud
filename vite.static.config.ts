// vite.static.config.ts — used for Vercel (static SPA) deployment
// Run with: vite build --config vite.static.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  build: {
    outDir: "dist/static",
    emptyOutDir: true,
  },
});
